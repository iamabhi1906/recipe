'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Avatar from '@mui/material/Avatar';
import { Ingredient } from '@/src/features/ingredients/ingredient.types';
import styles from './ingredient-card.module.css';

interface IngredientCardProps {
  ingredient: Ingredient;
}

export function IngredientCard({ ingredient }: IngredientCardProps) {
  const router = useRouter();
  const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';
  const imgUrl = ingredient.image
    ? (ingredient.image.startsWith('http') ? ingredient.image : `${API_URL}${ingredient.image}`)
    : undefined;

  return (
    <Box className={styles.card} onClick={() => router.push(`/recipes?ingredientId=${ingredient.id}`)}>
      <Avatar src={imgUrl} alt={ingredient.name} className={styles.avatar}>
        {ingredient.name.charAt(0)}
      </Avatar>
      <Typography variant="body1" className={styles.name}>
        {ingredient.name}
      </Typography>
    </Box>
  );
}
