'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Avatar from '@mui/material/Avatar';
import IconButton from '@mui/material/IconButton';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import RestaurantMenuIcon from '@mui/icons-material/RestaurantMenu';
import FavoriteIcon from '@mui/icons-material/Favorite';
import AddIcon from '@mui/icons-material/Add';
import { useAppDispatch, useAppSelector } from '@/src/store/hooks';
import { fetchMeThunk, signOutThunk } from '@/src/features/auth/auth.action';
import styles from './app-header.module.css';

export function AppHeader() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { user, isAuthenticated } = useAppSelector((state) => state.auth);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  useEffect(() => {
    const token = localStorage.getItem('accessToken');
    if (token && !user) {
      dispatch(fetchMeThunk());
    }
  }, [dispatch, user]);

  const handleOpenMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleCloseMenu = () => {
    setAnchorEl(null);
  };

  const handleSignOut = () => {
    handleCloseMenu();
    dispatch(signOutThunk());
    router.push('/signin');
  };

  return (
    <Box component="header" className={styles.header}>
      <Box className={styles.container}>
        <Link href="/" className={styles.logoGroup}>
          <RestaurantMenuIcon fontSize="large" color="primary" />
          <Typography variant="h5" component="span" className={styles.logoText} color="primary">
            Recipe
          </Typography>
        </Link>

        <Box component="nav" className={styles.navLinks}>
          <Link href="/recipes" className={styles.navItem}>
            Explore Recipes
          </Link>
          <Link href="/categories" className={styles.navItem}>
            Categories
          </Link>
          <Link href="/ingredients" className={styles.navItem}>
            Ingredients
          </Link>
          {isAuthenticated && (
            <Link href="/my-recipes" className={styles.navItem}>
              My Recipes
            </Link>
          )}
        </Box>

        <Box className={styles.actions}>
          {isAuthenticated ? (
            <>
              <Button
                variant="contained"
                color="primary"
                startIcon={<AddIcon />}
                onClick={() => router.push('/recipes/create')}
              >
                Create Recipe
              </Button>
              <IconButton
                color="primary"
                onClick={() => router.push('/favorites')}
                aria-label="Favorites"
              >
                <FavoriteIcon />
              </IconButton>
              <IconButton onClick={handleOpenMenu} size="small">
                <Avatar alt={user?.name} src={user?.avatar}>
                  {user?.name?.charAt(0) || 'U'}
                </Avatar>
              </IconButton>
              <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleCloseMenu}
              >
                <MenuItem disabled>
                  <Typography variant="body2" color="textSecondary">
                    Signed in as {user?.email}
                  </Typography>
                </MenuItem>
                <MenuItem onClick={() => { handleCloseMenu(); router.push('/my-recipes'); }}>
                  My Recipes
                </MenuItem>
                <MenuItem onClick={() => { handleCloseMenu(); router.push('/favorites'); }}>
                  My Favorites
                </MenuItem>
                <MenuItem onClick={handleSignOut}>Sign Out</MenuItem>
              </Menu>
            </>
          ) : (
            <>
              <Button variant="outlined" color="primary" onClick={() => router.push('/signin')}>
                Sign In
              </Button>
              <Button variant="contained" color="primary" onClick={() => router.push('/signup')}>
                Sign Up
              </Button>
            </>
          )}
        </Box>
      </Box>
    </Box>
  );
}
