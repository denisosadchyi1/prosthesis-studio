import { IsNotEmpty, IsEmail, IsString } from 'class-validator';

export class updateDto {
  @IsNotEmpty()
  @IsEmail({}, { message: 'Please enter correct email' })
  readonly email: string; // Make sure to specify the type
  @IsString()
  @IsNotEmpty()
  readonly lastName: string;
  @IsNotEmpty()
  @IsString()
  readonly firstName: string;
}
