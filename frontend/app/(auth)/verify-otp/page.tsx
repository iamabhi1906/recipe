'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Alert from '@mui/material/Alert';
import MarkEmailReadIcon from '@mui/icons-material/MarkEmailRead';
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';
import RefreshIcon from '@mui/icons-material/Refresh';
import { useAppDispatch, useAppSelector } from '@/src/store/hooks';
import { verifyOtpThunk, resendOtpThunk } from '@/src/features/auth/auth.action';
import { clearAuthError, clearOtpStatus } from '@/src/features/auth/auth.slice';
import styles from '../auth-layout.module.css';
import { FormTextField } from '@/src/components/forms/form-text-field';

const verifyOtpSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  otp: z
    .string()
    .length(6, 'OTP must be exactly 6 digits')
    .regex(/^\d+$/, 'OTP must contain only numbers'),
});

type FormValues = z.infer<typeof verifyOtpSchema>;

function VerifyOtpContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialEmail = searchParams.get('email') || '';
  const dispatch = useAppDispatch();
  const { otpLoading, otpSuccess, error } = useAppSelector((state) => state.auth);

  const [resendTimer, setResendTimer] = useState(0);

  const { control, handleSubmit, watch, setValue } = useForm<FormValues>({
    resolver: zodResolver(verifyOtpSchema),
    defaultValues: {
      email: initialEmail,
      otp: '',
    },
  });

  const emailValue = watch('email');

  useEffect(() => {
    if (initialEmail) {
      setValue('email', initialEmail);
    }
  }, [initialEmail, setValue]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (resendTimer > 0) {
      interval = setInterval(() => {
        setResendTimer((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [resendTimer]);

  const onSubmit = async (data: FormValues) => {
    dispatch(clearAuthError());
    dispatch(clearOtpStatus());
    const result = await dispatch(verifyOtpThunk(data));
    if (verifyOtpThunk.fulfilled.match(result)) {
      setTimeout(() => {
        router.push('/signin');
      }, 1500);
    }
  };

  const handleResend = async () => {
    if (!emailValue || resendTimer > 0) return;
    dispatch(clearAuthError());
    dispatch(clearOtpStatus());
    const result = await dispatch(resendOtpThunk(emailValue));
    if (resendOtpThunk.fulfilled.match(result)) {
      setResendTimer(60);
    }
  };

  return (
    <Box className={styles.authWrapper}>
      <Box className={styles.authCard}>
        <Box className={styles.logoGroup}>
          <MarkEmailReadIcon fontSize="large" color="primary" />
          <Typography variant="h4" className={styles.title} color="primary">
            Verify Email
          </Typography>
          <Typography variant="body2" color="textSecondary">
            We sent a 6-digit verification code to your email
          </Typography>
        </Box>

        {error && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {error}
          </Alert>
        )}

        {otpSuccess && (
          <Alert severity="success" sx={{ mb: 3 }}>
            {otpSuccess}
          </Alert>
        )}

        <Box component="form" onSubmit={handleSubmit(onSubmit)}>
          <FormTextField
            name="email"
            control={control}
            label="Email Address"
            sx={{ mb: 2.5 }}
          />

          <FormTextField
            name="otp"
            control={control}
            label="6-Digit OTP Code"
            slotProps={{
              htmlInput: {
                maxLength: 6,
                style: { letterSpacing: '0.3rem', fontSize: '1.2rem', textAlign: 'center' },
              },
            }}
            sx={{ mb: 3 }}
          />

          <Button
            type="submit"
            variant="contained"
            color="primary"
            size="large"
            fullWidth
            startIcon={<VerifiedUserIcon />}
            disabled={otpLoading}
            sx={{ py: 1.5, mb: 2.5 }}
          >
            {otpLoading ? 'Verifying...' : 'Verify OTP'}
          </Button>

          <Button
            type="button"
            variant="outlined"
            color="primary"
            size="medium"
            fullWidth
            startIcon={<RefreshIcon />}
            disabled={otpLoading || resendTimer > 0 || !emailValue}
            onClick={handleResend}
            sx={{ mb: 3 }}
          >
            {resendTimer > 0 ? `Resend OTP in ${resendTimer}s` : 'Resend OTP'}
          </Button>

          <Typography variant="body2" className={styles.footerText} color="textSecondary">
            Back to{' '}
            <Typography component={Link} href="/signin" color="primary" className={styles.link}>
              Sign In
            </Typography>
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}

export default function VerifyOtpPage() {
  return (
    <Suspense fallback={<div>Loading verification...</div>}>
      <VerifyOtpContent />
    </Suspense>
  );
}
