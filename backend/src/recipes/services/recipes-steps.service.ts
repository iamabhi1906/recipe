import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { RecipeStep } from '../entities/recipe-step.entity';
import { Recipe } from '../entities/recipe.entity';
import { CreateRecipeStepDTO } from '../dto/create-recipe-step.dto';

@Injectable()
export class RecipesStepsService {
  constructor(
    @InjectRepository(RecipeStep)
    private readonly recipeStepRepository: Repository<RecipeStep>,
  ) {}

  async create(recipe: Recipe, stepDto: CreateRecipeStepDTO) {
    const step = this.recipeStepRepository.create({
      recipe,
      stepNumber: stepDto.stepNumber,
      instruction: stepDto.instruction,
      image: stepDto.image,
    });

    return this.recipeStepRepository.save(step);
  }
}
