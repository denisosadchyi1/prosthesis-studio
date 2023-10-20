import { IsNotEmpty, IsString } from 'class-validator';

export class updateDto {
  @IsString()
  @IsNotEmpty()
  readonly lastName: string;
  @IsNotEmpty()
  @IsString()
  readonly firstName: string;
}

export class updatePasswordDto {
  @IsString()
  @IsNotEmpty()
  readonly oldPassword: string;
  @IsString()
  @IsNotEmpty()
  readonly newPassword: string;
}
