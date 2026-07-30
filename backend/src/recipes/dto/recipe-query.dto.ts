import { Type } from 'class-transformer';
import { IsIn, IsInt, IsOptional, IsString, Max, Min } from 'class-validator';

export default class RecipeQueryDto {
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page = 1;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(50)
  limit = 10;

  @IsOptional()
  @IsString()
  search?: string;

  @IsOptional()
  categoryId?: string;

  @IsOptional()
  userId?: string;

  @IsOptional()
  @IsIn(['latest', 'oldest', 'popular'])
  sort: 'latest' | 'oldest' | 'popular' = 'latest';
}
