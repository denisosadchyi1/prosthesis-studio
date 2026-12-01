import type { Readable } from 'node:stream';

export interface StoredObject {
  body: Buffer | Readable;
  contentType: string;
}

/** Port for binary object storage; adapters: S3 (AWS or any S3-compatible server) and in-memory. */
export abstract class StorageService {
  abstract put(key: string, body: Buffer, contentType: string): Promise<void>;
  abstract get(key: string): Promise<StoredObject | null>;
  abstract delete(key: string): Promise<void>;
  abstract deleteByPrefix(prefix: string): Promise<void>;
}
