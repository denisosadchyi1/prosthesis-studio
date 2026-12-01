import type { ProsthesisModelId } from './catalog';
import type { DesignParts } from './schemas/design';

export interface UserDto {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  createdAt: string;
}

export interface DesignSummaryDto {
  id: string;
  name: string;
  modelId: ProsthesisModelId;
  /** Relative URL served by the API, versioned so it can be cached forever. */
  thumbnailUrl: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface DesignDto extends DesignSummaryDto {
  parts: DesignParts;
}

export interface PageDto<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
}

export interface ApiIssue {
  path: string;
  message: string;
}

export interface ApiErrorBody {
  statusCode: number;
  message: string;
  issues?: ApiIssue[];
}

export const THUMBNAIL_MAX_BYTES = 512 * 1024;
export const THUMBNAIL_MIME_TYPES = ['image/webp', 'image/png', 'image/jpeg'] as const;
export type ThumbnailMimeType = (typeof THUMBNAIL_MIME_TYPES)[number];
