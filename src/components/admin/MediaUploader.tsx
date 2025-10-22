'use client';

import { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { PhotoIcon, XMarkIcon } from '@heroicons/react/24/outline';
import { mediaApi } from '@/lib/api';
import Button from '@/components/ui/Button';

interface MediaUploaderProps {
  onUpload: (url: string) => void;
  acceptedFileTypes?: string[];
  maxSize?: number;
}

export default function MediaUploader({
  onUpload,
  acceptedFileTypes = ['image/*', 'video/*'],
  maxSize = 10485760, // 10MB
}: MediaUploaderProps) {
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const onDrop = useCallback(
    async (acceptedFiles: File[]) => {
      if (acceptedFiles.length === 0) return;

      const file = acceptedFiles[0];
      setError(null);

      // Create preview
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (e) => setPreview(e.target?.result as string);
        reader.readAsDataURL(file);
      }

      // Upload file
      setUploading(true);
      try {
        const formData = new FormData();
        formData.append('file', file);

        const response = await mediaApi.upload(formData);
        onUpload(response.data.url);
      } catch (err: any) {
        setError(err.response?.data?.message || 'Greška pri učitavanju datoteke');
        setPreview(null);
      } finally {
        setUploading(false);
      }
    },
    [onUpload]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: acceptedFileTypes.reduce((acc, type) => ({ ...acc, [type]: [] }), {}),
    maxSize,
    multiple: false,
  });

  const clearPreview = () => {
    setPreview(null);
    setError(null);
  };

  return (
    <div className="space-y-4">
      {!preview ? (
        <div
          {...getRootProps()}
          className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors ${
            isDragActive
              ? 'border-primary-500 bg-primary-50'
              : 'border-gray-300 hover:border-primary-400'
          }`}
        >
          <input {...getInputProps()} />
          <PhotoIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          {isDragActive ? (
            <p className="text-primary-600 font-medium">Ispustite datoteku ovdje...</p>
          ) : (
            <div>
              <p className="text-gray-900 font-medium mb-1">
                Kliknite ili povucite datoteku ovdje
              </p>
              <p className="text-sm text-gray-500">
                Podržani formati: slike i videa (max {maxSize / 1048576}MB)
              </p>
            </div>
          )}
        </div>
      ) : (
        <div className="relative">
          <img
            src={preview}
            alt="Preview"
            className="w-full h-64 object-cover rounded-xl"
          />
          <button
            onClick={clearPreview}
            className="absolute top-2 right-2 p-2 bg-white rounded-full shadow-lg hover:bg-gray-100"
          >
            <XMarkIcon className="h-5 w-5 text-gray-600" />
          </button>
        </div>
      )}

      {uploading && (
        <div className="text-center py-4">
          <div className="spinner mx-auto mb-2" />
          <p className="text-sm text-gray-600">Učitavanje...</p>
        </div>
      )}

      {error && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-800 text-sm">
          {error}
        </div>
      )}
    </div>
  );
}
