import { apiClient } from './client';
import { Favorite } from '@/src/features/favorites/favorite.types';

export const favoritesApi = {
  async getMyFavorites(): Promise<Favorite[]> {
    const response = await apiClient.get<Favorite[]>('/users/me/favorites');
    return response.data;
  },

  async addFavorite(recipeId: string): Promise<Favorite> {
    const response = await apiClient.post<Favorite>(`/recipes/${recipeId}/favorite`);
    return response.data;
  },

  async removeFavorite(recipeId: string): Promise<{ message: string }> {
    const response = await apiClient.delete<{ message: string }>(`/recipes/${recipeId}/favorite`);
    return response.data;
  },

  async checkIsFavorite(recipeId: string): Promise<{ isFavorite: boolean }> {
    const response = await apiClient.get<{ isFavorite: boolean }>(`/recipes/${recipeId}/is-favorite`);
    return response.data;
  },
};
