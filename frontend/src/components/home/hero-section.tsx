'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import SearchIcon from '@mui/icons-material/Search';
import styles from './home-sections.module.css';

export function HeroSection() {
  const [search, setSearch] = useState('');
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (search.trim()) {
      router.push(`/recipes?search=${encodeURIComponent(search.trim())}`);
    }
  };

  return (
    <Box className={styles.hero}>
      <Box component="form" onSubmit={handleSearch} className={styles.searchBar}>
        <TextField
          placeholder="Search recipes, ingredients, dishes..."
          variant="standard"
          fullWidth
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          slotProps={{
            input: {
              disableUnderline: true,
              style: { paddingLeft: 12 },
            },
          }}
        />
        <Button variant="contained" color="primary" type="submit" startIcon={<SearchIcon />}>
          Search
        </Button>
      </Box>
    </Box>
  );
}
