import { Category } from "../categories/category.types";
import { Ingredient } from "../ingredients/ingredient.types";
import { User } from "../auth/auth.types";

export interface RecipeStep {
  id?: string;
  stepNumber: number;
  instruction: string;
  image?: string;
}

export interface RecipeIngredient {
  id?: string;
  quantity: string;
  unit: string;
  stepNumber?: number;
  ingredient: Ingredient;
}

export interface Recipe {
  id: string;
  title: string;
  slug: string;
  description: string;
  images: string[];
  prepTime: number;
  cookTime: number;
  servings: number;
  views: number;
  isPublic: boolean;
  user: User;
  categories: Category[];
  ingredients: RecipeIngredient[];
  steps: RecipeStep[];
  createdAt: string;
  updatedAt: string;
}

export interface CreateRecipeIngredientDto {
  name: string;
  quantity: string;
  unit: string;
}

export interface CreateRecipeStepDto {
  stepNumber: number;
  instruction: string;
  image?: string;
}

export interface CreateRecipeDto {
  title: string;
  description: string;
  images: string[];
  prepTime: number;
  cookTime: number;
  servings: number;
  categoryIds: number[];
  ingredients: CreateRecipeIngredientDto[];
  steps: CreateRecipeStepDto[];
}

export interface RecipeQueryFilters {
  page?: number;
  limit?: number;
  search?: string;
  categoryIds?: string[];
  ingredientId?: string;
  userId?: string;
  maxPrepTime?: number;
  maxCookTime?: number;
  servings?: number;
  sort?: "latest" | "oldest" | "popular";
}

export interface RecipeState {
  recipes: Recipe[];
  latestRecipes: Recipe[];
  popularRecipes: Recipe[];
  trendingRecipes: Recipe[];
  relatedRecipes: Recipe[];
  selectedRecipe: Recipe | null;
  total: number;
  page: number;
  limit: number;
  loading: boolean;
  error: string | null;
}
