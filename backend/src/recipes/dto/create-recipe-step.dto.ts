import {
  IsInt,
  IsOptional,
  IsString,
  IsUrl,
  MaxLength,
  Min,
} from 'class-validator';

export class CreateRecipeStepDTO {
  @IsInt()
  @Min(1)
  stepNumber!: number;

  @IsString()
  @MaxLength(1000)
  instruction!: string;

  @IsOptional()
  @IsUrl()
  image?: string;
}
