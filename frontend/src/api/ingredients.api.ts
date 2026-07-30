import { apiClient } from './client';
import { Ingredient } from '@/src/features/ingredients/ingredient.types';

export interface CreateIngredientPayload {
  name: string;
  description?: string;
  image?: string;
}

export const ingredientsApi = {
  async getAll(search?: string): Promise<Ingredient[]> {
    const response = await apiClient.get('/ingredients', {
      params: search ? { search, limit: 20 } : { limit: 100 },
    });
    return Array.isArray(response.data) ? response.data : (response.data?.data || []);
  },

  async create(payload: CreateIngredientPayload): Promise<Ingredient> {
    const response = await apiClient.post<Ingredient>('/ingredients', payload);
    return response.data;
  },
};
