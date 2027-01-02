import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

import { parseManifest, parseRegistryIndex, parseSkillDocument } from '@senior-skills/core';

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const domainSkills = [
  'senior-bpm',
  'senior-connect',
  'senior-ged',
  'senior-hcm-specialist',
  'senior-sign',
];
const platformManual = 'https://documentacao.senior.com.br/seniorxplatform/manual-do-usuario/';
const scopedManuals = {
  'senior-bpm': 'https://documentacao.senior.com.br/bpm/7.0.0/',
  'senior-connect': `${platformManual}senior-connect/`,
  'senior-ged': `${platformManual}ged/`,
  'senior-sign': `${platformManual}sign-studio/`,
};
const manifests = new Map(
  readdirSync(join(repoRoot, 'skills'), { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => {
      const source = join(repoRoot, 'skills', entry.name, 'skill.yaml');
      return [entry.name, parseManifest(readFileSync(source, 'utf8'), { strict: true }).manifest];
    }),
);

test('the catalog contains exactly the five approved Senior specialists', () => {
  const directories = [...manifests.keys()].sort();
  assert.deepEqual(directories, domainSkills);
});

test('the registry lists only the five approved specialists at their manifest versions', () => {
  const indexPath = join(repoRoot, 'registry', 'skills.yaml');
  const content = readFileSync(indexPath, 'utf8');
  const index = parseRegistryIndex(content, indexPath);
  const registered = index.skills.map((skill) => skill.name).sort();
  assert.deepEqual(registered, domainSkills);
  for (const skill of index.skills) {
    const manifest = manifests.get(skill.name);
    assert.ok(manifest, `Missing package: ${skill.name}`);
    assert.equal(skill.latest, manifest.version);
    assert.equal(skill.description, manifest.description);
  }
});

for (const name of domainSkills) {
  test(`${name} has an independent manifest and a direct route to each guide`, () => {
    const manifest = manifests.get(name);
    assert.ok(manifest, `Missing specialist: ${name}`);
    assert.equal(manifest.name, name);
    for (const key of ['dependencies', 'optionalDependencies', 'suggests']) {
      assert.deepEqual(manifest[key] ?? [], [], `${name} declares ${key}`);
    }
    const folder = join(repoRoot, 'skills', name);
    const entry = join(folder, 'SKILL.md');
    const content = readFileSync(entry, 'utf8');
    const { frontmatter, body } = parseSkillDocument(content, entry);
    assert.deepEqual(frontmatter, { name, description: manifest.description });
    const lines = content.trimEnd().split(/\r?\n/).length;
    assert.ok(lines <= 200, `${entry} has ${lines} lines`);
    const files = readdirSync(folder, { recursive: true, withFileTypes: true });
    const paths = new Set();
    const manual = scopedManuals[name];
    const directories = [];
    for (const file of files) {
      const path = join(file.parentPath, file.name);
      if (file.isDirectory()) {
        assert.equal(file.parentPath, folder, `Nested directory: ${path}`);
        directories.push(file.name);
        continue;
      }
      paths.add(path);
    }
    assert.deepEqual(directories.sort(), ['references', 'scripts']);
    const tools = [
      'scripts/documentation-index.mjs',
      'scripts/documentation-read.mjs',
      'references/documentation-index.jsonl',
      'references/coverage.json',
    ];
    for (const tool of tools) {
      const toolPath = join(folder, tool);
      assert.ok(paths.has(toolPath), `Missing documentation tool: ${toolPath}`);
      if (manual) assert.ok(body.includes(`](${tool})`), `Missing entrypoint route: ${tool}`);
    }
    const inventoryPath = join(folder, 'references', 'documentation-index.jsonl');
    const rows = readFileSync(inventoryPath, 'utf8').trim().split('\n');
    const indexed = new Set(rows.map((row) => JSON.parse(row).url));
    const reportPath = join(folder, 'references', 'coverage.json');
    const coverage = JSON.parse(readFileSync(reportPath, 'utf8'));
    assert.equal(indexed.size, rows.length, `Duplicate pages in ${name}`);
    assert.equal(indexed.size, coverage.resources);
    if (manual) {
      assert.equal(coverage.manual, manual);
      assert.ok(indexed.has(coverage.entry));
      for (const url of indexed) assert.ok(url.startsWith(manual), `Outside ${name}: ${url}`);
    }
    for (const path of paths) {
      if (!path.endsWith('.md')) continue;
      if (path !== entry) {
        const guide = relative(folder, path).replaceAll('\\', '/');
        assert.ok(body.includes(`](${guide})`), `Unreachable guide: ${path}`);
      }
      const markdown = readFileSync(path, 'utf8');
      const sources = [];
      for (const [, target] of markdown.matchAll(/\]\(([^)]+)\)/g)) {
        if (target.startsWith('#')) continue;
        if (target.startsWith('https://')) {
          const source = new URL(target);
          if (manual) {
            assert.ok(source.href.startsWith(manual), `Out of scope: ${target}`);
            assert.ok(indexed.has(source.href), `Unindexed article: ${target}`);
          }
          sources.push(source);
          continue;
        }
        const directory = dirname(path);
        const [filename] = target.split('#');
        const destination = resolve(directory, filename);
        assert.ok(paths.has(destination), `Missing or external file: ${path} → ${target}`);
        if (destination.endsWith('.md')) {
          assert.equal(path, entry, `Chained guide: ${path} → ${target}`);
        }
      }
      if (manual) assert.ok(sources.length > 0, `Missing official source in ${path}`);
    }
  });
}
