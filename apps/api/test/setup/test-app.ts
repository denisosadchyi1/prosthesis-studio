import { randomUUID } from 'node:crypto';
import { getConnectionToken } from '@nestjs/mongoose';
import type { NestExpressApplication } from '@nestjs/platform-express';
import { Test } from '@nestjs/testing';
import { PROSTHESIS_MODELS, type ProsthesisModelId } from '@prosthesis/shared';
import type { Connection } from 'mongoose';
import request from 'supertest';
import { AppModule } from '../../src/app.module';
import { configureApp } from '../../src/app.setup';
import { loadConfig } from '../../src/config/app-config';
import { MemoryStorageService } from '../../src/storage/memory-storage.service';
import { StorageService } from '../../src/storage/storage.service';

export type TestAgent = ReturnType<typeof request.agent>;

export interface TestContext {
  app: NestExpressApplication;
  storage: MemoryStorageService;
  connection: Connection;
  agent(): TestAgent;
  close(): Promise<void>;
}

export async function createTestApp(env: Record<string, string> = {}): Promise<TestContext> {
  const baseUri = process.env.TEST_MONGO_URI;
  if (!baseUri) throw new Error('TEST_MONGO_URI is not set; is the jest globalSetup configured?');

  const config = loadConfig({
    NODE_ENV: 'test',
    MONGO_URI: `${baseUri.replace(/\/$/, '')}/${randomUUID()}`,
    JWT_SECRET: 'test-secret-that-is-long-enough-for-hs256-signing',
    STORAGE_DRIVER: 'memory',
    BCRYPT_ROUNDS: '4',
    RATE_LIMIT_PER_MINUTE: '10000',
    AUTH_RATE_LIMIT_PER_MINUTE: '10000',
    ...env,
  });

  const moduleRef = await Test.createTestingModule({
    imports: [AppModule.register(config)],
  }).compile();

  const app = moduleRef.createNestApplication<NestExpressApplication>({ logger: false });
  configureApp(app, config);
  await app.init();

  const connection = app.get<Connection>(getConnectionToken());
  // Unique indexes must exist before tests rely on them (autoIndex builds them in the background).
  await connection.syncIndexes();

  return {
    app,
    connection,
    storage: app.get(StorageService) as MemoryStorageService,
    agent: () => request.agent(app.getHttpServer()),
    async close() {
      await connection.dropDatabase();
      await app.close();
    },
  };
}

let userCounter = 0;

export async function signUp(
  agent: TestAgent,
  overrides: Partial<{ email: string; password: string; firstName: string; lastName: string }> = {},
) {
  userCounter += 1;
  const body = {
    firstName: 'Test',
    lastName: `User${userCounter}`,
    email: `user${userCounter}-${randomUUID()}@example.com`,
    password: 'correct horse battery',
    ...overrides,
  };
  const response = await agent.post('/api/auth/register').send(body).expect(201);
  return { ...body, id: response.body.id as string, response };
}

export function completeParts(modelId: ProsthesisModelId, color = '#336699') {
  return Object.fromEntries(
    PROSTHESIS_MODELS[modelId].parts.map((part) => [part, { material: 'matte-polymer', color }]),
  );
}

export const PNG_BYTES = Buffer.concat([
  Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
  Buffer.alloc(64, 1),
]);

export const WEBP_BYTES = Buffer.concat([
  Buffer.from('RIFF'),
  Buffer.from([0x24, 0, 0, 0]),
  Buffer.from('WEBPVP8 '),
  Buffer.alloc(48, 2),
]);

export function sessionCookie(response: { headers: Record<string, unknown> }): string | undefined {
  const cookies = response.headers['set-cookie'] as string[] | string | undefined;
  const list = Array.isArray(cookies) ? cookies : cookies ? [cookies] : [];
  return list.find((cookie) => cookie.startsWith('pc_session='));
}
