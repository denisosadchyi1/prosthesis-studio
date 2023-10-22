import { IsNotEmpty } from 'class-validator';

export class CreateModelDto {
  @IsNotEmpty()
  readonly userId: string;
  @IsNotEmpty()
  readonly modelId: string;
  @IsNotEmpty()
  readonly icon: string;
  @IsNotEmpty()
  readonly name: string;
  @IsNotEmpty()
  readonly model: any;
}
