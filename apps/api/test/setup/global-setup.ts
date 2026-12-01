import { resolve } from 'node:path';
import { MongoMemoryServer } from 'mongodb-memory-server';

declare global {
  var __MONGOD__: MongoMemoryServer | undefined;
}

/** One in-memory MongoDB for the whole run; every test file uses its own database on it. */
export default async function globalSetup(): Promise<void> {
  // The binary is downloaded once by the install step into the workspace-level cache.
  process.env.MONGOMS_DOWNLOAD_DIR ??= resolve(
    __dirname,
    '../../../../node_modules/.cache/mongodb-memory-server',
  );

  const mongod = await MongoMemoryServer.create();
  globalThis.__MONGOD__ = mongod;
  process.env.TEST_MONGO_URI = mongod.getUri();
}
