import type { DesignSummaryDto } from '@prosthesis/shared';
import { Plus, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router';
import { toast } from 'sonner';
import { useDeleteDesign, useDesigns } from '@/features/designs/api';
import { DesignCard } from '@/features/designs/design-card';
import { errorMessage } from '@/shared/api/http';
import { Button } from '@/shared/ui/button';
import { buttonClass } from '@/shared/ui/button-class';
import { Dialog } from '@/shared/ui/dialog';
import { PageSpinner } from '@/shared/ui/spinner';

export function DesignsPage() {
  const designs = useDesigns();
  const remove = useDeleteDesign();
  const [toDelete, setToDelete] = useState<DesignSummaryDto | null>(null);

  const items = designs.data?.pages.flatMap((page) => page.items) ?? [];
  const total = designs.data?.pages[0]?.total ?? 0;

  const confirmDelete = async () => {
    if (!toDelete) return;
    try {
      await remove.mutateAsync(toDelete.id);
      toast.success(`“${toDelete.name}” deleted`);
      setToDelete(null);
    } catch (error) {
      toast.error(errorMessage(error, 'Could not delete the design'));
    }
  };

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">My designs</h1>
          <p className="mt-1 text-sm text-muted">
            {total === 1 ? '1 saved design' : `${total} saved designs`}
          </p>
        </div>
        <Link to="/studio" className={buttonClass()}>
          <Plus /> New design
        </Link>
      </header>

      {designs.isPending ? (
        <PageSpinner />
      ) : designs.isError ? (
        <div className="mt-10 rounded-2xl border border-line p-8 text-center">
          <p className="text-sm text-muted">{errorMessage(designs.error)}</p>
          <Button variant="secondary" className="mt-4" onClick={() => designs.refetch()}>
            Try again
          </Button>
        </div>
      ) : items.length === 0 ? (
        <div className="mt-10 flex flex-col items-center gap-4 rounded-3xl border border-dashed border-line px-6 py-16 text-center">
          <Sparkles className="size-8 text-brand" />
          <div>
            <h2 className="font-medium">No designs yet</h2>
            <p className="mt-1 text-sm text-muted">
              Configure a prosthesis in the studio and save it to see it here.
            </p>
          </div>
          <Link to="/studio" className={buttonClass()}>
            Open the studio
          </Link>
        </div>
      ) : (
        <>
          <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {items.map((design) => (
              <li key={design.id}>
                <DesignCard design={design} onDelete={setToDelete} />
              </li>
            ))}
          </ul>
          {designs.hasNextPage && (
            <div className="mt-8 flex justify-center">
              <Button
                variant="secondary"
                loading={designs.isFetchingNextPage}
                onClick={() => designs.fetchNextPage()}
              >
                Load more
              </Button>
            </div>
          )}
        </>
      )}

      <Dialog
        open={toDelete !== null}
        onOpenChange={(open) => !open && setToDelete(null)}
        title="Delete this design?"
        description={
          toDelete ? `“${toDelete.name}” and its thumbnail will be removed permanently.` : undefined
        }
      >
        <div className="flex justify-end gap-2">
          <Button variant="ghost" onClick={() => setToDelete(null)}>
            Cancel
          </Button>
          <Button variant="danger" loading={remove.isPending} onClick={confirmDelete}>
            Delete
          </Button>
        </div>
      </Dialog>
    </main>
  );
}
