import React from 'react';
import Box from '@mui/material/Box';
import Skeleton from '@mui/material/Skeleton';

export function RecipeCardSkeleton() {
  return (
    <Box
      sx={{
        backgroundColor: 'var(--mui-palette-background-paper)',
        borderRadius: 'var(--mui-shape-borderRadius)',
        border: '1px solid var(--mui-palette-divider)',
        overflow: 'hidden',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <Skeleton variant="rectangular" height={200} width="100%" animation="wave" />
      <Box sx={{ padding: 'calc(var(--mui-spacing) * 2)' }}>
        <Skeleton variant="rounded" width={80} height={24} sx={{ marginBottom: 1 }} />
        <Skeleton variant="text" width="90%" height={28} sx={{ marginBottom: 1 }} />
        <Skeleton variant="text" width="100%" height={20} />
        <Skeleton variant="text" width="60%" height={20} sx={{ marginBottom: 2 }} />
        <Skeleton variant="rectangular" height={20} width="100%" sx={{ marginTop: 'auto' }} />
      </Box>
    </Box>
  );
}
