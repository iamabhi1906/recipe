import { createAsyncThunk } from "@reduxjs/toolkit";
import { recipesApi } from "@/src/api/recipes.api";
import { CreateRecipeDto, RecipeQueryFilters } from "./recipe.types";

export const fetchRecipesThunk = createAsyncThunk(
  "recipes/fetch/all",
  async (filters: RecipeQueryFilters | undefined, { rejectWithValue }) => {
    try {
      return await recipesApi.getAll(filters);
    } catch (error) {
      console.log(error);
      return rejectWithValue("Failed to fetch recipes");
    }
  },
);

export const fetchLatestRecipesThunk = createAsyncThunk(
  "recipes/fetch/latest",
  async (limit: number | undefined, { rejectWithValue }) => {
    try {
      return await recipesApi.getLatest(limit);
    } catch (error) {
      console.log(error);
      return rejectWithValue("Failed to fetch latest recipes");
    }
  },
);

export const fetchPopularRecipesThunk = createAsyncThunk(
  "recipes/fetch/popular",
  async (limit: number | undefined, { rejectWithValue }) => {
    try {
      return await recipesApi.getPopular(limit);
    } catch (error) {
      console.log(error);
      return rejectWithValue("Failed to fetch popular recipes");
    }
  },
);

export const fetchTrendingRecipesThunk = createAsyncThunk(
  "recipes/fetch/trending",
  async (limit: number | undefined, { rejectWithValue }) => {
    try {
      return await recipesApi.getTrending(limit);
    } catch (error) {
      console.log(error);
      return rejectWithValue("Failed to fetch trending recipes");
    }
  },
);

export const fetchRelatedRecipesThunk = createAsyncThunk(
  "recipes/fetch/related",
  async (
    { slug, limit }: { slug: string; limit?: number },
    { rejectWithValue },
  ) => {
    try {
      return await recipesApi.getRelated(slug, limit);
    } catch (error) {
      console.log(error);
      return rejectWithValue("Failed to fetch related recipes");
    }
  },
);

export const fetchRecipeDetailsThunk = createAsyncThunk(
  "recipes/fetch/details",
  async (idOrSlug: string, { rejectWithValue }) => {
    try {
      return await recipesApi.getOne(idOrSlug);
    } catch (error) {
      console.log(error);
      return rejectWithValue("Failed to fetch recipe");
    }
  },
);

export const createRecipeThunk = createAsyncThunk(
  "recipes/create",
  async (data: CreateRecipeDto, { rejectWithValue }) => {
    try {
      return await recipesApi.create(data);
    } catch (error) {
      console.log(error);
      return rejectWithValue("Failed to create recipe");
    }
  },
);
