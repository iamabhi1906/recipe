'use client';

import React from 'react';
import { Control, Controller, FieldValues, Path } from 'react-hook-form';
import Autocomplete from '@mui/material/Autocomplete';
import TextField from '@mui/material/TextField';

export interface AutocompleteOption {
  id: string;
  name: string;
}

interface FormAutocompleteProps<TFieldValues extends FieldValues> {
  name: Path<TFieldValues>;
  control: Control<TFieldValues>;
  label: string;
  options: AutocompleteOption[];
}

export function FormAutocomplete<TFieldValues extends FieldValues>({
  name,
  control,
  label,
  options,
}: FormAutocompleteProps<TFieldValues>) {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field: { onChange, value }, fieldState: { error } }) => {
        const selectedValues: string[] = Array.isArray(value) ? value : [];

        return (
          <Autocomplete
            multiple
            options={options}
            getOptionLabel={(option) => option.name}
            value={options.filter((opt) => selectedValues.includes(opt.id))}
            onChange={(_, newValue) => {
              onChange(newValue.map((item) => item.id));
            }}
            renderInput={(params) => (
              <TextField
                {...params}
                label={label}
                error={!!error}
                helperText={error?.message}
                fullWidth
              />
            )}
          />
        );
      }}
    />
  );
}
