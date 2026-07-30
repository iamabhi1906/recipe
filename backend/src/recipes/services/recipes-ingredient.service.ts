import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { RecipeIngredient } from '../entities/recipe-ingredient.entity';
import { Recipe } from '../entities/recipe.entity';
import { Ingredient } from '../../ingredients/entities/ingredient.entity';
import { CreateRecipeIngredientDto } from '../dto/create-recipe-ingredient.dto';

@Injectable()
export class RecipesIngredientService {
  constructor(
    @InjectRepository(RecipeIngredient)
    private readonly recipeIngredientRepository: Repository<RecipeIngredient>,
  ) {}
  async create(
    recipe: Recipe,
    ingredient: Ingredient,
    ingredientDto: CreateRecipeIngredientDto,
    displayOrder: number,
  ) {
    const recipeIngredient = this.recipeIngredientRepository.create({
      recipe,
      ingredient,
      quantity: ingredientDto.quantity,
      unit: ingredientDto.unit,
      note: ingredientDto.note,
      displayOrder,
    });
    return this.recipeIngredientRepository.save(recipeIngredient);
  }
}
