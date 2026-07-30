'use client';

import React, { useState, useEffect } from 'react';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Alert from '@mui/material/Alert';
import CircularProgress from '@mui/material/CircularProgress';
import { ImageUploader } from '@/src/components/uploads/image-uploader';
import { UploadFolder } from '@/src/features/uploads/upload.types';
import { ingredientsApi } from '@/src/api/ingredients.api';
import { Ingredient } from '@/src/features/ingredients/ingredient.types';

interface CreateIngredientDialogProps {
  open: boolean;
  initialName?: string;
  onClose: () => void;
  onSuccess: (ingredient: Ingredient) => void;
}

export function CreateIngredientDialog({
  open,
  initialName = '',
  onClose,
  onSuccess,
}: CreateIngredientDialogProps) {
  const [name, setName] = useState(initialName);
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      setName(initialName);
      setDescription('');
      setImage('');
      setError(null);
    }
  }, [open, initialName]);

  const formatImageUrl = (url: string | undefined) => {
    if (!url || !url.trim()) return undefined;
    const trimmed = url.trim();
    if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
      return trimmed;
    }
    const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5050';
    return `${baseUrl.replace(/\/$/, '')}/${trimmed.replace(/^\//, '')}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();

    if (trimmedName.length < 2) {
      setError('Ingredient name must be at least 2 characters.');
      return;
    }
    if (description && description.trim().length < 3) {
      setError('Description must be at least 3 characters if provided.');
      return;
    }

    setLoading(true);
    setError(null);

    const formattedImage = formatImageUrl(image);

    try {
      const created = await ingredientsApi.create({
        name: trimmedName,
        description: description.trim() || undefined,
        image: formattedImage,
      });
      onSuccess(created);
      onClose();
    } catch (err: any) {
      // If already present (409 Conflict), reuse existing ingredient!
      const msg = err.response?.data?.message;
      const errorStr = Array.isArray(msg) ? msg.join(', ') : msg || err.message;

      if (err.response?.status === 409 || errorStr.toLowerCase().includes('already exists')) {
        // Search backend to reuse existing ingredient
        try {
          const existingList = await ingredientsApi.getAll(trimmedName);
          const found = existingList.find(
            (i) => i.name.toLowerCase() === trimmedName.toLowerCase(),
          );
          if (found) {
            onSuccess(found);
            onClose();
            return;
          }
        } catch {
          // Fallthrough to error
        }
      }

      setError(errorStr || 'Failed to create ingredient');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle sx={{ pb: 1 }}>
        <Typography variant="h5" component="div" sx={{ fontWeight: 600 }} color="primary">
          Add New Ingredient
        </Typography>
        <Typography variant="body2" color="textSecondary">
          Specify details to create a new ingredient or reuse an existing one.
        </Typography>
      </DialogTitle>

      <Box component="form" onSubmit={handleSubmit}>
        <DialogContent dividers sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
          {error && (
            <Alert severity="error" onClose={() => setError(null)}>
              {error}
            </Alert>
          )}

          <TextField
            label="Ingredient Name *"
            value={name}
            onChange={(e) => setName(e.target.value)}
            fullWidth
            required
            placeholder="e.g. Extra Virgin Olive Oil"
            helperText="Name must be between 2 and 100 characters"
          />

          <TextField
            label="Description (Optional)"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            fullWidth
            multiline
            rows={3}
            placeholder="Brief description, notes or nutritional facts..."
            helperText="At least 3 characters if provided"
          />

          <Box>
            <Typography variant="subtitle2" gutterBottom color="textSecondary">
              Ingredient Image (Optional)
            </Typography>
            <ImageUploader
              value={image}
              onChange={setImage}
              folder={UploadFolder.INGREDIENTS}
              label="Click or drag to upload ingredient image"
            />
          </Box>
        </DialogContent>

        <DialogActions sx={{ px: 3, py: 2 }}>
          <Button onClick={onClose} disabled={loading} color="inherit">
            Cancel
          </Button>
          <Button
            type="submit"
            variant="contained"
            color="primary"
            disabled={loading || name.trim().length < 2}
            startIcon={loading ? <CircularProgress size={18} color="inherit" /> : null}
          >
            {loading ? 'Saving...' : 'Add Ingredient'}
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
}
