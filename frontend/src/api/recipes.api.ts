import { apiClient } from "./client";
import {
  CreateRecipeDto,
  Recipe,
  RecipeQueryFilters,
} from "@/src/features/recipes/recipe.types";

export const recipesApi = {
  async getAll(
    params?: RecipeQueryFilters,
  ): Promise<{
    data: Recipe[];
    meta: { page: number; limit: number; total: number };
  }> {
    const response = await apiClient.get<{
      data: Recipe[];
      meta: { page: number; limit: number; total: number };
    }>("/recipes", {
      params,
    });
    return response.data;
  },

  async getLatest(limit = 10): Promise<Recipe[]> {
    const response = await apiClient.get<Recipe[]>("/recipes/latest", {
      params: { limit },
    });
    return response.data;
  },

  async getPopular(limit = 10): Promise<Recipe[]> {
    const response = await apiClient.get<Recipe[]>("/recipes/popular", {
      params: { limit },
    });
    return response.data;
  },

  async getTrending(limit = 10): Promise<Recipe[]> {
    const response = await apiClient.get<Recipe[]>("/recipes/trending", {
      params: { limit },
    });
    return response.data;
  },

  async getRelated(slug: string, limit = 5): Promise<Recipe[]> {
    const response = await apiClient.get<Recipe[]>(`/recipes/${slug}/related`, {
      params: { limit },
    });
    return response.data;
  },

  async getOne(idOrSlug: string): Promise<Recipe> {
    const response = await apiClient.get<Recipe>(`/recipes/${idOrSlug}`);
    return response.data;
  },

  async create(data: CreateRecipeDto): Promise<Recipe> {
    const response = await apiClient.post<Recipe>("/recipes", data);
    return response.data;
  },
};
