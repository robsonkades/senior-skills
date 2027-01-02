import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import {
  BASE,
  ENTRY,
  fold,
  printArticle,
  readArticle,
  readableUrl,
  readNavigation,
} from './documentation-read.mjs';

const indexPath = new URL('../references/documentation-index.jsonl', import.meta.url);
const coveragePath = new URL('../references/coverage.json', import.meta.url);

function usageError(message) {
  const error = new Error(message);
  error.exitCode = 2;
  return error;
}

export function searchRecords(records, query, { scope = 'current' } = {}) {
  if (!['all', 'current'].includes(scope)) throw usageError('scope must be current or all');
  const terms = fold(query).split(/\s+/).filter(Boolean);
  const phrase = terms.join(' ');
  const ranked = [];
  for (const record of records) {
    if (readableUrl(record.url) !== record.url) throw new Error('Invalid manual index entry.');
    const title = fold(record.title ?? '');
    const titleWords = new Set(title.split(/[^\p{Letter}\p{Number}]+/u));
    const url = fold(record.url.slice(BASE.length)).replaceAll('-', ' ');
    const direct = `${title} ${url}`;
    const labels = [...(record.navigation ?? []).flat(), ...(record.headings ?? [])];
    const text = [direct, fold(labels.join(' '))].join(' ');
    if (!terms.every((term) => text.includes(term))) continue;
    const score = [
      record.validation === 'html-fetched-links-extracted' ? 0 : 1,
      terms.every((term) => direct.includes(term)) ? 0 : 1,
      title.trim() === phrase ? 0 : 1,
      -terms.filter((term) => titleWords.has(term)).length,
      -terms.filter((term) => title.includes(term)).length,
      -terms.filter((term) => url.includes(term)).length,
    ];
    ranked.push({ record, score });
  }
  ranked.sort((a, b) => {
    for (let i = 0; i < a.score.length; i++) {
      const difference = a.score[i] - b.score[i];
      if (difference) return difference;
    }
    return a.record.url < b.record.url ? -1 : a.record.url > b.record.url ? 1 : 0;
  });
  return ranked.map(({ record }) => record);
}

export function searchPage(records, query, { offset = 0, limit = 30, scope = 'current' } = {}) {
  if (!Number.isSafeInteger(offset) || offset < 0)
    throw usageError('offset must be a non-negative safe integer');
  if (!Number.isSafeInteger(limit) || limit < 1 || limit > 100)
    throw usageError('limit must be an integer from 1 to 100');
  const matches = searchRecords(records, query, { scope });
  const results = matches.slice(offset, offset + limit);
  const nextOffset = offset + results.length < matches.length ? offset + results.length : null;
  return { total: matches.length, offset, limit, scope, nextOffset, results };
}

export function parseSearchArgs(args) {
  const options = { offset: 0, limit: 30, scope: 'current' };
  const terms = [];
  let read = false;
  const seen = new Set();
  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg === '--read') {
      if (read) throw usageError('Duplicate search option: --read');
      read = true;
      continue;
    }
    if (arg === '--') {
      terms.push(...args.slice(i + 1));
      break;
    }
    if (arg === '--help' || arg === '-h') return { help: true };
    if (!arg.startsWith('-')) {
      terms.push(arg);
      continue;
    }
    const [flag, ...inline] = arg.split('=');
    if (!['--offset', '--limit', '--scope'].includes(flag))
      throw usageError(`Unknown search option: ${flag}`);
    if (seen.has(flag)) throw usageError(`Duplicate search option: ${flag}`);
    seen.add(flag);
    const value = inline.length ? inline.join('=') : args[++i];
    if (value === undefined || value.startsWith('--'))
      throw usageError(`Missing value for ${flag}`);
    const key = flag.slice(2);
    if (key === 'scope') options.scope = value;
    else {
      if (!/^\d+$/.test(value)) throw usageError(`${key} requires a whole number`);
      options[key] = Number(value);
    }
  }
  const query = terms.join(' ').trim();
  if (!query) throw usageError('search requires at least one search term');
  // Reuse the public paging contract without reading the index or making a network request.
  searchPage([], query, options);
  return { query, read, ...options };
}

export async function readIndex() {
  const raw = await readFile(indexPath, 'utf8');
  return raw
    .trim()
    .split('\n')
    .map((line) => JSON.parse(line));
}

// The official TOC uses product-relative slugs even with a leading slash.
export function navigationRecords(items) {
  const records = new Map();
  let excluded = 0;
  function walk(nodes, parent = []) {
    for (const item of nodes) {
      const path = [...parent, String(item.titulo ?? '').trim()];
      if (item.url) {
        const raw = /^\/(?!\/)/.test(item.url) ? BASE + item.url.slice(1) : item.url;
        try {
          const url = readableUrl(raw);
          const record = records.get(url) ?? { url, navigation: [] };
          record.navigation.push(path);
          records.set(url, record);
        } catch {
          excluded++;
        }
      }
      if (item.itens) walk(item.itens, path);
    }
  }
  walk(items);
  if (!records.size) throw new Error('Empty manual navigation. Keep the existing index.');
  return { records, excluded };
}

// Maintainers run this explicitly. A normal search never refreshes or edits the package.
async function refresh() {
  const { items, ...source } = await readNavigation();
  const { records, excluded } = navigationRecords(items);
  const navigationPages = records.size;
  if (!records.has(ENTRY)) records.set(ENTRY, { url: ENTRY });
  const skippedLinks = [];
  for (const record of records.values()) {
    if (records.size > 250)
      throw new Error('Manual grew beyond the refresh budget. Review the new links.');
    try {
      const article = await readArticle(record.url);
      const headings = article.lines
        .filter((line) => /^#{1,6} /.test(line))
        .map((line) => line.replace(/^#+ /, ''));
      Object.assign(record, {
        title: article.title,
        headings: [...new Set(headings)],
        finalUrl: article.url,
        sha256: article.sha256,
        fetchedAt: article.fetchedAt,
        validation: 'html-fetched-links-extracted',
      });
      for (const { url } of article.links) {
        if (!records.has(url)) records.set(url, { url, discoveredFrom: record.url });
      }
    } catch (error) {
      if (/HTTP 429/.test(error.message))
        throw new Error('Rate limited. Stop and resume later.', { cause: error });
      // A stale secondary link must not replace or invalidate an official TOC entry.
      const stale =
        /^(Unsafe documentation redirect|Soft 404|Documentation request failed: HTTP 404)/.test(
          error.message,
        );
      if (!record.discoveredFrom || !stale) {
        throw new Error('Refresh stopped at ' + record.url + '. ' + error.message, {
          cause: error,
        });
      }
      skippedLinks.push({ ...record, reason: error.message });
    }
    await new Promise((done) => setTimeout(done, 120));
  }
  const sorted = [...records.values()]
    .filter((record) => record.validation)
    .sort((a, b) => a.url.localeCompare(b.url, 'en'));
  const coverage = {
    schemaVersion: 1,
    manual: BASE,
    entry: ENTRY,
    source,
    navigationPages,
    excluded,
    skippedLinks,
    resources: sorted.length,
    generatedAt: new Date().toISOString(),
    interpretation:
      'Official table of contents and linked in-scope HTML articles. Searchable metadata only. Read the live passage before making product claims.',
  };
  const rows = sorted.map((record) => JSON.stringify(record)).join('\n') + '\n';
  const stats = JSON.stringify(coverage, null, 2) + '\n';
  await writeFile(indexPath, rows);
  await writeFile(coveragePath, stats);
  console.log(stats);
}

async function main([command, ...args]) {
  if (command === 'refresh' && !args.length) return refresh();
  if (command === 'stats' && !args.length) {
    const stats = await readFile(coveragePath, 'utf8');
    console.log(stats);
    return;
  }
  if (command === 'search') {
    const options = parseSearchArgs(args);
    if (!options.help) {
      const records = await readIndex();
      const { results, ...page } = searchPage(records, options.query, options);
      console.log(JSON.stringify(page));
      if (options.read) {
        if (!results.length)
          throw new Error(
            'No matching page at this offset. Try broader terms or read a known article URL.',
          );
        console.log(
          'Reading the first ranked result on this page. Check its scope before relying on it.',
        );
        const article = await readArticle(results[0].url);
        printArticle(article);
      } else {
        console.log(
          'Local titles, URLs, navigation and headings only. Read the live article for evidence.',
        );
        for (const item of results) console.log(item.title + '\n' + item.url + '\n');
      }
      return;
    }
  } else if (command && !['help', '-h', '--help'].includes(command))
    throw usageError('Unknown command or arguments.');
  console.log(
    'Usage: node scripts/documentation-index.mjs search <terms> [--offset N] [--limit 1..100] [--read]',
  );
  console.log(
    'stats shows coverage. refresh replaces the index after a successful live crawl of this manual.',
  );
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  main(process.argv.slice(2)).catch((error) => {
    console.error(error.message);
    process.exitCode = error.exitCode ?? 1;
  });
}
