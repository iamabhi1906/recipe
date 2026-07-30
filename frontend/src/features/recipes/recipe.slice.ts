import { createSlice } from '@reduxjs/toolkit';
import { RecipeState } from './recipe.types';
import {
  createRecipeThunk,
  fetchLatestRecipesThunk,
  fetchPopularRecipesThunk,
  fetchRecipeDetailsThunk,
  fetchRecipesThunk,
  fetchRelatedRecipesThunk,
  fetchTrendingRecipesThunk,
} from './recipe.action';

const initialState: RecipeState = {
  recipes: [],
  latestRecipes: [],
  popularRecipes: [],
  trendingRecipes: [],
  relatedRecipes: [],
  selectedRecipe: null,
  total: 0,
  page: 1,
  limit: 10,
  loading: false,
  error: null,
};

export const recipeSlice = createSlice({
  name: 'recipes',
  initialState,
  reducers: {
    clearSelectedRecipe: (state) => {
      state.selectedRecipe = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchRecipesThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchRecipesThunk.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload && Array.isArray(action.payload.data)) {
          state.recipes = action.payload.data;
          state.total = action.payload.meta?.total ?? action.payload.data.length;
          state.page = action.payload.meta?.page ?? 1;
          state.limit = action.payload.meta?.limit ?? 10;
        } else if (Array.isArray(action.payload)) {
          state.recipes = action.payload;
          state.total = action.payload.length;
        } else {
          state.recipes = [];
          state.total = 0;
        }
      })
      .addCase(fetchRecipesThunk.rejected, (state, action) => {
        state.loading = false;
        state.recipes = [];
        state.error = action.payload as string;
      })
      .addCase(fetchLatestRecipesThunk.fulfilled, (state, action) => {
        state.latestRecipes = Array.isArray(action.payload) ? action.payload : [];
      })
      .addCase(fetchPopularRecipesThunk.fulfilled, (state, action) => {
        state.popularRecipes = Array.isArray(action.payload) ? action.payload : [];
      })
      .addCase(fetchTrendingRecipesThunk.fulfilled, (state, action) => {
        state.trendingRecipes = Array.isArray(action.payload) ? action.payload : [];
      })
      .addCase(fetchRelatedRecipesThunk.fulfilled, (state, action) => {
        state.relatedRecipes = Array.isArray(action.payload) ? action.payload : [];
      })
      .addCase(fetchRecipeDetailsThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchRecipeDetailsThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedRecipe = action.payload || null;
      })
      .addCase(fetchRecipeDetailsThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(createRecipeThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createRecipeThunk.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload) {
          state.recipes.unshift(action.payload);
        }
      })
      .addCase(createRecipeThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearSelectedRecipe } = recipeSlice.actions;
export default recipeSlice.reducer;
