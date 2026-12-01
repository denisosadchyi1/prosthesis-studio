import type {
  CreateDesignInput,
  DesignDto,
  DesignSummaryDto,
  PageDto,
  UpdateDesignInput,
} from '@prosthesis/shared';
import {
  keepPreviousData,
  useInfiniteQuery,
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';
import { http } from '@/shared/api/http';

const PAGE_SIZE = 24;

export const designKeys = {
  all: ['designs'] as const,
  list: () => [...designKeys.all, 'list'] as const,
  detail: (id: string) => [...designKeys.all, 'detail', id] as const,
};

export function useDesigns() {
  return useInfiniteQuery({
    queryKey: designKeys.list(),
    queryFn: ({ pageParam }) =>
      http<PageDto<DesignSummaryDto>>(`/designs?page=${pageParam}&pageSize=${PAGE_SIZE}`),
    initialPageParam: 1,
    getNextPageParam: (last) =>
      last.page * last.pageSize < last.total ? last.page + 1 : undefined,
    placeholderData: keepPreviousData,
  });
}

export function useDesign(id: string | undefined) {
  return useQuery({
    queryKey: designKeys.detail(id ?? ''),
    queryFn: () => http<DesignDto>(`/designs/${id}`),
    enabled: Boolean(id),
  });
}

async function uploadThumbnail(id: string, thumbnail: Blob) {
  const body = new FormData();
  body.append('file', thumbnail, 'thumbnail.webp');
  await http<void>(`/designs/${id}/thumbnail`, { method: 'PUT', body });
}

type SaveDesignInput =
  | { id?: undefined; data: CreateDesignInput; thumbnail?: Blob }
  | { id: string; data: UpdateDesignInput; thumbnail?: Blob };

/**
 * Creates or updates a design, then uploads its thumbnail. A failed thumbnail upload does not
 * lose the design itself: the design is saved first and the card falls back to a placeholder.
 */
export function useSaveDesign() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, data, thumbnail }: SaveDesignInput) => {
      const design = id
        ? await http<DesignDto>(`/designs/${id}`, { method: 'PATCH', json: data })
        : await http<DesignDto>('/designs', { method: 'POST', json: data });

      if (thumbnail) await uploadThumbnail(design.id, thumbnail);
      return design;
    },
    onSuccess: (design) => {
      queryClient.setQueryData(designKeys.detail(design.id), design);
      void queryClient.invalidateQueries({ queryKey: designKeys.all });
    },
  });
}

export function useDeleteDesign() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => http<void>(`/designs/${id}`, { method: 'DELETE' }),
    onSuccess: (_, id) => {
      queryClient.removeQueries({ queryKey: designKeys.detail(id) });
      void queryClient.invalidateQueries({ queryKey: designKeys.list() });
    },
  });
}
