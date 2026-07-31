'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import Chip from '@mui/material/Chip';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import RestaurantIcon from '@mui/icons-material/Restaurant';
import { Recipe } from '@/src/features/recipes/recipe.types';
import { useAppDispatch, useAppSelector } from '@/src/store/hooks';
import { toggleFavoriteThunk } from '@/src/features/favorites/favorite.action';
import styles from './recipe-card.module.css';

interface RecipeCardProps {
  recipe: Recipe;
}

export function RecipeCard({ recipe }: RecipeCardProps) {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { isAuthenticated } = useAppSelector((state) => state.auth);
  const isFavorite = useAppSelector(
    (state) => !!state.favorites.isFavoriteMap[recipe.id],
  );

  const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5050';
  const mainImage = recipe.images?.[0]
    ? (recipe.images[0].startsWith('http')
        ? recipe.images[0]
        : `${API_URL}${recipe.images[0]}`)
    : '/placeholder-recipe.jpg';

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    if (!isAuthenticated) {
      router.push('/signin');
      return;
    }
    dispatch(toggleFavoriteThunk({ recipeId: recipe.id, currentlyFavorite: isFavorite }));
  };

  return (
    <Box
      className={styles.card}
      onClick={() => router.push(`/recipes/${recipe.slug || recipe.id}`)}
    >
      <Box className={styles.imageBox}>
        <Box component="img" src={mainImage} alt={recipe.title} className={styles.image} />
        <IconButton
          className={styles.favoriteButton}
          onClick={handleFavoriteClick}
          aria-label="Toggle Favorite"
          size="small"
        >
          {isFavorite ? <FavoriteIcon color="error" /> : <FavoriteBorderIcon />}
        </IconButton>
      </Box>

      <Box className={styles.content}>
        <Box className={styles.categoriesRow}>
          {recipe.categories?.slice(0, 2).map((cat) => (
            <Chip key={cat.id} label={cat.name} size="small" color="primary" variant="outlined" />
          ))}
        </Box>

        <Typography variant="h6" className={styles.title}>
          {recipe.title}
        </Typography>

        <Typography
          variant="body2"
          className={styles.description}
          dangerouslySetInnerHTML={{ __html: recipe.description }}
        />

        <Box className={styles.metaRow}>
          <Box className={styles.metaItem}>
            <AccessTimeIcon fontSize="small" />
            <span>{recipe.prepTime + recipe.cookTime} mins</span>
          </Box>
          <Box className={styles.metaItem}>
            <RestaurantIcon fontSize="small" />
            <span>{recipe.servings} servings</span>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
