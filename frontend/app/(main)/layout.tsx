import React from 'react';
import Box from '@mui/material/Box';
import styles from './main-layout.module.css';
import { AppHeader } from '@/src/components/common/app-header';
import { AppFooter } from '@/src/components/common/app-footer';

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Box className={styles.wrapper}>
      <AppHeader />
      <Box component="main" className={styles.mainContent}>
        {children}
      </Box>
      <AppFooter />
    </Box>
  );
}
