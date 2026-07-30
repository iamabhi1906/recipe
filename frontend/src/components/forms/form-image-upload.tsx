'use client';

import React from 'react';
import { Control, Controller, FieldValues, Path } from 'react-hook-form';
import FormControl from '@mui/material/FormControl';
import FormHelperText from '@mui/material/FormHelperText';
import FormLabel from '@mui/material/FormLabel';
import { UploadFolder } from '@/src/features/uploads/upload.types';
import { MultiImageUploader } from '../uploads/multi-image-uploader';
import { ImageUploader } from '../uploads/image-uploader';

interface FormImageUploadProps<TFieldValues extends FieldValues> {
  name: Path<TFieldValues>;
  control: Control<TFieldValues>;
  label: string;
  multiple?: boolean;
  folder?: UploadFolder;
}

export function FormImageUpload<TFieldValues extends FieldValues>({
  name,
  control,
  label,
  multiple = false,
  folder = UploadFolder.RECIPES,
}: FormImageUploadProps<TFieldValues>) {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field: { onChange, value }, fieldState: { error } }) => (
        <FormControl fullWidth error={!!error} margin="normal">
          <FormLabel sx={{ mb: 1, fontWeight: 600 }}>{label}</FormLabel>
          {multiple ? (
            <MultiImageUploader value={value || []} onChange={onChange} folder={folder} />
          ) : (
            <ImageUploader value={value || ''} onChange={onChange} folder={folder} />
          )}
          {error && <FormHelperText>{error.message}</FormHelperText>}
        </FormControl>
      )}
    />
  );
}
