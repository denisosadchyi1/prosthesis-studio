import { THUMBNAIL_MAX_BYTES } from '@prosthesis/shared';
import {
  PNG_BYTES,
  WEBP_BYTES,
  completeParts,
  createTestApp,
  signUp,
  type TestAgent,
  type TestContext,
} from './setup/test-app';

describe('Designs (e2e)', () => {
  let ctx: TestContext;
  let owner: TestAgent;
  let stranger: TestAgent;

  const createDesign = async (agent: TestAgent, name = 'Daily leg') => {
    const response = await agent
      .post('/api/designs')
      .send({ name, modelId: 'transfemoral-leg', parts: completeParts('transfemoral-leg') })
      .expect(201);
    return response.body as { id: string; name: string; thumbnailUrl: string | null };
  };

  beforeAll(async () => {
    ctx = await createTestApp();
    owner = ctx.agent();
    stranger = ctx.agent();
    await signUp(owner);
    await signUp(stranger);
  });

  afterAll(async () => {
    await ctx.close();
  });

  it('creates, reads, lists, updates and deletes a design', async () => {
    const created = await createDesign(owner, '  Trail runner ');
    expect(created).toMatchObject({ name: 'Trail runner', thumbnailUrl: null });

    const fetched = await owner.get(`/api/designs/${created.id}`).expect(200);
    expect(fetched.body.parts.socket).toEqual({ material: 'matte-polymer', color: '#336699' });
    expect(fetched.body).not.toHaveProperty('ownerId');

    const list = await owner.get('/api/designs?pageSize=10').expect(200);
    expect(list.body).toMatchObject({ page: 1, pageSize: 10 });
    expect(list.body.items.map((item: { id: string }) => item.id)).toContain(created.id);
    expect(list.body.items[0]).not.toHaveProperty('parts');

    const parts = completeParts('transfemoral-leg', '#AA0000');
    const updated = await owner
      .patch(`/api/designs/${created.id}`)
      .send({ name: 'Trail runner v2', parts })
      .expect(200);
    expect(updated.body.name).toBe('Trail runner v2');
    expect(updated.body.parts.pylon.color).toBe('#aa0000');

    await owner.delete(`/api/designs/${created.id}`).expect(204);
    await owner.get(`/api/designs/${created.id}`).expect(404);
  });

  it('lists newest first and filters by model', async () => {
    const agent = ctx.agent();
    await signUp(agent);
    await createDesign(agent, 'First');
    await createDesign(agent, 'Second');
    await agent
      .post('/api/designs')
      .send({ name: 'Hand', modelId: 'myoelectric-hand', parts: completeParts('myoelectric-hand') })
      .expect(201);

    const all = await agent.get('/api/designs').expect(200);
    expect(all.body.total).toBe(3);
    expect(all.body.items.map((item: { name: string }) => item.name)).toEqual([
      'Hand',
      'Second',
      'First',
    ]);

    const hands = await agent.get('/api/designs?modelId=myoelectric-hand').expect(200);
    expect(hands.body.items).toHaveLength(1);

    await agent.get('/api/designs?pageSize=1000').expect(400);
  });

  it('hides other users designs behind 404', async () => {
    const design = await createDesign(owner);
    await owner
      .put(`/api/designs/${design.id}/thumbnail`)
      .attach('file', PNG_BYTES, { filename: 'thumb.png', contentType: 'image/png' })
      .expect(204);

    await stranger.get(`/api/designs/${design.id}`).expect(404);
    await stranger.patch(`/api/designs/${design.id}`).send({ name: 'Mine now' }).expect(404);
    await stranger.delete(`/api/designs/${design.id}`).expect(404);
    await stranger.get(`/api/designs/${design.id}/thumbnail`).expect(404);
    await stranger
      .put(`/api/designs/${design.id}/thumbnail`)
      .attach('file', PNG_BYTES, { filename: 'thumb.png', contentType: 'image/png' })
      .expect(404);

    const strangerList = await stranger.get('/api/designs').expect(200);
    expect(strangerList.body.items.map((item: { id: string }) => item.id)).not.toContain(design.id);

    const stillThere = await owner.get(`/api/designs/${design.id}`).expect(200);
    expect(stillThere.body.name).toBe('Daily leg');
  });

  it('treats malformed ids as not found', async () => {
    await owner.get('/api/designs/not-an-object-id').expect(404);
  });

  it('rejects parts that do not belong to the stored model', async () => {
    const design = await createDesign(owner);

    const response = await owner
      .patch(`/api/designs/${design.id}`)
      .send({ parts: completeParts('myoelectric-hand') })
      .expect(400);

    expect(response.body.message).toBe('Validation failed');
    expect(response.body.issues[0]).toEqual({
      path: 'parts',
      message: expect.stringContaining('Unknown part'),
    });

    await owner
      .post('/api/designs')
      .send({ name: 'Bad', modelId: 'transfemoral-leg', parts: completeParts('myoelectric-hand') })
      .expect(400);
  });

  it('stores, serves and replaces thumbnails', async () => {
    const design = await createDesign(owner);

    await owner
      .put(`/api/designs/${design.id}/thumbnail`)
      .attach('file', PNG_BYTES, { filename: 'thumb.png', contentType: 'image/png' })
      .expect(204);

    const withThumb = await owner.get(`/api/designs/${design.id}`).expect(200);
    expect(withThumb.body.thumbnailUrl).toMatch(
      new RegExp(`^/api/designs/${design.id}/thumbnail\\?v=\\d+$`),
    );

    const image = await owner.get(withThumb.body.thumbnailUrl).buffer(true).expect(200);
    expect(image.headers['content-type']).toBe('image/png');
    expect(image.headers['cache-control']).toBe('private, max-age=31536000, immutable');
    expect(Buffer.compare(image.body as Buffer, PNG_BYTES)).toBe(0);

    // The declared type is ignored: the bytes decide what is stored and served.
    await owner
      .put(`/api/designs/${design.id}/thumbnail`)
      .attach('file', WEBP_BYTES, { filename: 'thumb.png', contentType: 'image/png' })
      .expect(204);
    const replaced = await owner.get(`/api/designs/${design.id}/thumbnail`).expect(200);
    expect(replaced.headers['content-type']).toBe('image/webp');
  });

  it('rejects missing, non-image and oversized thumbnails', async () => {
    const design = await createDesign(owner);
    const url = `/api/designs/${design.id}/thumbnail`;

    await owner.put(url).expect(400);
    const notImage = await owner
      .put(url)
      .attach('file', Buffer.from('<svg onload="alert(1)"/>'), {
        filename: 'x.png',
        contentType: 'image/png',
      })
      .expect(400);
    expect(notImage.body.message).toBe('Upload a WebP, PNG or JPEG image');

    await owner
      .put(url)
      .attach('file', Buffer.concat([PNG_BYTES, Buffer.alloc(THUMBNAIL_MAX_BYTES)]), {
        filename: 'big.png',
        contentType: 'image/png',
      })
      .expect(413);

    await owner.get(url).expect(404);
  });

  it('deletes the thumbnail together with the design', async () => {
    const design = await createDesign(owner);
    await owner
      .put(`/api/designs/${design.id}/thumbnail`)
      .attach('file', PNG_BYTES, { filename: 'thumb.png', contentType: 'image/png' })
      .expect(204);
    expect(ctx.storage.keys().some((key) => key.endsWith(design.id))).toBe(true);

    await owner.delete(`/api/designs/${design.id}`).expect(204);
    expect(ctx.storage.keys().some((key) => key.endsWith(design.id))).toBe(false);
  });

  it('still deletes the design when the storage clean-up fails', async () => {
    const design = await createDesign(owner);
    await owner
      .put(`/api/designs/${design.id}/thumbnail`)
      .attach('file', PNG_BYTES, { filename: 'thumb.png', contentType: 'image/png' })
      .expect(204);
    const failure = jest.spyOn(ctx.storage, 'delete').mockRejectedValueOnce(new Error('S3 down'));

    await owner.delete(`/api/designs/${design.id}`).expect(204);
    await owner.get(`/api/designs/${design.id}`).expect(404);
    expect(failure).toHaveBeenCalledTimes(1);
  });

  it('requires a session', async () => {
    await ctx.agent().get('/api/designs').expect(401);
    await ctx.agent().post('/api/designs').send({}).expect(401);
  });
});
