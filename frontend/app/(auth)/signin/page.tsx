'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Alert from '@mui/material/Alert';
import RestaurantMenuIcon from '@mui/icons-material/RestaurantMenu';
import LoginIcon from '@mui/icons-material/Login';
import { useAppDispatch, useAppSelector } from '@/src/store/hooks';
import { signInThunk } from '@/src/features/auth/auth.action';
import { clearAuthError } from '@/src/features/auth/auth.slice';
import styles from '../auth-layout.module.css';
import { FormTextField } from '@/src/components/forms/form-text-field';
import { FormPasswordField } from '@/src/components/forms/form-password-field';

const signInSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

type FormValues = z.infer<typeof signInSchema>;

export default function SignInPage() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { loading, error } = useAppSelector((state) => state.auth);

  const { control, handleSubmit } = useForm<FormValues>({
    resolver: zodResolver(signInSchema),
    defaultValues: { email: '', password: '' },
  });

  const onSubmit = async (data: FormValues) => {
    dispatch(clearAuthError());
    const result = await dispatch(signInThunk(data));
    if (signInThunk.fulfilled.match(result)) {
      router.push('/');
    }
  };

  return (
    <Box className={styles.authWrapper}>
      <Box className={styles.authCard}>
        <Box className={styles.logoGroup}>
          <RestaurantMenuIcon fontSize="large" color="primary" />
          <Typography variant="h4" className={styles.title} color="primary">
            Recipe
          </Typography>
          <Typography variant="body2" color="textSecondary">
            Sign in to access your saved recipes & favorites
          </Typography>
        </Box>

        {error && (
          <Alert
            severity="error"
            sx={{ mb: 3 }}
            action={
              error.toLowerCase().includes('verified') ? (
                <Button
                  color="inherit"
                  size="small"
                  onClick={() => {
                    const emailInput = (document.querySelector('input[name="email"]') as HTMLInputElement)?.value;
                    router.push(`/verify-otp${emailInput ? `?email=${encodeURIComponent(emailInput)}` : ''}`);
                  }}
                >
                  Verify Now
                </Button>
              ) : undefined
            }
          >
            {error}
          </Alert>
        )}

        <Box component="form" onSubmit={handleSubmit(onSubmit)}>
          <FormTextField name="email" control={control} label="Email Address" sx={{ mb: 2.5 }} />
          <FormPasswordField name="password" control={control} label="Password" sx={{ mb: 3 }} />

          <Button
            type="submit"
            variant="contained"
            color="primary"
            size="large"
            fullWidth
            startIcon={<LoginIcon />}
            disabled={loading}
            sx={{ py: 1.5, mb: 3 }}
          >
            {loading ? 'Signing In...' : 'Sign In'}
          </Button>

          <Typography variant="body2" className={styles.footerText} color="textSecondary">
            Don&apos;t have an account?{' '}
            <Typography component={Link} href="/signup" color="primary" className={styles.link}>
              Sign Up
            </Typography>
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}
