import { IsInt, IsString, Length, Min } from 'class-validator';

export class CreateCourseDto {
  @IsString()
  @Length(2, 72)
  name: string;
  @IsString()
  @Length(2, 72)
  description: string;
  @IsInt()
  @Min(0)
  price: number;
}
