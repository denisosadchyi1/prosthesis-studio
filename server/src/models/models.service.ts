import { Injectable } from '@nestjs/common';
import { Model } from 'mongoose';
import { AmazonS3Service } from 'src/amazon/amazon-s3.service';
import { CustomModel, CustomModelDocument } from './schema/model.schema';
import { InjectModel } from '@nestjs/mongoose';

export interface CustomModelProps {
  model: any;
  userId: string;
  modelId: string;
  icon?: string;
  customModelId: string;
  name?: string;
}

@Injectable()
export class ModelsService {
  constructor(
    @InjectModel(CustomModel.name)
    private readonly customModel: Model<CustomModelDocument>,
    private readonly amazonS3Service: AmazonS3Service,
  ) {}
  async createModel(
    data: Omit<CustomModelProps, 'customModelId'>,
  ): Promise<any> {
    try {
      const model = await this.customModel.create({
        modelId: data.modelId,
        userId: data.userId,
        icon: data.icon,
        name: data.name,
      });

      await this.amazonS3Service.uploadCustomModel({
        ...data,
        customModelId: model._id.toString(),
      });

      return 'Create custom model!';
    } catch (err) {
      throw new Error('Error save model');
    }
  }

  async getModelById(data: Omit<CustomModelProps, 'model'>): Promise<any> {
    if (data.customModelId && data.userId && data.modelId) {
      const model = await this.amazonS3Service.getCustomModelById(data);

      return model;
    }
  }

  async getAllUserModels(userId: string): Promise<any> {
    try {
      const models = await this.customModel.find({ userId });

      return models;
    } catch (err) {
      throw new Error('Error find model');
    }
  }

  async deleteModel(data: Omit<CustomModelProps, 'model'>): Promise<any> {
    if (data.customModelId && data.userId && data.modelId) {
      await this.customModel.findByIdAndRemove(data.customModelId);
      const res = await this.amazonS3Service.deleteModelFile(data);

      return res;
    }

    return 'Error model delete!';
  }
}
