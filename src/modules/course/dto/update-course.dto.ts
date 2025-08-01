import { IsInt, IsOptional, IsString, Length, Min } from 'class-validator';

export class UpdateCourseDto {
  @IsString()
  @Length(2, 72)
  @IsOptional()
  name?: string;
  @IsString()
  @Length(2, 72)
  @IsOptional()
  description?: string;
  @IsInt()
  @Min(0)
  @IsOptional()
  price?: number;
}
