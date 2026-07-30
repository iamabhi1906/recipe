'use client';

import React, { useEffect } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { useAppDispatch, useAppSelector } from '@/src/store/hooks';
import { fetchCategoriesThunk } from '@/src/features/categories/category.action';
import styles from './categories.module.css';
import { CategoryCardSkeleton } from '@/src/components/skeletons/category-card-skeleton';
import { CategoryCard } from '@/src/components/cards/category-card';
import { EmptyState } from '@/src/components/common/empty-state';

export default function CategoriesPage() {
  const dispatch = useAppDispatch();
  const { categories, loading } = useAppSelector((state) => state.categories);

  useEffect(() => {
    dispatch(fetchCategoriesThunk());
  }, [dispatch]);

  return (
    <Box>
      <Box className={styles.header}>
        <Typography variant="h3" color="primary" gutterBottom>
          Recipe Categories
        </Typography>
        <Typography variant="body1" color="textSecondary">
          Browse dishes curated by cuisine, dietary preference, and meal type.
        </Typography>
      </Box>

      {loading ? (
        <Box className={styles.grid}>
          {Array.from({ length: 8 }).map((_, i) => (
            <CategoryCardSkeleton key={i} />
          ))}
        </Box>
      ) : categories.length > 0 ? (
        <Box className={styles.grid}>
          {categories.map((cat) => (
            <CategoryCard key={cat.id} category={cat} />
          ))}
        </Box>
      ) : (
        <EmptyState
          title="No Categories Available"
          description="Categories will appear here once created."
        />
      )}
    </Box>
  );
}
