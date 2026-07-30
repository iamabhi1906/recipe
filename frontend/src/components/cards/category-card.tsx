'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { Category } from '@/src/features/categories/category.types';
import styles from './category-card.module.css';

interface CategoryCardProps {
  category: Category;
}

export function CategoryCard({ category }: CategoryCardProps) {
  const router = useRouter();
  const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';
  const imgUrl = category.image
    ? (category.image.startsWith('http') ? category.image : `${API_URL}${category.image}`)
    : '/placeholder-category.jpg';

  return (
    <Box className={styles.card} onClick={() => router.push(`/recipes?categoryId=${category.id}`)}>
      <Box className={styles.imageBox}>
        <Box component="img" src={imgUrl} alt={category.name} className={styles.image} />
      </Box>
      <Box className={styles.content}>
        <Typography variant="h6" className={styles.name}>
          {category.name}
        </Typography>
        {category.description && (
          <Typography variant="body2" className={styles.description}>
            {category.description}
          </Typography>
        )}
      </Box>
    </Box>
  );
}
