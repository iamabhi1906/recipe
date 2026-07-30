import {
  ArrayMinSize,
  IsArray,
  IsInt,
  IsOptional,
  IsString,
  Max,
  MaxLength,
  Min,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';

import { CreateRecipeIngredientDto } from './create-recipe-ingredient.dto';
import { CreateRecipeStepDTO } from './create-recipe-step.dto';

export class CreateRecipeDto {
  @IsString()
  @MaxLength(150)
  title!: string;

  @IsString()
  description!: string;

  @IsOptional()
  @IsArray()
  images?: string[];

  @IsInt()
  @Min(1)
  @Max(1440)
  prepTime!: number;

  @IsInt()
  @Min(1)
  @Max(1440)
  cookTime!: number;

  @IsInt()
  @Min(1)
  @Max(100)
  servings!: number;

  @IsArray()
  @ArrayMinSize(1)
  categoryIds!: number[];

  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => CreateRecipeIngredientDto)
  ingredients!: CreateRecipeIngredientDto[];

  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => CreateRecipeStepDTO)
  steps!: CreateRecipeStepDTO[];
}
