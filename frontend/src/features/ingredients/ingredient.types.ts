export interface Ingredient {
  id: string;
  name: string;
  slug: string;
  image?: string;
  createdAt?: string;
}

export interface IngredientState {
  ingredients: Ingredient[];
  loading: boolean;
  error: string | null;
}
