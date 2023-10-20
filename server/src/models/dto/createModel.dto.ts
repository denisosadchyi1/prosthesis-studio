import { IsNotEmpty } from 'class-validator';

export class CreateModelDto {
  @IsNotEmpty()
  readonly userId: string;
  @IsNotEmpty()
  readonly model: any;
}
