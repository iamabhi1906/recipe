import { IsOptional, IsString, MaxLength } from 'class-validator';

export class CreateRecipeIngredientDto {
  @IsString()
  @MaxLength(100)
  name!: string;

  @IsString()
  @MaxLength(50)
  quantity!: string;

  @IsString()
  @MaxLength(30)
  unit!: string;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  note?: string;
}
