'use client';

import React, { useEffect, useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import SearchIcon from '@mui/icons-material/Search';
import { useAppDispatch, useAppSelector } from '@/src/store/hooks';
import { fetchIngredientsThunk } from '@/src/features/ingredients/ingredient.action';
import styles from './ingredients.module.css';
import { IngredientCard } from '@/src/components/cards/ingredient-card';
import { EmptyState } from '@/src/components/common/empty-state';

export default function IngredientsPage() {
  const dispatch = useAppDispatch();
  const { ingredients, loading } = useAppSelector((state) => state.ingredients);
  const [search, setSearch] = useState('');

  useEffect(() => {
    dispatch(fetchIngredientsThunk());
  }, [dispatch]);

  const filteredIngredients = Array.isArray(ingredients)
    ? ingredients.filter((ing) => ing.name.toLowerCase().includes(search.toLowerCase()))
    : [];

  return (
    <Box>
      <Box className={styles.header}>
        <Typography variant="h3" color="primary" gutterBottom>
          Ingredients Directory
        </Typography>
        <Typography variant="body1" color="textSecondary" className={styles.subtitle}>
          Find recipes featuring your favorite ingredients.
        </Typography>

        <TextField
          placeholder="Filter ingredients..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className={styles.searchInput}
          size="small"
          slotProps={{
            input: {
              startAdornment: <SearchIcon sx={{ color: 'text.secondary', mr: 1 }} />,
            },
          }}
        />
      </Box>

      {filteredIngredients.length > 0 ? (
        <Box className={styles.grid}>
          {filteredIngredients.map((ing) => (
            <IngredientCard key={ing.id} ingredient={ing} />
          ))}
        </Box>
      ) : (
        <EmptyState
          title={loading ? 'Loading ingredients...' : 'No Ingredients Found'}
          description="Try typing a different ingredient name in the search box."
        />
      )}
    </Box>
  );
}
