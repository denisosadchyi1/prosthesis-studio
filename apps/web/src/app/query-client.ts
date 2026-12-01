import { MutationCache, QueryCache, QueryClient } from '@tanstack/react-query';
import { sessionKey } from '@/features/auth/api';
import { ApiError } from '@/shared/api/http';

/** Any 401 means the session cookie expired or was revoked: drop the cached user. */
function onError(error: unknown) {
  if (error instanceof ApiError && error.status === 401) {
    queryClient.setQueryData(sessionKey, null);
  }
}

export const queryClient = new QueryClient({
  queryCache: new QueryCache({ onError }),
  mutationCache: new MutationCache({ onError }),
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: (failureCount, error) =>
        !(error instanceof ApiError && error.status < 500) && failureCount < 2,
    },
  },
});
