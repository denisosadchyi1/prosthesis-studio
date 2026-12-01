import type { DesignSummaryDto } from '@prosthesis/shared';
import { Box, Trash2 } from 'lucide-react';
import { Link } from 'react-router';
import { MODELS } from '@/features/configurator/catalog/models';
import { formatRelativeTime } from '@/shared/lib/format';

type DesignCardProps = {
  design: DesignSummaryDto;
  onDelete: (design: DesignSummaryDto) => void;
};

export function DesignCard({ design, onDelete }: DesignCardProps) {
  return (
    <article className="group relative overflow-hidden rounded-2xl border border-line bg-panel transition-colors hover:border-line-strong">
      <Link to={`/designs/${design.id}`} className="block focus-visible:outline-none">
        <div className="aspect-square bg-[radial-gradient(ellipse_at_50%_35%,#1b2430_0%,#0d1015_70%)]">
          {design.thumbnailUrl ? (
            <img
              src={design.thumbnailUrl}
              alt=""
              loading="lazy"
              className="size-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
          ) : (
            <div className="grid size-full place-items-center text-faint">
              <Box className="size-10" />
            </div>
          )}
        </div>
        <div className="flex flex-col gap-1 p-4">
          <h3 className="truncate font-medium text-ink">{design.name}</h3>
          <p className="text-xs text-muted">
            {MODELS[design.modelId].name} · edited {formatRelativeTime(design.updatedAt)}
          </p>
        </div>
        <span className="pointer-events-none absolute inset-0 rounded-2xl ring-brand/60 group-has-[a:focus-visible]:ring-2" />
      </Link>
      <button
        type="button"
        onClick={() => onDelete(design)}
        aria-label={`Delete ${design.name}`}
        className="absolute top-3 right-3 grid size-9 place-items-center rounded-lg bg-canvas/80 text-muted opacity-0 backdrop-blur transition-opacity group-hover:opacity-100 hover:text-danger focus-visible:opacity-100"
      >
        <Trash2 className="size-4" />
      </button>
    </article>
  );
}
