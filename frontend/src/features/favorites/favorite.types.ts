import { Recipe } from '../recipes/recipe.types';

export interface Favorite {
  id: string;
  recipe: Recipe;
  createdAt: string;
}

export interface FavoriteState {
  favorites: Favorite[];
  isFavoriteMap: Record<string, boolean>;
  loading: boolean;
  error: string | null;
}
