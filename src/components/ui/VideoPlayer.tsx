'use client';

import { useState } from 'react';
import { getVideoEmbedUrl } from '@/lib/utils';
import { PlayIcon } from '@heroicons/react/24/solid';

interface VideoPlayerProps {
  url: string;
  title?: string;
  thumbnail?: string;
}

export default function VideoPlayer({ url, title, thumbnail }: VideoPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const embedUrl = getVideoEmbedUrl(url);

  if (!embedUrl) {
    return (
      <div className="aspect-video bg-gray-200 rounded-lg flex items-center justify-center">
        <p className="text-gray-500">Nevažeći video URL</p>
      </div>
    );
  }

  if (!isPlaying) {
    return (
      <button
        onClick={() => setIsPlaying(true)}
        className="relative aspect-video w-full rounded-lg overflow-hidden group"
      >
        {/* Thumbnail */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: thumbnail
              ? `url(${thumbnail})`
              : 'linear-gradient(to bottom right, #0ea5e9, #a855f7)',
          }}
        >
          <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors" />
        </div>

        {/* Play Button */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-20 h-20 bg-white/90 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
            <PlayIcon className="h-10 w-10 text-primary-600 ml-1" />
          </div>
        </div>

        {/* Title */}
        {title && (
          <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/70 to-transparent">
            <p className="text-white font-medium text-lg">{title}</p>
          </div>
        )}
      </button>
    );
  }

  return (
    <div className="aspect-video w-full rounded-lg overflow-hidden">
      <iframe
        src={`${embedUrl}?autoplay=1`}
        title={title || 'Video player'}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        className="w-full h-full"
      />
    </div>
  );
}
