import { zodResolver } from '@hookform/resolvers/zod';
import {
  changePasswordSchema,
  updateProfileSchema,
  type ChangePasswordInput,
  type UpdateProfileInput,
  type UserDto,
} from '@prosthesis/shared';
import { useState, type ReactNode } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router';
import { toast } from 'sonner';
import {
  useChangePassword,
  useDeleteAccount,
  useSession,
  useUpdateProfile,
} from '@/features/auth/api';
import { ApiError, errorMessage } from '@/shared/api/http';
import { Button } from '@/shared/ui/button';
import { Dialog } from '@/shared/ui/dialog';
import { Field } from '@/shared/ui/field';
import { PageSpinner } from '@/shared/ui/spinner';

function Section({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <section className="grid gap-6 border-t border-line py-10 md:grid-cols-[1fr_2fr]">
      <div>
        <h2 className="font-medium">{title}</h2>
        <p className="mt-1 text-sm text-muted">{description}</p>
      </div>
      <div>{children}</div>
    </section>
  );
}

function ProfileForm({ user }: { user: UserDto }) {
  const update = useUpdateProfile();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = useForm<UpdateProfileInput>({
    resolver: zodResolver(updateProfileSchema),
    defaultValues: { firstName: user.firstName, lastName: user.lastName },
  });

  const submit = handleSubmit(async (values) => {
    try {
      const updated = await update.mutateAsync(values);
      reset({ firstName: updated.firstName, lastName: updated.lastName });
      toast.success('Profile updated');
    } catch (error) {
      toast.error(errorMessage(error));
    }
  });

  return (
    <form onSubmit={submit} className="flex max-w-lg flex-col gap-4" noValidate>
      <div className="grid grid-cols-2 gap-3">
        <Field label="First name" error={errors.firstName?.message} {...register('firstName')} />
        <Field label="Last name" error={errors.lastName?.message} {...register('lastName')} />
      </div>
      <Field label="Email" value={user.email} disabled readOnly hint="Email cannot be changed." />
      <div>
        <Button type="submit" loading={update.isPending} disabled={!isDirty}>
          Save profile
        </Button>
      </div>
    </form>
  );
}

function PasswordForm() {
  const changePassword = useChangePassword();
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm<ChangePasswordInput>({ resolver: zodResolver(changePasswordSchema) });

  const submit = handleSubmit(async (values) => {
    try {
      await changePassword.mutateAsync(values);
      reset({ currentPassword: '', newPassword: '' });
      toast.success('Password changed. Other sessions were signed out.');
    } catch (error) {
      if (
        error instanceof ApiError &&
        (error.status === 400 || error.status === 401) &&
        !error.issues.length
      ) {
        setError('currentPassword', { message: error.message });
      } else {
        toast.error(errorMessage(error));
      }
    }
  });

  return (
    <form onSubmit={submit} className="flex max-w-lg flex-col gap-4" noValidate>
      <Field
        label="Current password"
        type="password"
        autoComplete="current-password"
        error={errors.currentPassword?.message}
        {...register('currentPassword')}
      />
      <Field
        label="New password"
        type="password"
        autoComplete="new-password"
        hint="At least 8 characters."
        error={errors.newPassword?.message}
        {...register('newPassword')}
      />
      <div>
        <Button type="submit" loading={changePassword.isPending}>
          Change password
        </Button>
      </div>
    </form>
  );
}

function DangerZone() {
  const [open, setOpen] = useState(false);
  const deleteAccount = useDeleteAccount();
  const navigate = useNavigate();

  const confirm = async () => {
    try {
      await deleteAccount.mutateAsync();
      toast.success('Your account and designs were deleted');
      navigate('/', { replace: true });
    } catch (error) {
      toast.error(errorMessage(error));
    }
  };

  return (
    <>
      <Button variant="danger" onClick={() => setOpen(true)}>
        Delete account
      </Button>
      <Dialog
        open={open}
        onOpenChange={setOpen}
        title="Delete your account?"
        description="All saved designs and thumbnails are removed permanently. This cannot be undone."
      >
        <div className="flex justify-end gap-2">
          <Button variant="ghost" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button variant="danger" loading={deleteAccount.isPending} onClick={confirm}>
            Delete everything
          </Button>
        </div>
      </Dialog>
    </>
  );
}

export function ProfilePage() {
  const { data: user } = useSession();
  if (!user) return <PageSpinner />;

  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6">
      <h1 className="text-2xl font-semibold tracking-tight">Profile</h1>
      <p className="mt-1 mb-8 text-sm text-muted">
        Signed in as {user.email} since{' '}
        {new Date(user.createdAt).toLocaleDateString('en', { month: 'long', year: 'numeric' })}.
      </p>
      <Section title="Personal information" description="Shown in the app header.">
        <ProfileForm user={user} />
      </Section>
      <Section title="Password" description="Changing it signs you out everywhere else.">
        <PasswordForm />
      </Section>
      <Section title="Delete account" description="Removes your profile and every saved design.">
        <DangerZone />
      </Section>
    </main>
  );
}
