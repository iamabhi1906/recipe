import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import RestaurantMenuIcon from '@mui/icons-material/RestaurantMenu';
import styles from './app-footer.module.css';

export function AppFooter() {
  return (
    <Box component="footer" className={styles.footer}>
      <Box className={styles.container}>
        <Box className={styles.logoGroup}>
          <RestaurantMenuIcon color="primary" fontSize="medium" />
          <Typography variant="h6" color="primary" className={styles.logoText}>
            Recipe
          </Typography>
        </Box>
        <Typography variant="body2" className={styles.copyright}>
          © {new Date().getFullYear()} Recipe. Craft culinary masterpieces with delight.
        </Typography>
      </Box>
    </Box>
  );
}
