import type { ComponentType } from 'react';
import { createBrowserRouter, Navigate } from 'react-router';
import { RequireAuth } from '@/features/auth/require-auth';
import { LandingPage } from '@/pages/landing-page';
import { NotFoundPage, RouteErrorPage } from '@/pages/not-found-page';
import { AppLayout } from './layout';

/** Every route except the landing page is split out; the studio pulls in three.js. */
const loadStudio = () => import('@/pages/studio-page');

function page(load: () => Promise<ComponentType>, { auth = false } = {}) {
  return async () => {
    const Page = await load();
    return {
      Component: auth
        ? () => (
            <RequireAuth>
              <Page />
            </RequireAuth>
          )
        : Page,
    };
  };
}

export const router = createBrowserRouter([
  {
    element: <AppLayout />,
    errorElement: <RouteErrorPage />,
    children: [
      { index: true, element: <LandingPage /> },
      { path: 'login', lazy: page(async () => (await import('@/pages/auth-pages')).LoginPage) },
      {
        path: 'register',
        lazy: page(async () => (await import('@/pages/auth-pages')).RegisterPage),
      },
      { path: 'studio', lazy: page(async () => (await loadStudio()).StudioIndexPage) },
      { path: 'studio/:modelId', lazy: page(async () => (await loadStudio()).NewDesignPage) },
      {
        path: 'designs',
        lazy: page(async () => (await import('@/pages/designs-page')).DesignsPage, { auth: true }),
      },
      {
        path: 'designs/:designId',
        lazy: page(async () => (await loadStudio()).EditDesignPage, { auth: true }),
      },
      {
        path: 'profile',
        lazy: page(async () => (await import('@/pages/profile-page')).ProfilePage, { auth: true }),
      },
      { path: 'home', element: <Navigate to="/" replace /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);
