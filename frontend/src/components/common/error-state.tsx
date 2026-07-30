import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import ErrorIcon from '@mui/icons-material/Error';
import RefreshIcon from '@mui/icons-material/Refresh';
import styles from './error-state.module.css';

interface ErrorStateProps {
  message?: string;
  onRetry?: () => void;
}

export function ErrorState({
  message = 'An unexpected error occurred. Please try again.',
  onRetry,
}: ErrorStateProps) {
  return (
    <Box className={styles.container}>
      <ErrorIcon sx={{ fontSize: 56 }} className={styles.icon} />
      <Typography variant="h6" className={styles.title} gutterBottom>
        Something went wrong
      </Typography>
      <Typography variant="body1" className={styles.message}>
        {message}
      </Typography>
      {onRetry && (
        <Button variant="outlined" color="error" startIcon={<RefreshIcon />} onClick={onRetry}>
          Retry
        </Button>
      )}
    </Box>
  );
}
