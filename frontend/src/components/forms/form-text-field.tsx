'use client';

import React from 'react';
import { Control, Controller, FieldValues, Path } from 'react-hook-form';
import TextField, { TextFieldProps } from '@mui/material/TextField';

interface FormTextFieldProps<TFieldValues extends FieldValues>
  extends Omit<TextFieldProps, 'name'> {
  name: Path<TFieldValues>;
  control: Control<TFieldValues>;
}

export function FormTextField<TFieldValues extends FieldValues>({
  name,
  control,
  label,
  ...rest
}: FormTextFieldProps<TFieldValues>) {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => (
        <TextField
          {...field}
          {...rest}
          onChange={(e) => {
            if (rest.type === 'number') {
              const val = e.target.value;
              field.onChange(val === '' ? '' : Number(val));
            } else {
              field.onChange(e);
            }
          }}
          label={label}
          error={!!error}
          helperText={error?.message || rest.helperText}
          fullWidth
          variant="outlined"
        />
      )}
    />
  );
}
