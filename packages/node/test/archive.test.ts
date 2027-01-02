import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { gzipSync } from 'node:zlib';
import { Header, type HeaderData } from 'tar';
import { AgentSkillsError, ErrorCode } from '@senior-skills/core';
import { NodeArchiveReader } from '../src/archive.ts';

function record(path: string, body = '', metadata: HeaderData = {}): Buffer {
  const bytes = Buffer.from(body);
  const block = Buffer.alloc(512);
  const header = new Header({ path, size: bytes.length, mode: 0o644, type: 'File', ...metadata });
  header.encode(block);
  const padding = Buffer.alloc((512 - (bytes.length % 512)) % 512);
  return Buffer.concat([block, bytes, padding]);
}

function archive(...records: Buffer[]): Buffer {
  const end = Buffer.alloc(1024);
  const data = Buffer.concat([...records, end]);
  return gzipSync(data);
}

function unsafeArchive(error: unknown): boolean {
  return error instanceof AgentSkillsError && error.code === ErrorCode.UNSAFE_ARCHIVE;
}

describe('NodeArchiveReader', () => {
  const reader = new NodeArchiveReader();
  const limits = { maxEntries: 2, maxEntryBytes: 4, maxTotalBytes: 6 };
  const bounded = new NodeArchiveReader(limits);

  it('reads a split body, an empty file and a directory without writing to disk', async () => {
    const content = 'á'.repeat(24000);
    const directory = record('pkg/', '', { type: 'Directory' });
    const file = record('pkg/SKILL.md', content);
    const empty = record('pkg/empty');
    const input = archive(directory, file, empty);
    const entries = await reader.read(input);
    assert.equal(entries.length, 3);
    assert.equal(entries[0]?.type, 'directory');
    assert.equal(entries[1]?.path, 'pkg/SKILL.md');
    assert.equal(entries[1]?.mode, 0o644);
    const fileEntry = entries[1];
    assert.ok(fileEntry);
    const actual = Buffer.from(fileEntry.bytes).toString('utf8');
    assert.equal(actual, content);
    assert.equal(entries[2]?.size, 0);
  });

  it('preserves unsafe paths and both link types for the installer to reject', async () => {
    const path = record('../outside', 'x');
    const symbolic = record('sym', '', { type: 'SymbolicLink', linkpath: '../outside' });
    const hard = record('hard', '', { type: 'Link', linkpath: 'other' });
    const input = archive(path, symbolic, hard);
    const entries = await reader.read(input);
    assert.equal(entries[0]?.path, '../outside');
    assert.equal(entries[1]?.type, 'symlink');
    assert.equal(entries[1]?.linkTarget, '../outside');
    assert.equal(entries[2]?.type, 'symlink');
    assert.equal(entries[2]?.linkTarget, 'other');
  });

  it('accepts exact limits and refuses excess entries, declared sizes and cumulative bytes', async () => {
    const first = record('a', '1234');
    const second = record('b', '56');
    const limit = archive(first, second);
    const accepted = await bounded.read(limit);
    assert.equal(accepted.length, 2);
    const empty = record('empty');
    const oversized = record('too-large', '12345');
    const more = record('extra', '789');
    const inputs = [archive(first, second, empty), archive(oversized), archive(first, more)];
    for (const data of inputs) {
      await assert.rejects(bounded.read(data), unsafeArchive);
    }
  });

  it('rejects malformed gzip, invalid checksums and incomplete tar bodies', async () => {
    const valid = record('skill.yaml', 'name: test');
    const badHeader = Buffer.from(valid);
    badHeader[0] = 0x41;
    const truncated = valid.subarray(0, 514);
    const data = archive(valid);
    const inputs = [valid, archive(badHeader), gzipSync(truncated), data.subarray(0, -4)];
    for (const input of inputs) {
      await assert.rejects(reader.read(input), unsafeArchive);
    }
  });

  it('counts expanded bytes even after the tar end blocks', async () => {
    const file = record('a', 'x');
    const zeros = Buffer.alloc(2 * 1024 * 1024);
    const firstMember = archive(file);
    const secondMember = gzipSync(zeros);
    const input = Buffer.concat([firstMember, secondMember]);
    await assert.rejects(bounded.read(input), unsafeArchive);
  });
});
