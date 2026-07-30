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

interface MultiImageUploaderProps {
  value?: string[];
  onChange: (urls: string[]) => void;
  folder?: UploadFolder;
}

export function MultiImageUploader({
  value = [],
  onChange,
  folder = UploadFolder.RECIPES,
}: MultiImageUploaderProps) {
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    setLoading(true);
    try {
      const res = await uploadsApi.uploadMultiple(files, folder);
      onChange([...value, ...res.urls]);
    } catch (err) {
      console.error('Failed to upload images', err);
    } finally {
      setLoading(false);
    }
  };

  const handleRemove = (index: number) => {
    const next = [...value];
    next.splice(index, 1);
    onChange(next);
  };

  return (
    <Box>
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/*"
        multiple
        style={{ display: 'none' }}
      />

      <Box className={styles.uploadContainer} onClick={() => fileInputRef.current?.click()}>
        {loading ? (
          <CircularProgress size={32} />
        ) : (
          <>
            <CloudUploadIcon color="primary" sx={{ fontSize: 40, mb: 1 }} />
            <Typography variant="body1" className={styles.uploadLabel}>
              Upload Recipe Gallery Images
            </Typography>
            <Typography variant="caption" color="textSecondary">
              Select multiple images (PNG, JPG, WEBP)
            </Typography>
          </>
        )}
      </Box>

      {value.length > 0 && (
        <Box className={styles.previewGrid}>
          {value.map((url, idx) => {
            const fullUrl = url.startsWith('http') ? url : `${API_URL}${url}`;
            return (
              <Box key={idx} className={styles.previewCard}>
                <Box component="img" src={fullUrl} alt={`Gallery ${idx}`} className={styles.previewImage} />
                <IconButton
                  className={styles.deleteButton}
                  onClick={() => handleRemove(idx)}
                  size="small"
                >
                  <DeleteIcon fontSize="small" />
                </IconButton>
              </Box>
            );
          })}
        </Box>
      )}
    </Box>
  );
}
