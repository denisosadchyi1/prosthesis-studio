import { isRouteErrorResponse, Link, useRouteError } from 'react-router';
import { buttonClass } from '@/shared/ui/button-class';

function Message({ title, body }: { title: string; body: string }) {
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-md flex-col items-center justify-center gap-4 px-6 text-center">
      <h1 className="text-2xl font-semibold">{title}</h1>
      <p className="text-sm text-muted">{body}</p>
      <Link to="/" className={buttonClass({ variant: 'secondary' })}>
        Go home
      </Link>
    </main>
  );
}

export function NotFoundPage() {
  return <Message title="Page not found" body="The page you are looking for does not exist." />;
}

export function RouteErrorPage() {
  const error = useRouteError();
  if (isRouteErrorResponse(error) && error.status === 404) return <NotFoundPage />;
  return (
    <Message
      title="Something went wrong"
      body="An unexpected error occurred. Try reloading the page."
    />
  );
}
