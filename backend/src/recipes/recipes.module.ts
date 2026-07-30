import { Module } from '@nestjs/common';
import { RecipesService } from './services/recipes.service';
import { RecipesCategoryService } from './services/recipes-category.service';
import { RecipesController } from './recipes.controller';
import { Recipe } from './entities/recipe.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RecipeStep } from './entities/recipe-step.entity';
import { RecipeIngredient } from './entities/recipe-ingredient.entity';
import { CategoriesModule } from 'src/categories/categories.module';
import { Category } from 'src/categories/entities/category.entity';
import { RecipesIngredientService } from './services/recipes-ingredient.service';
import { RecipesStepsService } from './services/recipes-steps.service';
import { IngredientsModule } from 'src/ingredients/ingredients.module';
import { TokenModule } from 'src/token/token.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Recipe]),
    TypeOrmModule.forFeature([RecipeStep]),
    TypeOrmModule.forFeature([RecipeIngredient]),
    TypeOrmModule.forFeature([Category]),
    CategoriesModule,
    IngredientsModule,
    TokenModule,
  ],
  providers: [
    RecipesService,
    RecipesCategoryService,
    RecipesIngredientService,
    RecipesStepsService,
  ],
  exports: [RecipesService],
  controllers: [RecipesController],
})
export class RecipesModule {}
