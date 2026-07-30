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
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import { useAppDispatch, useAppSelector } from '@/src/store/hooks';
import { signUpThunk } from '@/src/features/auth/auth.action';
import { clearAuthError } from '@/src/features/auth/auth.slice';
import styles from '../auth-layout.module.css';
import { FormTextField } from '@/src/components/forms/form-text-field';
import { FormPasswordField } from '@/src/components/forms/form-password-field';

const signUpSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

type FormValues = z.infer<typeof signUpSchema>;

export default function SignUpPage() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { loading, error } = useAppSelector((state) => state.auth);

  const { control, handleSubmit } = useForm<FormValues>({
    resolver: zodResolver(signUpSchema),
    defaultValues: { name: '', email: '', password: '' },
  });

  const onSubmit = async (data: FormValues) => {
    dispatch(clearAuthError());
    const result = await dispatch(signUpThunk(data));
    if (signUpThunk.fulfilled.match(result)) {
      router.push(`/verify-otp?email=${encodeURIComponent(data.email)}`);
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
            Create an account to save & publish recipes
          </Typography>
        </Box>

        {error && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {error}
          </Alert>
        )}

        <Box component="form" onSubmit={handleSubmit(onSubmit)}>
          <FormTextField name="name" control={control} label="Full Name" sx={{ mb: 2.5 }} />
          <FormTextField name="email" control={control} label="Email Address" sx={{ mb: 2.5 }} />
          <FormPasswordField name="password" control={control} label="Password" sx={{ mb: 3 }} />

          <Button
            type="submit"
            variant="contained"
            color="primary"
            size="large"
            fullWidth
            startIcon={<PersonAddIcon />}
            disabled={loading}
            sx={{ py: 1.5, mb: 3 }}
          >
            {loading ? 'Creating Account...' : 'Sign Up'}
          </Button>

          <Typography variant="body2" className={styles.footerText} color="textSecondary">
            Already have an account?{' '}
            <Typography component={Link} href="/signin" color="primary" className={styles.link}>
              Sign In
            </Typography>
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}
