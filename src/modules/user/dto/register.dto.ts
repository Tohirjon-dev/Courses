import { IsEmail, IsNotEmpty, IsString, Length } from 'class-validator';

export class CreateUserDto {
  @IsString()
  @Length(2, 72)
  name: string;
  @IsString()
  @IsNotEmpty()
  @IsEmail()
  @Length(10, 72)
  email: string;
  @IsString()
  @Length(4, 16)
  @IsNotEmpty()
  password: string;
}
