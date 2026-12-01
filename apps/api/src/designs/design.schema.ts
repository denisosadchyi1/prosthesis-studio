import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import {
  PROSTHESIS_MODEL_IDS,
  type DesignDto,
  type DesignParts,
  type DesignSummaryDto,
  type ProsthesisModelId,
} from '@prosthesis/shared';
import { Types } from 'mongoose';

@Schema({ collection: 'designs', timestamps: true, minimize: false })
export class Design {
  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  ownerId: Types.ObjectId;

  @Prop({ type: String, required: true, trim: true })
  name: string;

  @Prop({ type: String, required: true, enum: PROSTHESIS_MODEL_IDS })
  modelId: ProsthesisModelId;

  /** Validated against the shared catalog before it reaches the database. */
  @Prop({ type: Object, required: true })
  parts: DesignParts;

  @Prop({ type: String })
  thumbnailKey?: string;

  @Prop({ type: Date })
  thumbnailUpdatedAt?: Date;

  createdAt: Date;
  updatedAt: Date;
}

export type DesignRecord = Design & { _id: Types.ObjectId };

export const DesignSchema = SchemaFactory.createForClass(Design);
// Serves both "my designs, newest first" and ownership lookups by ownerId.
DesignSchema.index({ ownerId: 1, updatedAt: -1 });

export function toDesignSummaryDto(design: Omit<DesignRecord, 'parts'>): DesignSummaryDto {
  const id = design._id.toString();
  return {
    id,
    name: design.name,
    modelId: design.modelId,
    thumbnailUrl:
      design.thumbnailKey && design.thumbnailUpdatedAt
        ? `/api/designs/${id}/thumbnail?v=${design.thumbnailUpdatedAt.getTime()}`
        : null,
    createdAt: design.createdAt.toISOString(),
    updatedAt: design.updatedAt.toISOString(),
  };
}

export function toDesignDto(design: DesignRecord): DesignDto {
  return { ...toDesignSummaryDto(design), parts: design.parts };
}
