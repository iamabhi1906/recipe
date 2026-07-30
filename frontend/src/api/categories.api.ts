import { apiClient } from './client';
import { Category } from '@/src/features/categories/category.types';

export const categoriesApi = {
  async getAll(search?: string): Promise<Category[]> {
    const response = await apiClient.get('/categories', {
      params: search ? { search, limit: 50 } : { limit: 100 },
    });
    return Array.isArray(response.data) ? response.data : (response.data?.data || []);
  },

  async getOne(idOrSlug: string): Promise<Category> {
    const response = await apiClient.get<Category>(`/categories/${idOrSlug}`);
    return response.data;
  },
};
