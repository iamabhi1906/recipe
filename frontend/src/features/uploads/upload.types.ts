export enum UploadFolder {
  RECIPES = 'recipes',
  RECIPE_STEPS = 'recipe-steps',
  CATEGORIES = 'categories',
  INGREDIENTS = 'ingredients',
  USERS = 'users',
  TEMP = 'temp',
}

export interface UploadState {
  uploading: boolean;
  error: string | null;
}
