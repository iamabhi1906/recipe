import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { Recipe } from './recipe.entity';
import { Ingredient } from 'src/ingredients/entities/ingredient.entity';

@Entity('recipe_ingredients')
export class RecipeIngredient {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @ManyToOne(() => Recipe, (recipe) => recipe.ingredients, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'recipeId' })
  recipe!: Recipe;

  @ManyToOne(() => Ingredient, (ingredient) => ingredient.recipeIngredients, {
    eager: true,
  })
  @JoinColumn({ name: 'ingredientId' })
  ingredient!: Ingredient;

  @Column({
    length: 50,
  })
  quantity!: string;

  @Column({
    length: 30,
  })
  unit!: string;

  @Column({
    nullable: true,
  })
  note?: string;

  @Column({
    type: 'int',
    default: 1,
  })
  displayOrder!: number;
}
