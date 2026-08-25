// src/components/shared/ProjectImage.tsx
'use client';

import { useState } from 'react';

interface ProjectImageProps {
  link: string;
  imageUrl?: string;
  title: string;
}

export default function ProjectImage({ link, imageUrl, title }: ProjectImageProps) {
  const [imageError, setImageError] = useState(false);

  const screenshotUrl = imageUrl || 
    `https://api.microlink.io/?url=${encodeURIComponent(link)}&screenshot=true&embed=screenshot.url`;

  if (imageError) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-cyan-500/10 to-blue-500/10">
        <div className="text-center">
          <div className="text-4xl mb-2">◆</div>
          <p className="text-sm text-gray-500">{title}</p>
        </div>
      </div>
    );
  }

  return (
    <img
      src={screenshotUrl}
      alt={title}
      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
      onError={() => setImageError(true)}
    />
  );
}