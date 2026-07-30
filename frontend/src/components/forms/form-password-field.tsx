'use client';

import React, { useState } from 'react';
import { Control, Controller, FieldValues, Path } from 'react-hook-form';
import TextField, { TextFieldProps } from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import IconButton from '@mui/material/IconButton';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';

interface FormPasswordFieldProps<TFieldValues extends FieldValues>
  extends Omit<TextFieldProps, 'name' | 'type'> {
  name: Path<TFieldValues>;
  control: Control<TFieldValues>;
}

export function FormPasswordField<TFieldValues extends FieldValues>({
  name,
  control,
  label = 'Password',
  ...rest
}: FormPasswordFieldProps<TFieldValues>) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => (
        <TextField
          {...field}
          {...rest}
          type={showPassword ? 'text' : 'password'}
          label={label}
          error={!!error}
          helperText={error?.message || rest.helperText}
          fullWidth
          variant="outlined"
          slotProps={{
            input: {
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    aria-label="toggle password visibility"
                    onClick={() => setShowPassword(!showPassword)}
                    edge="end"
                  >
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            },
          }}
        />
      )}
    />
  );
}
