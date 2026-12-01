import { createTestApp, sessionCookie, signUp, type TestContext } from './setup/test-app';

describe('Auth (e2e)', () => {
  let ctx: TestContext;

  beforeAll(async () => {
    ctx = await createTestApp();
  });

  afterAll(async () => {
    await ctx.close();
  });

  it('registers, sets an httpOnly session cookie and serves /me', async () => {
    const agent = ctx.agent();
    const user = await signUp(agent, { email: '  New.Person@Example.com ' });

    const cookie = sessionCookie(user.response);
    expect(cookie).toMatch(/HttpOnly/i);
    expect(cookie).toMatch(/SameSite=Lax/i);
    expect(cookie).toMatch(/Path=\//);
    expect(user.response.body).toEqual({
      id: expect.any(String),
      email: 'new.person@example.com',
      firstName: 'Test',
      lastName: user.lastName,
      createdAt: expect.any(String),
    });

    const me = await agent.get('/api/me').expect(200);
    expect(me.body.email).toBe('new.person@example.com');
    expect(me.body).not.toHaveProperty('passwordHash');
    expect(me.body).not.toHaveProperty('sessionVersion');
  });

  it('rejects a duplicate email with 409', async () => {
    const { email } = await signUp(ctx.agent());

    const response = await ctx
      .agent()
      .post('/api/auth/register')
      .send({
        firstName: 'Dup',
        lastName: 'User',
        email: email.toUpperCase(),
        password: 'another password',
      })
      .expect(409);

    expect(response.body).toEqual({
      statusCode: 409,
      message: 'An account with this email already exists',
    });
  });

  it('returns the shared validation error shape', async () => {
    const response = await ctx
      .agent()
      .post('/api/auth/register')
      .send({ firstName: '', lastName: 'X', email: 'not-an-email', password: 'short' })
      .expect(400);

    expect(response.body.statusCode).toBe(400);
    expect(response.body.message).toBe('Validation failed');
    expect(response.body.issues.map((issue: { path: string }) => issue.path).sort()).toEqual([
      'email',
      'firstName',
      'password',
    ]);
  });

  it('logs in with the right password and answers generically otherwise', async () => {
    const { email, password } = await signUp(ctx.agent());

    const ok = await ctx.agent().post('/api/auth/login').send({ email, password }).expect(200);
    expect(sessionCookie(ok)).toBeDefined();

    const wrongPassword = await ctx
      .agent()
      .post('/api/auth/login')
      .send({ email, password: 'wrong password' })
      .expect(401);
    const unknownEmail = await ctx
      .agent()
      .post('/api/auth/login')
      .send({ email: 'nobody@example.com', password })
      .expect(401);

    expect(wrongPassword.body).toEqual({ statusCode: 401, message: 'Invalid email or password' });
    expect(unknownEmail.body).toEqual(wrongPassword.body);
  });

  it('requires a session for protected routes', async () => {
    const response = await ctx.agent().get('/api/me').expect(401);
    expect(response.body).toEqual({ statusCode: 401, message: 'Sign in to continue' });

    await ctx.agent().get('/api/me').set('Cookie', 'pc_session=forged.token.value').expect(401);
  });

  it('logs out by clearing the cookie', async () => {
    const agent = ctx.agent();
    await signUp(agent);

    const response = await agent.post('/api/auth/logout').expect(204);
    expect(sessionCookie(response)).toMatch(/pc_session=;/);

    await agent.get('/api/me').expect(401);
  });

  it('reports health', async () => {
    await ctx.agent().get('/api/health').expect(200, { status: 'ok', mongo: 'connected' });
  });
});

describe('Auth rate limiting (e2e)', () => {
  let ctx: TestContext;

  beforeAll(async () => {
    ctx = await createTestApp({ AUTH_RATE_LIMIT_PER_MINUTE: '2' });
  });

  afterAll(async () => {
    await ctx.close();
  });

  it('throttles repeated login attempts but not other routes', async () => {
    const attempt = () =>
      ctx.agent().post('/api/auth/login').send({ email: 'a@example.com', password: 'whatever' });

    await attempt().expect(401);
    await attempt().expect(401);
    const blocked = await attempt().expect(429);
    expect(blocked.body.statusCode).toBe(429);

    await ctx.agent().get('/api/health').expect(200);
  });
});
