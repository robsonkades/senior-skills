import { createGunzip } from 'node:zlib';
import * as tar from 'tar';
import {
  AgentSkillsError,
  ErrorCode,
  type ArchiveEntry,
  type ArchiveReader,
} from '@senior-skills/core';

export interface ArchiveLimits {
  readonly maxEntries: number;
  readonly maxEntryBytes: number;
  readonly maxTotalBytes: number;
}

export const DEFAULT_ARCHIVE_LIMITS: ArchiveLimits = {
  maxEntries: 5_000,
  maxEntryBytes: 16 * 1024 * 1024,
  maxTotalBytes: 64 * 1024 * 1024,
};

/**
 * Parse gzip-compressed tar in memory. Reject malformed input and bound resource use.
 * Preserve paths and link targets for the installer's SafeExtractor to validate.
 */
export class NodeArchiveReader implements ArchiveReader {
  private readonly limits: ArchiveLimits;

  constructor(limits: ArchiveLimits = DEFAULT_ARCHIVE_LIMITS) {
    this.limits = limits;
  }

  async read(data: Uint8Array): Promise<readonly ArchiveEntry[]> {
    const entries: ArchiveEntry[] = [];
    let totalBytes = 0;

    const parser = new tar.Parser({ strict: true, platform: 'posix' });
    // Bound all expanded bytes, including metadata, padding and trailing gzip members.
    // Allow one header and one padding block per entry, plus the two end blocks.
    const framingBytes = (this.limits.maxEntries + 1) * 1024;
    const expansionLimit = this.limits.maxTotalBytes + framingBytes + parser.maxMetaEntrySize;
    let expandedBytes = 0;
    let current: ArchiveEntry | undefined;
    let offset = 0;

    const drain = () => {
      for (let event = parser.next(); event; event = parser.next()) {
        if (event.type === 'entry') {
          const entry = event.entry;
          if (entries.length >= this.limits.maxEntries) {
            throw new AgentSkillsError(
              ErrorCode.UNSAFE_ARCHIVE,
              `Archive contains more than ${this.limits.maxEntries} entries`,
              { data: { maxEntries: this.limits.maxEntries } },
            );
          }
          if (entry.ignore || !Number.isSafeInteger(entry.size) || entry.size < 0) {
            throw new AgentSkillsError(ErrorCode.UNSAFE_ARCHIVE, 'Invalid archive entry');
          }
          if (entry.size > this.limits.maxEntryBytes) {
            throw new AgentSkillsError(
              ErrorCode.UNSAFE_ARCHIVE,
              `Archive entry exceeds ${this.limits.maxEntryBytes} bytes`,
              { data: { path: entry.path, maxEntryBytes: this.limits.maxEntryBytes } },
            );
          }
          totalBytes += entry.size;
          if (totalBytes > this.limits.maxTotalBytes) {
            throw new AgentSkillsError(
              ErrorCode.UNSAFE_ARCHIVE,
              `Archive expands to more than ${this.limits.maxTotalBytes} bytes`,
              { data: { maxTotalBytes: this.limits.maxTotalBytes } },
            );
          }
          // Validate the declared size before allocating any space for the body.
          current = {
            path: entry.path,
            type: toEntryType(entry.type),
            size: entry.size,
            mode: entry.mode ?? 0,
            ...(entry.linkpath == null ? {} : { linkTarget: entry.linkpath }),
            bytes: new Uint8Array(entry.size),
          };
          offset = 0;
        } else if (event.type === 'body') {
          if (!current || offset + event.data.length > current.size) {
            throw new AgentSkillsError(ErrorCode.UNSAFE_ARCHIVE, 'Unexpected archive body');
          }
          current.bytes.set(event.data, offset);
          offset += event.data.length;
        } else if (event.type === 'entryEnd') {
          if (!current || offset !== current.size) {
            throw new AgentSkillsError(ErrorCode.UNSAFE_ARCHIVE, 'Incomplete archive entry');
          }
          entries.push(current);
          current = undefined;
        }
      }
    };

    const gunzip = createGunzip();
    try {
      gunzip.end(data);
      for await (const chunk of gunzip) {
        expandedBytes += chunk.length;
        if (expandedBytes > expansionLimit) {
          throw new AgentSkillsError(
            ErrorCode.UNSAFE_ARCHIVE,
            'Archive exceeds its expansion limit',
          );
        }
        parser.push(chunk);
        drain();
      }
      parser.end();
      drain();
      return entries;
    } catch (cause) {
      if (cause instanceof AgentSkillsError) throw cause;
      throw new AgentSkillsError(ErrorCode.UNSAFE_ARCHIVE, 'Could not read archive', {
        hints: ['The download may be truncated or is not a valid .tar.gz'],
        cause,
      });
    } finally {
      gunzip.destroy();
    }
  }
}

function toEntryType(type: string | undefined): ArchiveEntry['type'] {
  switch (type) {
    case 'File':
    case 'OldFile':
    case 'ContiguousFile':
      return 'file';
    case 'Directory':
      return 'directory';
    case 'SymbolicLink':
    case 'Link':
      return 'symlink';
    default:
      return 'other';
  }
}
