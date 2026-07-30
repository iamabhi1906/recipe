'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { Control, Controller, FieldValues, Path } from 'react-hook-form';
import Autocomplete, { createFilterOptions } from '@mui/material/Autocomplete';
import TextField from '@mui/material/TextField';
import CircularProgress from '@mui/material/CircularProgress';
import { debounce } from '@/src/utils/debounce';
import { ingredientsApi } from '@/src/api/ingredients.api';
import { CreateIngredientDialog } from '@/src/components/dialogs/create-ingredient-dialog';
import { Ingredient } from '@/src/features/ingredients/ingredient.types';

interface IngredientOption {
  id?: string | number;
  name: string;
  isNew?: boolean;
  slug?: string;
}

const filter = createFilterOptions<IngredientOption>();

interface IngredientAutocompleteProps<TFieldValues extends FieldValues> {
  name: Path<TFieldValues>;
  control: Control<TFieldValues>;
  label?: string;
}

export function IngredientAutocomplete<TFieldValues extends FieldValues>({
  name,
  control,
  label = 'Ingredient Name',
}: IngredientAutocompleteProps<TFieldValues>) {
  const [options, setOptions] = useState<IngredientOption[]>([]);
  const [loading, setLoading] = useState(false);
  const [inputValue, setInputValue] = useState('');
  
  // Dialog state
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogInitialName, setDialogInitialName] = useState('');

  const debouncedFetch = useMemo(
    () =>
      debounce(async (query: string) => {
        setLoading(true);
        try {
          const results = await ingredientsApi.getAll(query);
          const formatted: IngredientOption[] = results.map((item) => ({
            id: item.id,
            name: item.name,
            slug: item.slug,
          }));
          setOptions(formatted);
        } catch {
          setOptions([]);
        } finally {
          setLoading(false);
        }
      }, 300),
    [],
  );

  useEffect(() => {
    debouncedFetch(inputValue);
    return () => {
      debouncedFetch.cancel();
    };
  }, [inputValue, debouncedFetch]);

  return (
    <Controller
      name={name}
      control={control}
      render={({ field: { onChange, value }, fieldState: { error } }) => {
        const handleDialogSuccess = (ingredient: Ingredient) => {
          setOptions((prev) => {
            const exists = prev.some((opt) => opt.name.toLowerCase() === ingredient.name.toLowerCase());
            if (exists) return prev;
            return [...prev, { id: ingredient.id, name: ingredient.name, slug: ingredient.slug }];
          });
          setInputValue(ingredient.name);
          onChange(ingredient.name);
        };

        return (
          <>
            <Autocomplete
              freeSolo
              openOnFocus
              selectOnFocus
              clearOnBlur
              handleHomeEndKeys
              options={options}
              loading={loading}
              value={value || ''}
              onInputChange={(_, newInputValue) => {
                setInputValue(newInputValue);
                onChange(newInputValue);
              }}
              onChange={(_, newValue) => {
                if (typeof newValue === 'string') {
                  onChange(newValue);
                } else if (newValue && newValue.isNew) {
                  const cleanName = newValue.name.replace(/^Add "(.*)"$/, '$1').trim();
                  setDialogInitialName(cleanName);
                  setDialogOpen(true);
                } else if (newValue && newValue.name) {
                  onChange(newValue.name);
                } else {
                  onChange('');
                }
              }}
              filterOptions={(opts, params) => {
                const filtered = filter(opts, params);
                const { inputValue: searchInput } = params;
                const isExisting = opts.some(
                  (option) => option.name.toLowerCase() === searchInput.trim().toLowerCase(),
                );
                if (searchInput !== '' && !isExisting) {
                  filtered.push({
                    name: `Add "${searchInput}"`,
                    isNew: true,
                    slug: searchInput.toLowerCase().replace(/\s/g, '-'),
                  });
                }
                return filtered;
              }}
              getOptionLabel={(option) => {
                if (typeof option === 'string') {
                  return option;
                }
                return option.name;
              }}
              isOptionEqualToValue={(option, val) => {
                const valName = typeof val === 'string' ? val : val.name;
                return option.name.toLowerCase() === valName.toLowerCase();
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
                    size="small"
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

            <CreateIngredientDialog
              open={dialogOpen}
              initialName={dialogInitialName}
              onClose={() => setDialogOpen(false)}
              onSuccess={handleDialogSuccess}
            />
          </>
        );
      }}
    />
  );
}
