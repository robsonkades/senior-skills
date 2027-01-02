import { createHash } from 'node:crypto';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

export const BASE =
  'https://documentacao.senior.com.br/seniorxplatform/manual-do-usuario/senior-connect/';
export const ENTRY =
  'https://documentacao.senior.com.br/seniorxplatform/manual-do-usuario/senior-connect/index.html';
export const TOC = BASE + 'adata/maintoc.json';
const MAX_BYTES = 4 * 1024 * 1024;
const LINE_WIDTH = 220;
const MAX_LINES = 80;

export function decodeEntities(value) {
  return value.replace(/&(?:amp|quot|apos|lt|gt|nbsp|#\d+|#x[\da-f]+);/gi, (entity) => {
    const named = {
      '&amp;': '&',
      '&quot;': '"',
      '&apos;': "'",
      '&lt;': '<',
      '&gt;': '>',
      '&nbsp;': ' ',
    };
    if (entity.startsWith('&#')) {
      const hex = entity.toLowerCase().startsWith('&#x');
      const n = parseInt(entity.slice(hex ? 3 : 2, -1), hex ? 16 : 10);
      return n > 0 && n <= 0x10ffff ? String.fromCodePoint(n) : entity;
    }
    return named[entity.toLowerCase()] ?? entity;
  });
}

export function fold(value) {
  return value
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase();
}

// Only article slugs in this manual. Never forward arbitrary parameters, credentials or files.
export function readableUrl(raw) {
  const invalid = new Error(
    'Expected an HTTPS article in this manual without credentials or query parameters.',
  );
  if (typeof raw !== 'string' || !raw.startsWith(BASE) || /[\\%\s?]/.test(raw.split('#')[0]))
    throw invalid;
  const path = raw.slice(BASE.length).split('#')[0];
  if (!path || path === 'index.html') return ENTRY;
  if (!/^(?:[a-z0-9_-]+\/)*[a-z0-9_-]+(?:\/|\.html?)?$/i.test(path)) throw invalid;
  return BASE + path.replace(/(?:\/|\.html?)?$/i, '/');
}

function articleLink(href, from) {
  if (!href || href.startsWith('#') || href.includes('\\')) return null;
  try {
    const url = new URL(decodeEntities(href), from);
    return readableUrl(url.href);
  } catch {
    return null;
  }
}

function decodeText(value) {
  const named = {
    ndash: '–',
    mdash: '—',
    hellip: '…',
    lsquo: '‘',
    rsquo: '’',
    ldquo: '“',
    rdquo: '”',
    bull: '•',
    copy: '©',
    reg: '®',
    ordm: 'º',
    ordf: 'ª',
    percnt: '%',
    aacute: 'á',
    Aacute: 'Á',
    agrave: 'à',
    acirc: 'â',
    atilde: 'ã',
    Atilde: 'Ã',
    eacute: 'é',
    Eacute: 'É',
    ecirc: 'ê',
    iacute: 'í',
    oacute: 'ó',
    ocirc: 'ô',
    otilde: 'õ',
    uacute: 'ú',
    ccedil: 'ç',
    Ccedil: 'Ç',
  };
  return decodeEntities(value).replace(/&([A-Za-z]+);/g, (entity, name) => named[name] ?? entity);
}

export function extractArticle(html, from = ENTRY) {
  const title = decodeText(
    (html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? '').replace(/<[^>]*>/g, ''),
  ).trim();
  if (/(?:erro\s*404|page\s+not\s+found|página não encontrada)/i.test(title))
    throw new Error('Soft 404: vendor error page returned HTTP 200.');
  const article = html.match(
    /<article\b(?=[^>]*\bid\s*=\s*["']content["'])[^>]*>([\s\S]*?)<\/article>/i,
  )?.[1];
  if (article === undefined)
    throw new Error('Article content was not found. Inspect this page directly.');
  const clean = article
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<(script|style|nav|footer)\b[^>]*>[\s\S]*?<\/\1>/gi, '');
  const labels = new Map();
  for (const anchor of clean.matchAll(
    /<a\b[^>]*\bhref\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))[^>]*>([\s\S]*?)<\/a>/gi,
  )) {
    const url = articleLink(anchor[1] ?? anchor[2] ?? anchor[3], from);
    if (url)
      labels.set(
        url,
        decodeText(anchor[4].replace(/<[^>]*>/g, ''))
          .replace(/\s+/g, ' ')
          .trim()
          .slice(0, 160),
      );
  }
  const links = [...labels].map(([url, label]) => ({ url, label }));
  const blocks = [];
  let current = '',
    row = false,
    pre = false;
  function flush() {
    if (current.trim()) blocks.push(current.trim());
    current = '';
  }
  const boundary =
    /^(?:p|div|section|aside|blockquote|details|summary|ul|ol|dl|dt|dd|figure|figcaption|caption)$/;
  for (const token of clean.matchAll(/<[^>]*>|[^<]+/g)) {
    const value = token[0];
    if (!value.startsWith('<')) {
      current += pre ? decodeText(value) : decodeText(value).replace(/\s+/g, ' ');
      continue;
    }
    const tag = value.match(/^<\s*(\/?)\s*([a-z0-9]+)/i);
    if (!tag) continue;
    const closing = Boolean(tag[1]);
    const name = tag[2].toLowerCase();
    if (name === 'tr') {
      flush();
      row = !closing;
      if (row) current = '| ';
    } else if (row && /^(td|th)$/.test(name)) {
      if (closing) current = current.trimEnd() + ' | ';
    } else if (name === 'br') {
      if (row) current += ' / ';
      else flush();
    } else if (row) {
      if (closing && boundary.test(name)) current += ' ';
    } else if (/^h[1-6]$/.test(name)) {
      flush();
      if (!closing) current = '#'.repeat(Number(name[1])) + ' ';
    } else if (name === 'li') {
      flush();
      if (!closing) current = '- ';
    } else if (name === 'pre') {
      flush();
      pre = !closing;
    } else if (boundary.test(name)) flush();
  }
  flush();
  const lines = [];
  for (const block of blocks) {
    for (const logical of block
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean)) {
      let rest = logical;
      while (rest.length > LINE_WIDTH) {
        const space = rest.lastIndexOf(' ', LINE_WIDTH);
        const end = space > LINE_WIDTH / 2 ? space : LINE_WIDTH;
        lines.push(rest.slice(0, end));
        rest = rest.slice(end).trimStart();
      }
      if (rest) lines.push(rest);
    }
  }
  if (!lines.length) throw new Error('The article contains no readable text.');
  return { title, lines, links };
}

async function retrieve(raw, fetchImpl, navigation = false) {
  let current = navigation ? TOC : readableUrl(raw);
  for (let redirects = 0; redirects <= 5; redirects++) {
    const response = await fetchImpl(current, {
      redirect: 'manual',
      signal: AbortSignal.timeout(20000),
      headers: { 'User-Agent': 'senior-specialist-documentation-reader/1.0' },
    });
    if ([301, 302, 303, 307, 308].includes(response.status)) {
      const location = response.headers.get('location');
      await response.body?.cancel();
      if (!location) throw new Error('Redirect without a destination.');
      if (redirects === 5) throw new Error('Too many documentation redirects.');
      if (navigation) throw new Error('Refused navigation redirect.');
      const target = articleLink(location, current);
      if (!target) throw new Error('Unsafe documentation redirect.');
      current = target;
      continue;
    }
    if (!response.ok) {
      await response.body?.cancel();
      throw new Error(`Documentation request failed: HTTP ${response.status}.`);
    }
    const contentType = response.headers.get('content-type') ?? '';
    const format = navigation
      ? /^application\/json(?:;|$)/i
      : /^(?:text\/html|application\/xhtml\+xml)(?:;|$)/i;
    if (!format.test(contentType)) {
      await response.body?.cancel();
      throw new Error('Unexpected documentation format.');
    }
    if (Number(response.headers.get('content-length') ?? 0) > MAX_BYTES) {
      await response.body?.cancel();
      throw new Error('Article exceeds the 4 MiB read limit; use a browser.');
    }
    const reader = response.body?.getReader();
    if (!reader) throw new Error('Empty documentation response.');
    const chunks = [];
    let size = 0;
    while (true) {
      const chunk = await reader.read();
      if (chunk.done) break;
      size += chunk.value.byteLength;
      if (size > MAX_BYTES) {
        await reader.cancel();
        throw new Error('Article exceeds the 4 MiB read limit; use a browser.');
      }
      chunks.push(chunk.value);
    }
    const bytes = new Uint8Array(size);
    let offset = 0;
    for (const chunk of chunks) {
      bytes.set(chunk, offset);
      offset += chunk.byteLength;
    }
    const charset = contentType.match(/charset=["']?([\w-]+)/i)?.[1] ?? 'utf-8';
    const body = new TextDecoder(charset).decode(bytes);
    return {
      url: current,
      fetchedAt: new Date().toISOString(),
      sha256: createHash('sha256').update(bytes).digest('hex'),
      body,
    };
  }
  throw new Error('Too many documentation redirects.');
}

export async function readArticle(raw, { fetchImpl = fetch } = {}) {
  const { body, ...evidence } = await retrieve(raw, fetchImpl);
  const article = extractArticle(body, evidence.url);
  return { ...evidence, ...article };
}

export async function readNavigation(fetchImpl = fetch) {
  const { body, ...evidence } = await retrieve(TOC, fetchImpl, true);
  return { ...evidence, items: JSON.parse(body) };
}

export function selectLines(article, { find = '', start, lines = 32 } = {}) {
  if (!Number.isInteger(lines) || lines < 1 || lines > MAX_LINES)
    throw new Error(`--lines must be an integer from 1 to ${MAX_LINES}.`);
  if (start !== undefined && (!Number.isInteger(start) || start < 1))
    throw new Error('--start must be a positive line number.');
  const needle = fold(find);
  const matches = needle
    ? article.lines.flatMap((line, index) => (fold(line).includes(needle) ? [index + 1] : []))
    : [];
  const first = start ?? (needle ? Math.max(1, (matches[0] ?? 1) - 3) : 1);
  const selected =
    needle && !matches.length && start === undefined
      ? []
      : article.lines.slice(first - 1, first - 1 + lines);
  const last = first - 1 + selected.length;
  return {
    first,
    last,
    total: article.lines.length,
    matchCount: matches.length,
    matches: matches.slice(0, 20),
    selected,
    next: selected.length && last < article.lines.length ? last + 1 : null,
  };
}

export function parseArguments(args) {
  if (!args.length || args[0] === '--help') return null;
  const [url, ...rest] = args;
  const options = {};
  for (let i = 0; i < rest.length; i++) {
    const flag = rest[i],
      value = rest[i + 1];
    if (flag === '--links') {
      if (options.links) throw new Error('Repeated option: --links.');
      options.links = true;
      continue;
    }
    if (
      !['--find', '--start', '--lines'].includes(flag) ||
      value === undefined ||
      value.startsWith('--')
    )
      throw new Error('Use URL [--links] [--find "text"] [--start N] [--lines N].');
    const key = flag.slice(2);
    if (Object.hasOwn(options, key)) throw new Error(`Repeated option: ${flag}.`);
    options[key] = flag === '--find' ? value : Number(value);
    i++;
  }
  if (options.links) selectLinks({ links: [] }, options);
  else selectLines({ lines: [] }, options);
  return { url: readableUrl(url), options };
}

export function selectLinks(article, { find = '', start = 1, lines = 20 } = {}) {
  if (!Number.isInteger(lines) || lines < 1 || lines > 20)
    throw new Error('--lines in link mode must be an integer from 1 to 20.');
  if (!Number.isInteger(start) || start < 1)
    throw new Error('--start must be a positive link number.');
  const matches = article.links.filter((link) =>
    fold(`${link.label} ${link.url}`).includes(fold(find)),
  );
  return {
    total: article.links.length,
    matches: matches.length,
    first: start,
    selected: matches.slice(start - 1, start - 1 + lines),
    next: start - 1 + lines < matches.length ? start + lines : null,
  };
}

export async function main(args) {
  const parsed = parseArguments(args);
  if (!parsed) {
    console.log(
      'Usage: node scripts/documentation-read.mjs URL [--links] [--find "text"] [--start N] [--lines N]',
    );
    console.log(`Reads live HTML within ${BASE}; default 32 lines, maximum ${MAX_LINES}.`);
    console.log(
      'Find is accent-insensitive text search within this article. Use --start for subsequent excerpts. Nothing is saved.',
    );
    console.log(
      '--links lists article destinations instead of text (default/max 20 links); --start and --find paginate/filter that list.',
    );
    return;
  }
  const article = await readArticle(parsed.url);
  printArticle(article, parsed.options);
}

export function printArticle(article, options = {}) {
  if (options.links) {
    const page = selectLinks(article, options);
    console.log(
      JSON.stringify(
        {
          url: article.url,
          title: article.title,
          fetchedAt: article.fetchedAt,
          sha256: article.sha256,
          totalLinks: page.total,
          matchingLinks: page.matches,
          first: page.first,
          links: page.selected,
          nextStart: page.next,
        },
        null,
        2,
      ),
    );
    console.log('Only article links inside this manual are listed.');
    if (page.next) console.log(`Continue with --links --start ${page.next}.`);
    return;
  }
  const excerpt = selectLines(article, options);
  console.log(
    JSON.stringify(
      {
        url: article.url,
        title: article.title,
        fetchedAt: article.fetchedAt,
        sha256: article.sha256,
        totalLines: excerpt.total,
        ...(options.find
          ? {
              find: options.find,
              matchingLines: excerpt.matches,
              matchCount: excerpt.matchCount,
            }
          : {}),
      },
      null,
      2,
    ),
  );
  if (!excerpt.selected.length)
    console.log(
      'No lines selected. A text search miss is not evidence that the product lacks a capability.',
    );
  for (let i = 0; i < excerpt.selected.length; i++)
    console.log(`${excerpt.first + i}: ${excerpt.selected[i]}`);
  console.log(
    excerpt.next
      ? `Continue with --start ${excerpt.next}. Line positions may change if the source hash changes.`
      : 'End of selected article or no matching excerpt.',
  );
  console.log(
    'HTML text extraction is source evidence, not API execution. Inspect the original page for diagrams or complex table layouts.',
  );
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  main(process.argv.slice(2)).catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
}
