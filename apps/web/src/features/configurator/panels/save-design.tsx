import { zodResolver } from '@hookform/resolvers/zod';
import { designNameSchema } from '@prosthesis/shared';
import { Check, Save } from 'lucide-react';
import { useState, type RefObject } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useLocation, useNavigate } from 'react-router';
import { toast } from 'sonner';
import { z } from 'zod';
import { MODELS } from '../catalog/models';
import type { CaptureApi } from '../scene/capture';
import { selectHasChanges, useConfigurator } from '../store';
import { useSession } from '@/features/auth/api';
import { useSaveDesign } from '@/features/designs/api';
import { errorMessage } from '@/shared/api/http';
import { Button } from '@/shared/ui/button';
import { buttonClass } from '@/shared/ui/button-class';
import { Dialog } from '@/shared/ui/dialog';
import { Field } from '@/shared/ui/field';

const formSchema = z.object({ name: designNameSchema });
type FormValues = z.infer<typeof formSchema>;
type Mode = 'update' | 'create';

function SignInPrompt() {
  const location = useLocation();
  const next = encodeURIComponent(location.pathname);
  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm text-muted">
        Your design stays in this tab while you sign in, so nothing is lost.
      </p>
      <div className="flex gap-2">
        <Link to={`/login?next=${next}`} className={buttonClass({ className: 'flex-1' })}>
          Sign in
        </Link>
        <Link
          to={`/register?next=${next}`}
          className={buttonClass({ variant: 'secondary', className: 'flex-1' })}
        >
          Create account
        </Link>
      </div>
    </div>
  );
}

function SaveForm({
  captureRef,
  onDone,
}: {
  captureRef: RefObject<CaptureApi | null>;
  onDone: () => void;
}) {
  const design = useConfigurator((state) => state.design);
  const modelId = useConfigurator((state) => state.modelId);
  const save = useSaveDesign();
  const navigate = useNavigate();
  const [pendingMode, setPendingMode] = useState<Mode | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: design?.name ?? `My ${MODELS[modelId].name.toLowerCase()}` },
  });

  const persist = (mode: Mode) =>
    handleSubmit(async ({ name }) => {
      setPendingMode(mode);
      const { parts } = useConfigurator.getState();
      const thumbnail = await captureRef.current?.thumbnail().catch(() => undefined);

      try {
        const saved =
          mode === 'update' && design
            ? await save.mutateAsync({ id: design.id, data: { name, parts }, thumbnail })
            : await save.mutateAsync({ data: { name, modelId, parts }, thumbnail });

        useConfigurator.getState().markSaved({ id: saved.id, name: saved.name, parts });
        toast.success(mode === 'update' ? 'Changes saved' : `“${saved.name}” saved to My designs`);
        onDone();
        if (mode === 'create') navigate(`/designs/${saved.id}`, { replace: true });
      } catch (error) {
        toast.error(errorMessage(error, 'Could not save the design'));
      } finally {
        setPendingMode(null);
      }
    });

  const primaryMode: Mode = design ? 'update' : 'create';

  return (
    <form
      onSubmit={(event) => persist(primaryMode)(event)}
      className="flex flex-col gap-5"
      noValidate
    >
      <Field label="Design name" autoFocus error={errors.name?.message} {...register('name')} />
      <div className="flex justify-end gap-2">
        {design && (
          <Button
            variant="secondary"
            loading={pendingMode === 'create'}
            disabled={pendingMode !== null}
            onClick={(event) => persist('create')(event)}
          >
            Save as copy
          </Button>
        )}
        <Button type="submit" loading={pendingMode === primaryMode} disabled={pendingMode !== null}>
          {design ? 'Save changes' : 'Save design'}
        </Button>
      </div>
    </form>
  );
}

export function SaveDesign({ captureRef }: { captureRef: RefObject<CaptureApi | null> }) {
  const [open, setOpen] = useState(false);
  const { data: user } = useSession();
  const design = useConfigurator((state) => state.design);
  const hasChanges = useConfigurator(selectHasChanges);

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between text-xs">
        <span className="truncate text-muted">{design ? design.name : 'New design'}</span>
        {design && !hasChanges ? (
          <span className="flex items-center gap-1 text-brand">
            <Check className="size-3.5" /> Saved
          </span>
        ) : (
          <span className="text-faint">{design ? 'Unsaved changes' : 'Not saved yet'}</span>
        )}
      </div>
      <Button size="lg" onClick={() => setOpen(true)} disabled={Boolean(design) && !hasChanges}>
        <Save />
        {design ? 'Save changes' : 'Save design'}
      </Button>

      <Dialog
        open={open}
        onOpenChange={setOpen}
        title={user ? (design ? 'Save design' : 'Name your design') : 'Sign in to save'}
        description={user ? 'A snapshot of the current view becomes its thumbnail.' : undefined}
      >
        {user ? (
          <SaveForm captureRef={captureRef} onDone={() => setOpen(false)} />
        ) : (
          <SignInPrompt />
        )}
      </Dialog>
    </div>
  );
}
