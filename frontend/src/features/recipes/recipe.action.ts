import { createAsyncThunk } from '@reduxjs/toolkit';
import { recipesApi } from '@/src/api/recipes.api';
import { CreateRecipeDto, RecipeQueryFilters } from './recipe.types';

export const fetchRecipesThunk = createAsyncThunk(
  'recipes/fetchAll',
  async (filters: RecipeQueryFilters | undefined, { rejectWithValue }) => {
    try {
      return await recipesApi.getAll(filters);
    } catch (error: any) {
      const msg = error.response?.data?.message;
      return rejectWithValue(Array.isArray(msg) ? msg.join(', ') : msg || 'Failed to fetch recipes');
    }
  },
);

export const fetchLatestRecipesThunk = createAsyncThunk(
  'recipes/fetchLatest',
  async (limit: number | undefined, { rejectWithValue }) => {
    try {
      return await recipesApi.getLatest(limit);
    } catch (error: any) {
      const msg = error.response?.data?.message;
      return rejectWithValue(Array.isArray(msg) ? msg.join(', ') : msg || 'Failed to fetch latest recipes');
    }
  },
);

export const fetchPopularRecipesThunk = createAsyncThunk(
  'recipes/fetchPopular',
  async (limit: number | undefined, { rejectWithValue }) => {
    try {
      return await recipesApi.getPopular(limit);
    } catch (error: any) {
      const msg = error.response?.data?.message;
      return rejectWithValue(Array.isArray(msg) ? msg.join(', ') : msg || 'Failed to fetch popular recipes');
    }
  },
);

export const fetchTrendingRecipesThunk = createAsyncThunk(
  'recipes/fetchTrending',
  async (limit: number | undefined, { rejectWithValue }) => {
    try {
      return await recipesApi.getTrending(limit);
    } catch (error: any) {
      const msg = error.response?.data?.message;
      return rejectWithValue(Array.isArray(msg) ? msg.join(', ') : msg || 'Failed to fetch trending recipes');
    }
  },
);

export const fetchRelatedRecipesThunk = createAsyncThunk(
  'recipes/fetchRelated',
  async ({ slug, limit }: { slug: string; limit?: number }, { rejectWithValue }) => {
    try {
      return await recipesApi.getRelated(slug, limit);
    } catch (error: any) {
      const msg = error.response?.data?.message;
      return rejectWithValue(Array.isArray(msg) ? msg.join(', ') : msg || 'Failed to fetch related recipes');
    }
  },
);

export const fetchRecipeDetailsThunk = createAsyncThunk(
  'recipes/fetchDetails',
  async (idOrSlug: string, { rejectWithValue }) => {
    try {
      return await recipesApi.getOne(idOrSlug);
    } catch (error: any) {
      const msg = error.response?.data?.message;
      return rejectWithValue(Array.isArray(msg) ? msg.join(', ') : msg || 'Failed to fetch recipe');
    }
  },
);

export const createRecipeThunk = createAsyncThunk(
  'recipes/create',
  async (data: CreateRecipeDto, { rejectWithValue }) => {
    try {
      return await recipesApi.create(data);
    } catch (error: any) {
      const msg = error.response?.data?.message;
      return rejectWithValue(Array.isArray(msg) ? msg.join(', ') : msg || 'Failed to create recipe');
    }
  },
);
