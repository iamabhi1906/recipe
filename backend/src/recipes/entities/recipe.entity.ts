import {
  Column,
  CreateDateColumn,
  Entity,
  JoinTable,
  ManyToMany,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

import { User } from '../../users/entities/user.entity';
import { Favorite } from '../../favorites/entities/favorite.entity';
import { Category } from 'src/categories/entities/category.entity';
import { RecipeStep } from './recipe-step.entity';
import { RecipeIngredient } from './recipe-ingredient.entity';

@Entity('recipes')
export class Recipe {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ length: 200 })
  title!: string;

  @Column({ unique: true })
  slug!: string;

  @Column({
    type: 'text',
  })
  description!: string;

  @Column({
    type: 'text',
    array: true,
    default: () => "'{}'",
  })
  images!: string[];

  @Column({
    type: 'int',
    unsigned: true,
  })
  prepTime!: number;

  @Column({
    type: 'int',
    unsigned: true,
  })
  cookTime!: number;

  @Column({
    type: 'int',
    unsigned: true,
  })
  servings!: number;

  @Column({
    default: 0,
  })
  views!: number;

  @Column({
    default: true,
  })
  isPublic!: boolean;

  @ManyToOne(() => User, (user) => user.recipes, {
    onDelete: 'CASCADE',
  })
  user!: User;

  @OneToMany(() => RecipeStep, (step) => step.recipe, {
    cascade: true,
  })
  steps!: RecipeStep[];

  @OneToMany(() => RecipeIngredient, (ingredient) => ingredient.recipe, {
    cascade: true,
  })
  ingredients!: RecipeIngredient[];

  @ManyToMany(() => Category, (category) => category.recipes)
  @JoinTable({
    name: 'recipe_categories',
    joinColumn: {
      name: 'recipeId',
      referencedColumnName: 'id',
    },
    inverseJoinColumn: {
      name: 'categoryId',
      referencedColumnName: 'id',
    },
  })
  categories!: Category[];

  @OneToMany(() => Favorite, (favorite) => favorite.recipe)
  favorites!: Favorite[];

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}
