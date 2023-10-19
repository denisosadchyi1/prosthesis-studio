import { IsNotEmpty, IsEmail, MinLength } from 'class-validator';

export class LoginDto {
  @IsNotEmpty()
  @IsEmail({}, { message: 'Please enter correct email' })
  readonly email: string; // Make sure to specify the type

  @IsNotEmpty()
  @MinLength(4)
  readonly password: string; // Make sure to specify the type
}
