import { LogOut } from 'lucide-react';
import { Link, NavLink, Outlet, ScrollRestoration, useNavigate } from 'react-router';
import { toast } from 'sonner';
import { useLogout, useSession } from '@/features/auth/api';
import { cn } from '@/shared/lib/cn';
import { buttonClass } from '@/shared/ui/button-class';
import { Logo } from '@/shared/ui/logo';

function navClass({ isActive }: { isActive: boolean }) {
  return cn(
    'rounded-lg px-3 py-1.5 text-sm transition-colors',
    isActive ? 'bg-white/[0.06] text-ink' : 'text-muted hover:text-ink',
  );
}

function Account() {
  const { data: user, isPending } = useSession();
  const logout = useLogout();
  const navigate = useNavigate();

  if (isPending) return null;

  if (!user) {
    return (
      <div className="flex items-center gap-2">
        <Link to="/login" className={buttonClass({ variant: 'ghost', size: 'sm' })}>
          Sign in
        </Link>
        <Link to="/register" className={buttonClass({ size: 'sm' })}>
          Create account
        </Link>
      </div>
    );
  }

  const initials = `${user.firstName[0] ?? ''}${user.lastName[0] ?? ''}`.toUpperCase();

  return (
    <div className="flex items-center gap-1">
      <NavLink
        to="/profile"
        className="flex items-center gap-2 rounded-lg px-2 py-1 text-sm text-muted transition-colors hover:text-ink"
      >
        <span className="grid size-7 place-items-center rounded-full bg-brand/15 text-xs font-semibold text-brand">
          {initials}
        </span>
        <span className="hidden sm:inline">{user.firstName}</span>
      </NavLink>
      <button
        type="button"
        aria-label="Sign out"
        title="Sign out"
        className={buttonClass({ variant: 'ghost', size: 'icon' })}
        onClick={() =>
          logout.mutate(undefined, {
            onSuccess: () => {
              toast.success('Signed out');
              navigate('/');
            },
          })
        }
      >
        <LogOut />
      </button>
    </div>
  );
}

export function AppLayout() {
  const { data: user } = useSession();

  return (
    <>
      <header className="sticky top-0 z-40 h-16 border-b border-line bg-canvas/80 backdrop-blur">
        <div className="mx-auto flex h-full max-w-[1600px] items-center gap-3 px-4 sm:gap-6">
          <Link to="/" aria-label="Prosthesis Studio home">
            <Logo compact />
          </Link>
          <nav aria-label="Main" className="flex items-center gap-1">
            <NavLink to="/studio" className={navClass}>
              Studio
            </NavLink>
            {user && (
              <NavLink to="/designs" end className={navClass}>
                My designs
              </NavLink>
            )}
          </nav>
          <div className="ml-auto">
            <Account />
          </div>
        </div>
      </header>
      <Outlet />
      <ScrollRestoration />
    </>
  );
}
