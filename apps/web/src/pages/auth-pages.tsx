import { zodResolver } from '@hookform/resolvers/zod';
import {
  loginSchema,
  registerSchema,
  type LoginInput,
  type RegisterInput,
} from '@prosthesis/shared';
import type { ReactNode } from 'react';
import { useForm, type FieldValues, type Path, type UseFormSetError } from 'react-hook-form';
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router';
import { toast } from 'sonner';
import { useLogin, useRegister, useSession } from '@/features/auth/api';
import { safeNextPath } from '@/features/auth/next-path';
import { ApiError, errorMessage } from '@/shared/api/http';
import { Button } from '@/shared/ui/button';
import { Field } from '@/shared/ui/field';
import { Logo } from '@/shared/ui/logo';

function AuthShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: ReactNode;
  children: ReactNode;
}) {
  return (
    <main className="grid min-h-[calc(100dvh-4rem)] place-items-center px-4 py-12">
      <div className="w-full max-w-sm">
        <Logo className="mb-8 text-lg" />
        <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
        <p className="mt-2 text-sm text-muted">{subtitle}</p>
        <div className="mt-8">{children}</div>
      </div>
    </main>
  );
}

/** Maps server-side validation issues onto the matching form fields. */
function applyServerErrors<T extends FieldValues>(error: unknown, setError: UseFormSetError<T>) {
  if (!(error instanceof ApiError) || error.issues.length === 0) return false;
  for (const issue of error.issues) setError(issue.path as Path<T>, { message: issue.message });
  return true;
}

function useAuthRedirect() {
  const [params] = useSearchParams();
  const next = params.get('next');
  return { next, target: safeNextPath(next) };
}

export function LoginPage() {
  const { data: user } = useSession();
  const login = useLogin();
  const navigate = useNavigate();
  const { next, target } = useAuthRedirect();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<LoginInput>({ resolver: zodResolver(loginSchema) });

  if (user) return <Navigate to={target} replace />;

  const submit = handleSubmit(async (values) => {
    try {
      const signedIn = await login.mutateAsync(values);
      toast.success(`Welcome back, ${signedIn.firstName}`);
      navigate(target, { replace: true });
    } catch (error) {
      if (!applyServerErrors(error, setError)) toast.error(errorMessage(error));
    }
  });

  return (
    <AuthShell
      title="Sign in"
      subtitle={
        <>
          New here?{' '}
          <Link
            to={`/register${next ? `?next=${encodeURIComponent(next)}` : ''}`}
            className="text-brand underline underline-offset-4 hover:text-brand-strong"
          >
            Create an account
          </Link>
        </>
      }
    >
      <form onSubmit={submit} className="flex flex-col gap-4" noValidate>
        <Field
          label="Email"
          type="email"
          autoComplete="email"
          error={errors.email?.message}
          {...register('email')}
        />
        <Field
          label="Password"
          type="password"
          autoComplete="current-password"
          error={errors.password?.message}
          {...register('password')}
        />
        <Button type="submit" size="lg" className="mt-2" loading={login.isPending}>
          Sign in
        </Button>
      </form>
    </AuthShell>
  );
}

export function RegisterPage() {
  const { data: user } = useSession();
  const signUp = useRegister();
  const navigate = useNavigate();
  const { next, target } = useAuthRedirect();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<RegisterInput>({ resolver: zodResolver(registerSchema) });

  if (user) return <Navigate to={target} replace />;

  const submit = handleSubmit(async (values) => {
    try {
      await signUp.mutateAsync(values);
      toast.success('Account created');
      navigate(target, { replace: true });
    } catch (error) {
      if (error instanceof ApiError && error.status === 409) {
        setError('email', { message: error.message });
      } else if (!applyServerErrors(error, setError)) {
        toast.error(errorMessage(error));
      }
    }
  });

  return (
    <AuthShell
      title="Create your account"
      subtitle={
        <>
          Already registered?{' '}
          <Link
            to={`/login${next ? `?next=${encodeURIComponent(next)}` : ''}`}
            className="text-brand underline underline-offset-4 hover:text-brand-strong"
          >
            Sign in
          </Link>
        </>
      }
    >
      <form onSubmit={submit} className="flex flex-col gap-4" noValidate>
        <div className="grid grid-cols-2 gap-3">
          <Field
            label="First name"
            autoComplete="given-name"
            error={errors.firstName?.message}
            {...register('firstName')}
          />
          <Field
            label="Last name"
            autoComplete="family-name"
            error={errors.lastName?.message}
            {...register('lastName')}
          />
        </div>
        <Field
          label="Email"
          type="email"
          autoComplete="email"
          error={errors.email?.message}
          {...register('email')}
        />
        <Field
          label="Password"
          type="password"
          autoComplete="new-password"
          hint="At least 8 characters."
          error={errors.password?.message}
          {...register('password')}
        />
        <Button type="submit" size="lg" className="mt-2" loading={signUp.isPending}>
          Create account
        </Button>
      </form>
    </AuthShell>
  );
}
