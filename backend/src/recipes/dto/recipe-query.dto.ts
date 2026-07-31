import { Transform, Type } from 'class-transformer';
import {
  IsArray,
  IsIn,
  IsInt,
  IsOptional,
  IsString,
  Max,
  Min,
} from 'class-validator';

export class RecipeQueryDto {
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
  @IsArray()
  @IsInt({ each: true })
  @Type(() => Number)
  @Transform(({ value }) => {
    if (value == null || value === '') return undefined;
    if (Array.isArray(value)) {
      return value.map((v) => Number(v));
    }
    return String(value)
      .split(',')
      .map((v) => Number(v.trim()));
  })
  categoryIds?: number[];

  @IsOptional()
  @IsString()
  ingredientId?: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(0)
  maxPrepTime?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(0)
  maxCookTime?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  servings?: number;

  @IsOptional()
  @IsString()
  userId?: string;

  @IsOptional()
  @IsIn(['latest', 'oldest', 'popular'])
  sort: 'latest' | 'oldest' | 'popular' = 'latest';
}

export default RecipeQueryDto;
