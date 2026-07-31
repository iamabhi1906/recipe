'use client';

import React, { useRef, useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import CircularProgress from '@mui/material/CircularProgress';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import DeleteIcon from '@mui/icons-material/Delete';
import IconButton from '@mui/material/IconButton';
import { uploadsApi } from '@/src/api/uploads.api';
import { UploadFolder } from '@/src/features/uploads/upload.types';
import styles from './image-uploader.module.css';

interface ImageUploaderProps {
  value?: string;
  onChange: (url: string) => void;
  folder?: UploadFolder;
  label?: string;
}

export function ImageUploader({
  value,
  onChange,
  folder = UploadFolder.RECIPES,
  label = 'Click or drag image to upload',
}: ImageUploaderProps) {
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5050';
  const fullUrl = value
    ? (value.startsWith('http') ? value : `${API_URL}${value}`)
    : '';

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setLoading(true);
    try {
      const res = await uploadsApi.uploadSingle(file, folder);
      onChange(res.url);
    } catch (err) {
      console.error('Failed to upload image', err);
    } finally {
      setLoading(false);
    }
  };

  const handleRemove = (e: React.MouseEvent) => {
    e.stopPropagation();
    onChange('');
  };

  return (
    <Box>
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/*"
        style={{ display: 'none' }}
      />

      {value ? (
        <Box className={styles.previewCard} style={{ height: 180 }}>
          <Box component="img" src={fullUrl} alt="Upload preview" className={styles.previewImage} />
          <IconButton className={styles.deleteButton} onClick={handleRemove} size="small">
            <DeleteIcon />
          </IconButton>
        </Box>
      ) : (
        <Box className={styles.uploadContainer} onClick={() => fileInputRef.current?.click()}>
          {loading ? (
            <CircularProgress size={32} />
          ) : (
            <>
              <CloudUploadIcon color="primary" sx={{ fontSize: 40, mb: 1 }} />
              <Typography variant="body1" className={styles.uploadLabel}>
                {label}
              </Typography>
              <Typography variant="caption" color="textSecondary">
                PNG, JPG, WEBP up to 5MB
              </Typography>
            </>
          )}
        </Box>
      )}
    </Box>
  );
}
