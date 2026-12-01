import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import {
  findPartIssues,
  type CreateDesignInput,
  type ListDesignsQuery,
  type PageDto,
  type UpdateDesignInput,
} from '@prosthesis/shared';
import { Model, Types } from 'mongoose';
import { validationFailed } from '../common/zod-validation.pipe';
import { StorageService, type StoredObject } from '../storage/storage.service';
import { Design, type DesignRecord } from './design.schema';

type DesignSummaryRecord = Omit<DesignRecord, 'parts'>;

/** Every query is scoped by owner, so a foreign design is indistinguishable from a missing one. */
@Injectable()
export class DesignsService {
  private readonly logger = new Logger(DesignsService.name);

  constructor(
    @InjectModel(Design.name) private readonly designs: Model<Design>,
    private readonly storage: StorageService,
  ) {}

  async list(ownerId: string, query: ListDesignsQuery): Promise<PageDto<DesignSummaryRecord>> {
    const filter = {
      ownerId: new Types.ObjectId(ownerId),
      ...(query.modelId ? { modelId: query.modelId } : {}),
    };
    const [items, total] = await Promise.all([
      this.designs
        .find(filter)
        .select('-parts')
        .sort({ updatedAt: -1, _id: -1 })
        .skip((query.page - 1) * query.pageSize)
        .limit(query.pageSize)
        .lean<DesignSummaryRecord[]>()
        .exec(),
      this.designs.countDocuments(filter).exec(),
    ]);

    return { items, total, page: query.page, pageSize: query.pageSize };
  }

  async create(ownerId: string, input: CreateDesignInput): Promise<DesignRecord> {
    const design = await this.designs.create({ ...input, ownerId: new Types.ObjectId(ownerId) });
    return design.toObject<DesignRecord>();
  }

  async get(ownerId: string, id: string): Promise<DesignRecord> {
    const design = await this.designs.findOne(this.scope(ownerId, id)).lean<DesignRecord>().exec();
    if (!design) throw this.notFound();
    return design;
  }

  async update(ownerId: string, id: string, input: UpdateDesignInput): Promise<DesignRecord> {
    if (input.parts) {
      const { modelId } = await this.get(ownerId, id);
      const issues = findPartIssues(modelId, input.parts);
      if (issues.length > 0) {
        throw validationFailed(issues.map((message) => ({ path: 'parts', message })));
      }
    }

    const design = await this.designs
      .findOneAndUpdate(this.scope(ownerId, id), { $set: input }, { new: true })
      .lean<DesignRecord>()
      .exec();
    if (!design) throw this.notFound();
    return design;
  }

  async remove(ownerId: string, id: string): Promise<void> {
    const design = await this.designs
      .findOneAndDelete(this.scope(ownerId, id))
      .lean<DesignRecord>()
      .exec();
    if (!design) throw this.notFound();
    if (design.thumbnailKey) {
      await this.cleanUpStorage(() => this.storage.delete(design.thumbnailKey as string));
    }
  }

  async setThumbnail(
    ownerId: string,
    id: string,
    image: Buffer,
    contentType: string,
  ): Promise<void> {
    await this.get(ownerId, id);

    const key = `designs/${ownerId}/${id}`;
    await this.storage.put(key, image, contentType);
    // A new preview is not a content edit, so it must not reorder the "recently updated" list.
    await this.designs
      .updateOne(
        this.scope(ownerId, id),
        { $set: { thumbnailKey: key, thumbnailUpdatedAt: new Date() } },
        { timestamps: false },
      )
      .exec();
  }

  async getThumbnail(ownerId: string, id: string): Promise<StoredObject> {
    const design = await this.get(ownerId, id);
    const image = design.thumbnailKey ? await this.storage.get(design.thumbnailKey) : null;
    if (!image) throw new NotFoundException('This design has no thumbnail yet');
    return image;
  }

  async removeAllForOwner(ownerId: string): Promise<void> {
    await this.designs.deleteMany({ ownerId: new Types.ObjectId(ownerId) }).exec();
    await this.cleanUpStorage(() => this.storage.deleteByPrefix(`designs/${ownerId}/`));
  }

  /**
   * The database is the source of truth: once a record is gone, a storage outage must not turn
   * the request into an error. Leftover objects are unreachable and only cost space, so log them.
   */
  private async cleanUpStorage(operation: () => Promise<void>): Promise<void> {
    try {
      await operation();
    } catch (error) {
      this.logger.warn(
        `Storage clean-up failed; orphaned objects may remain: ${(error as Error).message}`,
      );
    }
  }

  private scope(ownerId: string, id: string) {
    return { _id: new Types.ObjectId(id), ownerId: new Types.ObjectId(ownerId) };
  }

  private notFound(): NotFoundException {
    return new NotFoundException('Design not found');
  }
}
