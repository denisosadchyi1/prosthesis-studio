import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { LoginPage, RegisterPage } from './auth-pages';
import { TEST_USER, jsonResponse, mockFetch, renderWithProviders } from '@/test/render';

afterEach(() => vi.unstubAllGlobals());

const designsRoute = { path: '/designs', element: <p>My designs page</p> };

describe('LoginPage', () => {
  it('validates with the shared schema before calling the API', async () => {
    const user = userEvent.setup();
    const fetchMock = mockFetch();
    renderWithProviders(<LoginPage />, { route: '/login', path: '/login' });

    await user.click(screen.getByRole('button', { name: 'Sign in' }));

    expect(await screen.findByText('Enter a valid email address')).toBeInTheDocument();
    expect(screen.getByText('Password is required')).toBeInTheDocument();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('signs in with a normalised email and follows the safe next path', async () => {
    const user = userEvent.setup();
    const fetchMock = mockFetch(jsonResponse(TEST_USER));
    renderWithProviders(<LoginPage />, {
      route: '/login?next=%2Fdesigns',
      path: '/login',
      routes: [designsRoute],
    });

    await user.type(screen.getByLabelText('Email'), '  Ada@Example.TEST ');
    await user.type(screen.getByLabelText('Password'), 'correct horse');
    await user.click(screen.getByRole('button', { name: 'Sign in' }));

    expect(await screen.findByText('My designs page')).toBeInTheDocument();
    expect(JSON.parse(String(fetchMock.mock.calls[0]?.[1]?.body))).toEqual({
      email: 'ada@example.test',
      password: 'correct horse',
    });
  });

  it('ignores off-site redirect targets', async () => {
    const user = userEvent.setup();
    mockFetch(jsonResponse(TEST_USER));
    renderWithProviders(<LoginPage />, {
      route: '/login?next=%2F%2Fevil.example',
      path: '/login',
      routes: [designsRoute],
    });

    await user.type(screen.getByLabelText('Email'), 'ada@example.test');
    await user.type(screen.getByLabelText('Password'), 'correct horse');
    await user.click(screen.getByRole('button', { name: 'Sign in' }));

    expect(await screen.findByText('My designs page')).toBeInTheDocument();
  });
});

describe('RegisterPage', () => {
  it('shows a taken email next to the email field', async () => {
    const user = userEvent.setup();
    mockFetch(
      jsonResponse({ statusCode: 409, message: 'An account with this email already exists' }, 409),
    );
    renderWithProviders(<RegisterPage />, { route: '/register', path: '/register' });

    await user.type(screen.getByLabelText('First name'), 'Ada');
    await user.type(screen.getByLabelText('Last name'), 'Lovelace');
    await user.type(screen.getByLabelText('Email'), 'ada@example.test');
    await user.type(screen.getByLabelText('Password'), 'correct horse');
    await user.click(screen.getByRole('button', { name: 'Create account' }));

    const email = screen.getByLabelText('Email');
    expect(
      await screen.findByText('An account with this email already exists'),
    ).toBeInTheDocument();
    expect(email).toHaveAttribute('aria-invalid', 'true');
  });
});
