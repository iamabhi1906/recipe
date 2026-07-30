'use client';

import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
import Pagination from '@mui/material/Pagination';
import Button from '@mui/material/Button';
import SearchIcon from '@mui/icons-material/Search';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import { useAppDispatch, useAppSelector } from '@/src/store/hooks';
import { fetchRecipesThunk } from '@/src/features/recipes/recipe.action';
import { fetchCategoriesThunk } from '@/src/features/categories/category.action';
import styles from './recipes-list.module.css';
import { RecipeCardSkeleton } from '@/src/components/skeletons/recipe-card-skeleton';
import { RecipeCard } from '@/src/components/cards/recipe-card';
import { EmptyState } from '@/src/components/common/empty-state';

export default function RecipesPage() {
  const searchParams = useSearchParams();
  const dispatch = useAppDispatch();
  const { recipes, total, page, limit, loading } = useAppSelector((state) => state.recipes);
  const { categories } = useAppSelector((state) => state.categories);

  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [categoryId, setCategoryId] = useState(searchParams.get('categoryId') || '');
  const [ingredientId] = useState(searchParams.get('ingredientId') || '');
  const [sort, setSort] = useState<'latest' | 'oldest' | 'popular'>(
    (searchParams.get('sort') as any) || 'latest',
  );
  const [currentPage, setCurrentPage] = useState(1);

  const loadRecipes = (p = 1) => {
    dispatch(
      fetchRecipesThunk({
        page: p,
        limit: 9,
        search: search || undefined,
        categoryId: categoryId || undefined,
        ingredientId: ingredientId || undefined,
        sort,
      }),
    );
  };

  useEffect(() => {
    dispatch(fetchCategoriesThunk());
    loadRecipes(1);
  }, [dispatch, categoryId, ingredientId, sort]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentPage(1);
    loadRecipes(1);
  };

  const handlePageChange = (_: React.ChangeEvent<unknown>, value: number) => {
    setCurrentPage(value);
    loadRecipes(value);
  };

  const totalPages = Math.ceil(total / limit) || 1;

  return (
    <Box>
      <Box className={styles.header}>
        <Typography variant="h3" gutterBottom color="primary">
          Explore Recipes
        </Typography>
        <Typography variant="body1" color="textSecondary">
          Find your next culinary adventure by searching titles, filtering by category, or sorting by popularity.
        </Typography>
      </Box>

      {/* Filter Control Bar */}
      <Box component="form" onSubmit={handleSearchSubmit} className={styles.filterPaper}>
        <Box className={styles.filterGrid}>
          <TextField
            placeholder="Search recipes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            size="small"
            slotProps={{
              input: {
                startAdornment: <SearchIcon sx={{ color: 'text.secondary', mr: 1 }} />,
              },
            }}
          />
          <TextField
            select
            label="Category"
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
            size="small"
          >
            <MenuItem value="">All Categories</MenuItem>
            {categories.map((cat) => (
              <MenuItem key={cat.id} value={cat.id}>
                {cat.name}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            select
            label="Sort By"
            value={sort}
            onChange={(e) => setSort(e.target.value as any)}
            size="small"
          >
            <MenuItem value="latest">Newest First</MenuItem>
            <MenuItem value="popular">Most Popular</MenuItem>
            <MenuItem value="oldest">Oldest First</MenuItem>
          </TextField>

          <Button variant="contained" color="primary" type="submit" startIcon={<FilterAltIcon />}>
            Apply Filters
          </Button>
        </Box>
      </Box>

      {/* Recipes Grid */}
      {loading ? (
        <Box className={styles.recipesGrid}>
          {Array.from({ length: 6 }).map((_, i) => (
            <RecipeCardSkeleton key={i} />
          ))}
        </Box>
      ) : recipes.length > 0 ? (
        <>
          <Box className={styles.recipesGrid}>
            {recipes.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </Box>

          <Box className={styles.paginationContainer}>
            <Pagination
              count={totalPages}
              page={currentPage}
              onChange={handlePageChange}
              color="primary"
              size="large"
            />
          </Box>
        </>
      ) : (
        <EmptyState
          title="No recipes found"
          description="Try broadening your search query or removing active filters."
          actionLabel="Reset Filters"
          onAction={() => {
            setSearch('');
            setCategoryId('');
            setSort('latest');
            loadRecipes(1);
          }}
        />
      )}
    </Box>
  );
}
