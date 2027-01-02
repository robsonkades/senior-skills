import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';

const cases = [
  ['senior-ged', 'permissoes de acesso', 'utilizando-o-ged/permissoes/'],
  ['senior-sign', 'nova gestao de envelopes', 'nova-gestao-envelopes/'],
  ['senior-connect', 'monitoramento', 'funcionalidades/monitoramento/'],
  ['senior-bpm', 'configurar sla', 'configuracoes/configurar-sla/'],
];

function htmlResponse(html) {
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8' } });
}

for (const [name, query, slug] of cases) {
  const root = new URL('../skills/' + name + '/', import.meta.url);
  const readerUrl = new URL('scripts/documentation-read.mjs', root);
  const indexUrl = new URL('scripts/documentation-index.mjs', root);
  const reader = await import(readerUrl.href);
  const index = await import(indexUrl.href);
  const target = reader.BASE + slug;

  test(name + ' resolves the documented query offline with stable pagination', async () => {
    const rows = await index.readIndex();
    const source = new URL('references/coverage.json', root);
    const raw = await readFile(source, 'utf8');
    const coverage = JSON.parse(raw);
    assert.equal(coverage.source.url, reader.TOC);
    assert.equal(coverage.entry, reader.ENTRY);
    assert.equal(rows.length, coverage.resources);
    const toc = rows.filter((row) => row.navigation?.length);
    assert.equal(toc.length, coverage.navigationPages);
    for (const row of rows) {
      assert.equal(reader.readableUrl(row.url), row.url);
      assert.equal(reader.readableUrl(row.finalUrl), row.finalUrl);
      assert.match(row.sha256, /^[a-f0-9]{64}$/);
      assert.equal(row.validation, 'html-fetched-links-extracted');
      assert.ok(row.title.trim());
    }
    const options = index.parseSearchArgs([query, '--read', '--limit', '1']);
    assert.equal(options.read, true);
    const page = index.searchPage(rows, options.query, options);
    assert.equal(page.results[0]?.url, target);
    const reversed = [...rows].reverse();
    const ranked = index.searchRecords(reversed, query);
    assert.equal(ranked[0]?.url, target);
    const all = index.searchPage(rows, '', { limit: 1 });
    assert.equal(all.nextOffset, 1);
    const next = index.searchPage(reversed, '', { limit: 1, offset: all.nextOffset });
    assert.notEqual(next.results[0].url, all.results[0].url);
    assert.throws(() => index.parseSearchArgs(['--read']));
    assert.throws(() => index.parseSearchArgs([query, '--limit', '101']));
    assert.throws(() => index.parseSearchArgs([query, '--offset', '-1']));
    assert.throws(() => index.parseSearchArgs([query, '--read', '--read']));
  });

  test(
    name + ' preserves navigation, reads only the selected HTML and returns cited excerpts',
    async () => {
      const toc = [
        {
          titulo: 'Entrada',
          url: '/',
          itens: [
            { titulo: 'Seção', url: '/artigo' },
            { titulo: 'Fora', url: 'https://example.org/' },
          ],
        },
      ];
      const { records, excluded } = index.navigationRecords(toc);
      assert.ok(records.has(reader.ENTRY));
      assert.equal(excluded, 1);
      assert.deepEqual(records.get(reader.BASE + 'artigo/').navigation, [['Entrada', 'Seção']]);
      const html = `<title>Teste</title><nav>skip</nav><article id="content">
      <script>ignored()</script><h1>Configuração</h1><p>Termo &amp; ação</p>
      <table><tr><th>Campo</th><td>Valor</td></tr></table>
      <a href="${target}#test">Ler</a><a href="https://example.org/">Outro</a>
      </article><footer>skip</footer>`;
      const calls = [];
      const fetchImpl = async (url, options) => {
        calls.push(url);
        assert.equal(options.redirect, 'manual');
        return calls.length === 1
          ? new Response(null, { status: 302, headers: { location: target } })
          : htmlResponse(html);
      };
      const data = await reader.readArticle(reader.ENTRY, { fetchImpl });
      assert.deepEqual(calls, [reader.ENTRY, target]);
      assert.equal(data.url, target);
      assert.match(data.sha256, /^[a-f0-9]{64}$/);
      assert.ok(Date.parse(data.fetchedAt) > 0);
      const lines = data.lines.join('\n');
      assert.doesNotMatch(lines, /ignored|skip/);
      assert.match(lines, /Campo \| Valor/);
      const page = reader.selectLines(data, { find: 'configuracao', lines: 1 });
      assert.equal(page.matchCount, 1);
      assert.equal(page.next, 2);
      const rest = reader.selectLines(data, { start: page.next, lines: 1 });
      assert.deepEqual(rest.selected, ['Termo & ação']);
      assert.deepEqual(data.links, [{ url: target, label: 'Ler' }]);
      assert.throws(() => reader.parseArguments([target, '--lines', '81']));
    },
  );

  test(
    name + ' blocks invalid targets before network access and stops unsafe redirects',
    async () => {
      const unsafe = [
        'https://example.org/',
        reader.BASE.replace('https:', 'http:'),
        reader.BASE.replace('https://', 'https://user:private@'),
        'https://documentacao.senior.com.br/bpm/6.0.0/',
        reader.BASE + '../outside/',
        reader.BASE + '%252e%252e/escape/',
        reader.BASE + 'file.pdf',
        reader.BASE + 'photo.png',
        reader.BASE + '?key=private',
        reader.BASE + '%68ttps%3a//example.org/',
        reader.BASE + 'x\\outside',
        reader.TOC,
      ];
      let calls = 0;
      const fetchImpl = async () => {
        calls++;
        throw new Error('Unexpected network request');
      };
      for (const url of unsafe) {
        await assert.rejects(
          reader.readArticle(url, { fetchImpl }),
          (error) => !error.message.includes('private'),
        );
      }
      assert.equal(calls, 0);
      const redirect = async () => {
        calls++;
        return new Response(null, {
          status: 302,
          headers: { location: 'https://example.org/?key=private' },
        });
      };
      await assert.rejects(
        reader.readArticle(target, { fetchImpl: redirect }),
        /Unsafe documentation redirect/,
      );
      assert.equal(calls, 1);
      await assert.rejects(reader.readNavigation(redirect), /Refused navigation redirect/);
      assert.equal(calls, 2);
    },
  );

  test(name + ' rejects unavailable, oversized and non-article responses', async () => {
    const responses = [
      [new Response(null, { status: 429 }), /HTTP 429/],
      [new Response('pdf', { headers: { 'content-type': 'application/pdf' } }), /format/],
      [htmlResponse('<title>Erro 404</title><article id="content">X</article>'), /Soft 404/],
      [htmlResponse('<title>Login</title>'), /content was not found/],
      [htmlResponse('<article id="content"></article>'), /no readable text/],
      [htmlResponse('x'.repeat(4 * 1024 * 1024 + 1)), /4 MiB/],
    ];
    for (const [response, reason] of responses) {
      const fetchImpl = async () => response;
      await assert.rejects(reader.readArticle(target, { fetchImpl }), reason);
    }
  });
}
