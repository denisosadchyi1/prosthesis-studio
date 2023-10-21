import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type CustomModelDocument = HydratedDocument<CustomModel>;

@Schema()
export class CustomModel {
  @Prop()
  userId: string;
  @Prop()
  modelId: string;
  @Prop()
  customModelId: string;
}

export const ModelClassSchema = SchemaFactory.createForClass(CustomModel);
