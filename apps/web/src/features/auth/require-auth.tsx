import type { ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router';
import { PageSpinner } from '@/shared/ui/spinner';
import { useSession } from './api';

export function RequireAuth({ children }: { children: ReactNode }) {
  const { data: user, isPending } = useSession();
  const location = useLocation();

  if (isPending) return <PageSpinner />;
  if (!user) {
    const next = encodeURIComponent(location.pathname + location.search);
    return <Navigate to={`/login?next=${next}`} replace />;
  }

  return children;
}
