'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import WhatshotIcon from '@mui/icons-material/Whatshot';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import CategoryIcon from '@mui/icons-material/Category';
import { useAppDispatch, useAppSelector } from '@/src/store/hooks';
import { fetchCategoriesThunk } from '@/src/features/categories/category.action';
import {
  fetchPopularRecipesThunk,
  fetchTrendingRecipesThunk,
} from '@/src/features/recipes/recipe.action';
import styles from '@/src/components/home/home-sections.module.css';
import { HeroSection } from '@/src/components/home/hero-section';
import { RecipeCard } from '@/src/components/cards/recipe-card';
import { RecipeCardSkeleton } from '@/src/components/skeletons/recipe-card-skeleton';
import { CategoryCard } from '@/src/components/cards/category-card';
import { CategoryCardSkeleton } from '@/src/components/skeletons/category-card-skeleton';

export default function HomePage() {
  const dispatch = useAppDispatch();
  const { trendingRecipes, popularRecipes } = useAppSelector((state) => state.recipes);
  const { categories } = useAppSelector((state) => state.categories);

  useEffect(() => {
    dispatch(fetchTrendingRecipesThunk(4));
    dispatch(fetchPopularRecipesThunk(4));
    dispatch(fetchCategoriesThunk());
  }, [dispatch]);

  return (
    <Box>
      <HeroSection />
      <Box className={styles.sectionBox}>
        <Box className={styles.sectionHeader}>
          <Box className={styles.headerGroup}>
            <WhatshotIcon color="error" fontSize="large" />
            <Typography variant="h4">
              Trending Recipes
            </Typography>
          </Box>
          <Button component={Link} href="/recipes?sort=popular" endIcon={<ArrowForwardIcon />}>
            View All
          </Button>
        </Box>
        <Box className={styles.grid}>
          {trendingRecipes.length > 0
            ? trendingRecipes.map((recipe) => (
                <RecipeCard key={recipe.id} recipe={recipe} />
              ))
            : Array.from({ length: 4 }).map((_, i) => <RecipeCardSkeleton key={i} />)}
        </Box>
      </Box>
      <Box className={styles.sectionBox}>
        <Box className={styles.sectionHeader}>
          <Box className={styles.headerGroup}>
            <CategoryIcon color="primary" fontSize="large" />
            <Typography variant="h4">
              Explore Categories
            </Typography>
          </Box>
          <Button component={Link} href="/categories" endIcon={<ArrowForwardIcon />}>
            All Categories
          </Button>
        </Box>
        <Box className={styles.grid}>
          {categories.length > 0
            ? categories.slice(0, 4).map((cat) => (
                <CategoryCard key={cat.id} category={cat} />
              ))
            : Array.from({ length: 4 }).map((_, i) => <CategoryCardSkeleton key={i} />)}
        </Box>
      </Box>
      <Box className={styles.sectionBox}>
        <Box className={styles.sectionHeader}>
          <Box className={styles.headerGroup}>
            <TrendingUpIcon color="primary" fontSize="large" />
            <Typography variant="h4">
              Most Popular
            </Typography>
          </Box>
          <Button component={Link} href="/recipes?sort=popular" endIcon={<ArrowForwardIcon />}>
            See Popular
          </Button>
        </Box>
        <Box className={styles.grid}>
          {popularRecipes.length > 0
            ? popularRecipes.map((recipe) => (
                <RecipeCard key={recipe.id} recipe={recipe} />
              ))
            : Array.from({ length: 4 }).map((_, i) => <RecipeCardSkeleton key={i} />)}
        </Box>
      </Box>
    </Box>
  );
}
