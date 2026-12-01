import request from 'supertest';
import {
  PNG_BYTES,
  completeParts,
  createTestApp,
  sessionCookie,
  signUp,
  type TestContext,
} from './setup/test-app';

describe('Account (e2e)', () => {
  let ctx: TestContext;

  beforeAll(async () => {
    ctx = await createTestApp();
  });

  afterAll(async () => {
    await ctx.close();
  });

  it('updates the profile', async () => {
    const agent = ctx.agent();
    await signUp(agent);

    const response = await agent
      .patch('/api/me')
      .send({ firstName: ' Grace ', lastName: 'Hopper' })
      .expect(200);
    expect(response.body).toMatchObject({ firstName: 'Grace', lastName: 'Hopper' });

    await agent.patch('/api/me').send({ firstName: '' }).expect(400);
  });

  it('changes the password, revoking other sessions but keeping the current one', async () => {
    const browserA = ctx.agent();
    const { email, password } = await signUp(browserA);

    const browserB = ctx.agent();
    await browserB.post('/api/auth/login').send({ email, password }).expect(200);

    const changed = await browserA
      .put('/api/me/password')
      .send({ currentPassword: password, newPassword: 'a brand new passphrase' })
      .expect(204);
    expect(sessionCookie(changed)).toBeDefined();

    await browserA.get('/api/me').expect(200);
    await browserB.get('/api/me').expect(401);

    await ctx.agent().post('/api/auth/login').send({ email, password }).expect(401);
    await ctx
      .agent()
      .post('/api/auth/login')
      .send({ email, password: 'a brand new passphrase' })
      .expect(200);
  });

  it('rejects a wrong current password', async () => {
    const agent = ctx.agent();
    await signUp(agent);

    const response = await agent
      .put('/api/me/password')
      .send({ currentPassword: 'not my password', newPassword: 'whatever new password' })
      .expect(400);
    expect(response.body.message).toBe('Current password is incorrect');
    expect(response.body.issues).toEqual([
      { path: 'currentPassword', message: 'Current password is incorrect' },
    ]);
  });

  it('deletes the account with its designs and thumbnails', async () => {
    const agent = ctx.agent();
    const { email, password } = await signUp(agent);
    const neighbour = ctx.agent();
    await signUp(neighbour);

    const designIds: string[] = [];
    for (const name of ['One', 'Two']) {
      const created = await agent
        .post('/api/designs')
        .send({ name, modelId: 'myoelectric-hand', parts: completeParts('myoelectric-hand') })
        .expect(201);
      designIds.push(created.body.id as string);
      await agent
        .put(`/api/designs/${created.body.id}/thumbnail`)
        .attach('file', PNG_BYTES, { filename: 't.png', contentType: 'image/png' })
        .expect(204);
    }
    const neighbourDesign = await neighbour
      .post('/api/designs')
      .send({
        name: 'Keep me',
        modelId: 'myoelectric-hand',
        parts: completeParts('myoelectric-hand'),
      })
      .expect(201);
    await neighbour
      .put(`/api/designs/${neighbourDesign.body.id}/thumbnail`)
      .attach('file', PNG_BYTES, { filename: 't.png', contentType: 'image/png' })
      .expect(204);

    const response = await agent.delete('/api/me').expect(204);
    expect(sessionCookie(response)).toMatch(/pc_session=;/);

    await agent.get('/api/me').expect(401);
    await request(ctx.app.getHttpServer())
      .post('/api/auth/login')
      .send({ email, password })
      .expect(401);

    const remaining = await ctx.connection.collection('designs').countDocuments({});
    expect(remaining).toBe(1);
    expect(ctx.storage.keys().some((key) => designIds.some((id) => key.endsWith(id)))).toBe(false);
    expect(ctx.storage.keys().some((key) => key.endsWith(neighbourDesign.body.id as string))).toBe(
      true,
    );
  });
});
