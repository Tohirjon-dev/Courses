import { IsEmail, IsNotEmpty, IsString, Length } from 'class-validator';

export class AuthDto {
  @IsString()
  @IsNotEmpty()
  @IsEmail()
  @Length(10, 100)
  email: string;
  @IsString()
  @IsNotEmpty()
  @Length(4, 16)
  password: string;
}
