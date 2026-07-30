'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { Control, Controller, FieldValues, Path } from 'react-hook-form';
import Autocomplete from '@mui/material/Autocomplete';
import TextField from '@mui/material/TextField';
import CircularProgress from '@mui/material/CircularProgress';
import { debounce } from '@/src/utils/debounce';
import { categoriesApi } from '@/src/api/categories.api';
import { Category } from '@/src/features/categories/category.types';

interface CategoryAutocompleteProps<TFieldValues extends FieldValues> {
  name: Path<TFieldValues>;
  control: Control<TFieldValues>;
  label?: string;
  initialCategories?: Category[];
}

export function CategoryAutocomplete<TFieldValues extends FieldValues>({
  name,
  control,
  label = 'Select Categories',
  initialCategories = [],
}: CategoryAutocompleteProps<TFieldValues>) {
  const [options, setOptions] = useState<Category[]>(initialCategories);
  const [loading, setLoading] = useState(false);
  const [inputValue, setInputValue] = useState('');

  const debouncedFetch = useMemo(
    () =>
      debounce(async (query: string) => {
        setLoading(true);
        try {
          const results = await categoriesApi.getAll(query);
          setOptions(results);
        } catch {
          setOptions([]);
        } finally {
          setLoading(false);
        }
      }, 300),
    [],
  );

  useEffect(() => {
    if (initialCategories.length > 0 && !inputValue) {
      setOptions(initialCategories);
    } else {
      debouncedFetch(inputValue);
    }
    return () => {
      debouncedFetch.cancel();
    };
  }, [inputValue, initialCategories, debouncedFetch]);

  return (
    <Controller
      name={name}
      control={control}
      render={({ field: { onChange, value }, fieldState: { error } }) => {
        const selectedIds: string[] = Array.isArray(value) ? value : [];
        const selectedOptions = options.filter((opt) => selectedIds.includes(String(opt.id)));

        return (
          <Autocomplete
            multiple
            openOnFocus
            options={options}
            loading={loading}
            getOptionLabel={(option) => option.name}
            value={selectedOptions}
            isOptionEqualToValue={(option, val) => String(option.id) === String(val.id)}
            onInputChange={(_, newInputValue) => {
              setInputValue(newInputValue);
            }}
            onChange={(_, newValue) => {
              onChange((newValue as Category[]).map((item) => String(item.id)));
            }}
            renderInput={(params) => {
              const { slotProps, ...restParams } = params;
              const inputSlotProps = (slotProps as any)?.input || (params as any).InputProps || {};
              return (
                <TextField
                  {...restParams}
                  label={label}
                  error={!!error}
                  helperText={error?.message}
                  fullWidth
                  slotProps={{
                    ...slotProps,
                    input: {
                      ...inputSlotProps,
                      endAdornment: (
                        <React.Fragment>
                          {loading ? <CircularProgress color="inherit" size={18} /> : null}
                          {inputSlotProps.endAdornment}
                        </React.Fragment>
                      ),
                    },
                  }}
                />
              );
            }}
          />
        );
      }}
    />
  );
}
