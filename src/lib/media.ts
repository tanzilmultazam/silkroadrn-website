import { existsSync } from 'node:fs';
import { join } from 'node:path';
import type { MediaItem } from '../data/media';

/** Serve the local copy when it has been fetched, otherwise the old-site URL. */
export function src(item: MediaItem): string {
  const onDisk = join(process.cwd(), 'public', item.local);
  return existsSync(onDisk) ? item.local : item.remote;
}
