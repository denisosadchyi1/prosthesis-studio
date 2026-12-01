import { InvalidConfigError, loadConfig } from './app-config';

const base = {
  MONGO_URI: 'mongodb://localhost:27017/test',
  JWT_SECRET: 'x'.repeat(32),
  STORAGE_DRIVER: 'memory',
};

describe('loadConfig', () => {
  it('applies defaults', () => {
    const config = loadConfig(base);

    expect(config.port).toBe(3000);
    expect(config.jwt.ttlSeconds).toBe(7 * 24 * 60 * 60);
    expect(config.cookie.secure).toBe(false);
    expect(config.corsOrigins).toEqual([]);
    expect(config.storage).toEqual({ driver: 'memory' });
  });

  it('defaults to secure cookies in production', () => {
    expect(loadConfig({ ...base, NODE_ENV: 'production' }).cookie.secure).toBe(true);
    expect(
      loadConfig({ ...base, NODE_ENV: 'production', COOKIE_SECURE: 'false' }).cookie.secure,
    ).toBe(false);
  });

  it('parses S3 settings and CORS origins', () => {
    const config = loadConfig({
      ...base,
      STORAGE_DRIVER: 's3',
      S3_BUCKET: 'thumbnails',
      S3_ENDPOINT: 'http://storage:9000',
      S3_FORCE_PATH_STYLE: 'true',
      S3_ACCESS_KEY_ID: 'key',
      S3_SECRET_ACCESS_KEY: 'secret',
      CORS_ORIGIN: 'http://localhost:5173, https://example.com',
    });

    expect(config.corsOrigins).toEqual(['http://localhost:5173', 'https://example.com']);
    expect(config.storage).toEqual({
      driver: 's3',
      bucket: 'thumbnails',
      region: 'us-east-1',
      endpoint: 'http://storage:9000',
      forcePathStyle: true,
      createBucket: false,
      credentials: { accessKeyId: 'key', secretAccessKey: 'secret' },
    });
  });

  it('fails fast and lists every invalid variable', () => {
    expect(() => loadConfig({ JWT_SECRET: 'short' })).toThrow(InvalidConfigError);
    expect(() => loadConfig({ JWT_SECRET: 'short' })).toThrow(
      /MONGO_URI[\s\S]*JWT_SECRET must be at least 32 characters long/,
    );
  });

  it('requires a bucket for S3 storage', () => {
    expect(() => loadConfig({ ...base, STORAGE_DRIVER: 's3' })).toThrow(
      'S3_BUCKET is required when STORAGE_DRIVER=s3',
    );
  });
});
