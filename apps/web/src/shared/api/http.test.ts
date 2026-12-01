import { afterEach, describe, expect, it, vi } from 'vitest';
import { jsonResponse, mockFetch } from '@/test/render';
import { ApiError, errorMessage, http } from './http';

afterEach(() => vi.unstubAllGlobals());

describe('http', () => {
  it('sends JSON to the API prefix with same-origin cookies', async () => {
    const fetchMock = mockFetch(jsonResponse({ id: 'd1' }, 201));

    await expect(http('/designs', { method: 'POST', json: { name: 'Leg' } })).resolves.toEqual({
      id: 'd1',
    });

    const [url, init] = fetchMock.mock.calls[0] ?? [];
    expect(url).toBe('/api/designs');
    expect(init).toMatchObject({
      method: 'POST',
      credentials: 'same-origin',
      body: '{"name":"Leg"}',
      headers: { 'Content-Type': 'application/json' },
    });
  });

  it('returns undefined for 204 responses', async () => {
    mockFetch(jsonResponse(null, 204));
    await expect(http('/auth/logout', { method: 'POST' })).resolves.toBeUndefined();
  });

  it('turns error bodies into ApiError with field issues', async () => {
    mockFetch(
      jsonResponse(
        {
          statusCode: 400,
          message: 'Validation failed',
          issues: [{ path: 'email', message: 'Enter a valid email address' }],
        },
        400,
      ),
    );

    const error = await http('/auth/login').catch((caught: unknown) => caught);

    expect(error).toBeInstanceOf(ApiError);
    expect(error).toMatchObject({
      status: 400,
      message: 'Validation failed',
      issues: [{ path: 'email', message: 'Enter a valid email address' }],
    });
  });

  it('falls back to a generic message when the body is not JSON', async () => {
    mockFetch(new Response('<html>Bad gateway</html>', { status: 502 }));
    await expect(http('/me')).rejects.toMatchObject({
      status: 502,
      message: 'Something went wrong',
    });
  });
});

describe('errorMessage', () => {
  it('explains network failures', () => {
    expect(errorMessage(new TypeError('Failed to fetch'))).toBe(
      'Cannot reach the server. Check your connection.',
    );
  });

  it('uses the API message when there is one', () => {
    expect(errorMessage(new ApiError(409, 'Taken'))).toBe('Taken');
  });
});
