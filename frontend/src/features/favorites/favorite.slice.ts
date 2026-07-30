import { createSlice } from '@reduxjs/toolkit';
import { FavoriteState } from './favorite.types';
import { checkIsFavoriteThunk, fetchMyFavoritesThunk, toggleFavoriteThunk } from './favorite.action';

const initialState: FavoriteState = {
  favorites: [],
  isFavoriteMap: {},
  loading: false,
  error: null,
};

export const favoriteSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMyFavoritesThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMyFavoritesThunk.fulfilled, (state, action) => {
        state.loading = false;
        const favs = Array.isArray(action.payload) ? action.payload : [];
        state.favorites = favs;
        favs.forEach((fav) => {
          if (fav.recipe?.id) {
            state.isFavoriteMap[fav.recipe.id] = true;
          }
        });
      })
      .addCase(fetchMyFavoritesThunk.rejected, (state, action) => {
        state.loading = false;
        state.favorites = [];
        state.error = action.payload as string;
      })
      .addCase(toggleFavoriteThunk.fulfilled, (state, action) => {
        if (action.payload) {
          const { recipeId, isFavorite } = action.payload;
          state.isFavoriteMap[recipeId] = isFavorite;
          if (!isFavorite) {
            state.favorites = state.favorites.filter((fav) => fav.recipe?.id !== recipeId);
          }
        }
      })
      .addCase(checkIsFavoriteThunk.fulfilled, (state, action) => {
        if (action.payload) {
          const { recipeId, isFavorite } = action.payload;
          state.isFavoriteMap[recipeId] = isFavorite;
        }
      });
  },
});

export default favoriteSlice.reducer;
