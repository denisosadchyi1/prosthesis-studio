import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { CaptureApi } from '../scene/capture';
import { useConfigurator } from '../store';
import { SaveDesign } from './save-design';
import { TEST_USER, jsonResponse, mockFetch, renderWithProviders } from '@/test/render';

const store = () => useConfigurator.getState();

function renderSave(session: typeof TEST_USER | null) {
  const captureRef = createRef<CaptureApi | null>();
  return renderWithProviders(<SaveDesign captureRef={captureRef} />, {
    route: '/studio/myoelectric-hand',
    path: '/studio/:modelId',
    session,
    routes: [{ path: '/designs/:designId', element: <p>Design page</p> }],
  });
}

beforeEach(() => store().startNew('myoelectric-hand'));
afterEach(() => vi.unstubAllGlobals());

describe('SaveDesign', () => {
  it('asks guests to sign in and brings them back to the studio', async () => {
    const user = userEvent.setup();
    renderSave(null);

    await user.click(screen.getByRole('button', { name: 'Save design' }));

    expect(screen.getByRole('dialog', { name: 'Sign in to save' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Sign in' })).toHaveAttribute(
      'href',
      '/login?next=%2Fstudio%2Fmyoelectric-hand',
    );
  });

  it('creates the design and opens it for further editing', async () => {
    const user = userEvent.setup();
    const fetchMock = mockFetch(
      jsonResponse(
        {
          id: 'd42',
          name: 'Weekend hand',
          modelId: 'myoelectric-hand',
          parts: store().parts,
          thumbnailUrl: null,
          createdAt: '2026-01-01T00:00:00.000Z',
          updatedAt: '2026-01-01T00:00:00.000Z',
        },
        201,
      ),
    );
    renderSave(TEST_USER);

    await user.click(screen.getByRole('button', { name: 'Save design' }));
    const name = screen.getByLabelText('Design name');
    await user.clear(name);
    await user.type(name, 'Weekend hand{Enter}');

    expect(await screen.findByText('Design page')).toBeInTheDocument();
    const [url, init] = fetchMock.mock.calls[0] ?? [];
    expect(url).toBe('/api/designs');
    expect(JSON.parse(String(init?.body))).toMatchObject({
      name: 'Weekend hand',
      modelId: 'myoelectric-hand',
    });
    expect(store().design).toEqual({ id: 'd42', name: 'Weekend hand' });
  });

  it('validates the name before calling the API', async () => {
    const user = userEvent.setup();
    const fetchMock = mockFetch();
    renderSave(TEST_USER);

    await user.click(screen.getByRole('button', { name: 'Save design' }));
    await user.clear(screen.getByLabelText('Design name'));
    await user.click(screen.getByRole('button', { name: 'Save design', hidden: false }));

    await waitFor(() => expect(screen.getByText('Give the design a name')).toBeInTheDocument());
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
