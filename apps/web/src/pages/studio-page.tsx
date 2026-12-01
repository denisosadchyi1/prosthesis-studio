import { useEffect } from 'react';
import { Link, Navigate, useParams } from 'react-router';
import { isModelId } from '@/features/configurator/catalog/models';
import { useConfigurator } from '@/features/configurator/store';
import { Studio } from '@/features/configurator/studio';
import { useDesign } from '@/features/designs/api';
import { ApiError } from '@/shared/api/http';
import { buttonClass } from '@/shared/ui/button-class';
import { PageSpinner } from '@/shared/ui/spinner';

/** `/studio` — resumes the model of the current unsaved draft. */
export function StudioIndexPage() {
  const modelId = useConfigurator((state) => (state.design ? null : state.modelId));
  return <Navigate to={`/studio/${modelId ?? 'transfemoral-leg'}`} replace />;
}

/** `/studio/:modelId` — a new design. A draft of the same model survives reloads and sign-in. */
export function NewDesignPage() {
  const { modelId } = useParams();

  useEffect(() => {
    if (!isModelId(modelId)) return;
    const state = useConfigurator.getState();
    if (state.modelId !== modelId || state.design) state.startNew(modelId);
  }, [modelId]);

  if (!isModelId(modelId)) return <Navigate to="/studio/transfemoral-leg" replace />;
  return <Studio />;
}

/** `/designs/:designId` — edit a saved design. Unsaved local edits to it are kept. */
export function EditDesignPage() {
  const { designId } = useParams();
  const { data, error } = useDesign(designId);
  const loadedId = useConfigurator((state) => state.design?.id);

  useEffect(() => {
    if (data && useConfigurator.getState().design?.id !== data.id) {
      useConfigurator.getState().loadDesign(data);
    }
  }, [data]);

  if (error) {
    const notFound = error instanceof ApiError && error.status === 404;
    return (
      <main className="mx-auto flex max-w-md flex-col items-center gap-4 px-6 py-24 text-center">
        <h1 className="text-xl font-semibold">
          {notFound ? 'Design not found' : 'Could not load the design'}
        </h1>
        <p className="text-sm text-muted">
          {notFound ? 'It may have been deleted.' : 'Check your connection and try again.'}
        </p>
        <Link to="/designs" className={buttonClass({ variant: 'secondary' })}>
          Back to my designs
        </Link>
      </main>
    );
  }

  if (!data || loadedId !== data.id) return <PageSpinner />;
  return <Studio />;
}
