import { apiClient } from './client';
import { UploadFolder } from '@/src/features/uploads/upload.types';

export const uploadsApi = {
  async uploadSingle(file: File, folder: UploadFolder = UploadFolder.TEMP): Promise<{ url: string }> {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('folder', folder);

    const response = await apiClient.post<{ url: string }>('/uploads/single', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  async uploadMultiple(files: File[], folder: UploadFolder = UploadFolder.TEMP): Promise<{ urls: string[] }> {
    const formData = new FormData();
    files.forEach((file) => formData.append('files', file));
    formData.append('folder', folder);

    const response = await apiClient.post<{ urls: string[] }>('/uploads/multiple', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  async deleteFile(filePath: string): Promise<void> {
    await apiClient.delete('/uploads', { data: { filePath } });
  },
};
