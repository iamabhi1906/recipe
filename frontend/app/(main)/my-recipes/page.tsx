'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import AddIcon from '@mui/icons-material/Add';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import { useAppDispatch, useAppSelector } from '@/src/store/hooks';
import { fetchRecipesThunk } from '@/src/features/recipes/recipe.action';
import { fetchMeThunk } from '@/src/features/auth/auth.action';
import styles from './my-recipes.module.css';
import { RecipeCardSkeleton } from '@/src/components/skeletons/recipe-card-skeleton';
import { RecipeCard } from '@/src/components/cards/recipe-card';
import { EmptyState } from '@/src/components/common/empty-state';

export default function MyRecipesPage() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { user, isAuthenticated } = useAppSelector((state) => state.auth);
  const { recipes, loading } = useAppSelector((state) => state.recipes);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/signin');
      return;
    }
    if (!user) {
      dispatch(fetchMeThunk());
    } else {
      dispatch(fetchRecipesThunk({ userId: user.id }));
    }
  }, [dispatch, isAuthenticated, user, router]);

  return (
    <Box>
      <Box className={styles.header}>
        <Box className={styles.titleGroup}>
          <MenuBookIcon color="primary" fontSize="large" />
          <Box>
            <Typography variant="h3" color="primary">
              My Recipes
            </Typography>
            <Typography variant="body1" color="textSecondary">
              Recipes you have created and shared.
            </Typography>
          </Box>
        </Box>
        <Button
          variant="contained"
          color="primary"
          startIcon={<AddIcon />}
          onClick={() => router.push('/recipes/create')}
        >
          Create New Recipe
        </Button>
      </Box>

      {loading ? (
        <Box className={styles.grid}>
          {Array.from({ length: 4 }).map((_, i) => (
            <RecipeCardSkeleton key={i} />
          ))}
        </Box>
      ) : recipes.length > 0 ? (
        <Box className={styles.grid}>
          {recipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </Box>
      ) : (
        <EmptyState
          icon={<MenuBookIcon sx={{ fontSize: 64 }} />}
          title="You Haven't Created Any Recipes Yet"
          description="Share your culinary creations with the community by creating your very first recipe."
          actionLabel="Create Recipe"
          onAction={() => router.push('/recipes/create')}
        />
      )}
    </Box>
  );
}
