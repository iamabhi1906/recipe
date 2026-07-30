'use client';

import Box from '@mui/material/Box';
import { EmptyState } from '@/src/components/common/empty-state';

export default function NotFound() {
  return (
    <Box sx={{ p: 4, maxWidth: 600, mx: 'auto', mt: 8 }}>
      <EmptyState
        title="404 — Page Not Found"
        description="The page or recipe you are looking for does not exist or has been moved."
        actionLabel="Go Home"
        onAction={() => {
          if (typeof window !== 'undefined') window.location.href = '/';
        }}
      />
    </Box>
  );
}
