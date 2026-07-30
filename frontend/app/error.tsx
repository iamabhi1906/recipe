'use client';

import { ErrorState } from '@/src/components/common/error-state';
import Box from '@mui/material/Box';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <Box sx={{ p: 4, maxWidth: 600, mx: 'auto', mt: 8 }}>
      <ErrorState message={error.message || 'A critical error occurred.'} onRetry={reset} />
    </Box>
  );
}
