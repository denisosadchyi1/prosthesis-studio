import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';

export class SignUpDto {
  @IsNotEmpty()
  @IsEmail({}, { message: 'Please enter correct email' })
  readonly email;
  @IsNotEmpty()
  @MinLength(6)
  readonly password;
  @IsString()
  @IsNotEmpty()
  readonly lastName;
  @IsNotEmpty()
  @IsString()
  readonly firstName;
}
