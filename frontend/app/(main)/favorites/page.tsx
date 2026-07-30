'use client';

import  { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import FavoriteIcon from '@mui/icons-material/Favorite';
import { useAppDispatch, useAppSelector } from '@/src/store/hooks';
import { fetchMyFavoritesThunk } from '@/src/features/favorites/favorite.action';
import styles from './favorites.module.css';
import { RecipeCardSkeleton } from '@/src/components/skeletons/recipe-card-skeleton';
import { RecipeCard } from '@/src/components/cards/recipe-card';
import { EmptyState } from '@/src/components/common/empty-state';

export default function FavoritesPage() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { isAuthenticated } = useAppSelector((state) => state.auth);
  const { favorites, loading } = useAppSelector((state) => state.favorites);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/signin');
      return;
    }
    dispatch(fetchMyFavoritesThunk());
  }, [dispatch, isAuthenticated, router]);

  return (
    <Box>
      <Box className={styles.header}>
        <FavoriteIcon color="primary" fontSize="large" />
        <Typography variant="h3" color="primary">
          My Favorite Recipes
        </Typography>
      </Box>

      {loading ? (
        <Box className={styles.grid}>
          {Array.from({ length: 4 }).map((_, i) => (
            <RecipeCardSkeleton key={i} />
          ))}
        </Box>
      ) : favorites.length > 0 ? (
        <Box className={styles.grid}>
          {favorites.map((fav) => (
            <RecipeCard key={fav.id} recipe={fav.recipe} />
          ))}
        </Box>
      ) : (
        <EmptyState
          title="No Favorites Yet"
          description="Click the heart icon on any recipe card to save it to your personal favorites collection."
          actionLabel="Explore Recipes"
          onAction={() => router.push('/recipes')}
        />
      )}
    </Box>
  );
}
