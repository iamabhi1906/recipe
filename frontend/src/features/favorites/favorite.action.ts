import { createAsyncThunk } from '@reduxjs/toolkit';
import { favoritesApi } from '@/src/api/favorites.api';

export const fetchMyFavoritesThunk = createAsyncThunk(
  'favorites/fetchMine',
  async (_, { rejectWithValue }) => {
    try {
      return await favoritesApi.getMyFavorites();
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch favorites');
    }
  },
);

export const toggleFavoriteThunk = createAsyncThunk(
  'favorites/toggle',
  async ({ recipeId, currentlyFavorite }: { recipeId: string; currentlyFavorite: boolean }, { rejectWithValue }) => {
    try {
      if (currentlyFavorite) {
        await favoritesApi.removeFavorite(recipeId);
        return { recipeId, isFavorite: false };
      } else {
        await favoritesApi.addFavorite(recipeId);
        return { recipeId, isFavorite: true };
      }
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to update favorite status');
    }
  },
);

export const checkIsFavoriteThunk = createAsyncThunk(
  'favorites/checkStatus',
  async (recipeId: string, { rejectWithValue }) => {
    try {
      const res = await favoritesApi.checkIsFavorite(recipeId);
      return { recipeId, isFavorite: res.isFavorite };
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to check favorite status');
    }
  },
);
