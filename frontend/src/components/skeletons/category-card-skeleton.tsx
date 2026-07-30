import React from 'react';
import Box from '@mui/material/Box';
import Skeleton from '@mui/material/Skeleton';

export function CategoryCardSkeleton() {
  return (
    <Box
      sx={{
        backgroundColor: 'var(--mui-palette-background-paper)',
        borderRadius: 'var(--mui-shape-borderRadius)',
        border: '1px solid var(--mui-palette-divider)',
        overflow: 'hidden',
      }}
    >
      <Skeleton variant="rectangular" height={140} width="100%" animation="wave" />
      <Box sx={{ padding: 'calc(var(--mui-spacing) * 2)' }}>
        <Skeleton variant="text" width="70%" height={28} />
        <Skeleton variant="text" width="90%" height={20} />
      </Box>
    </Box>
  );
}
