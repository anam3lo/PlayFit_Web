'use client';

import React, { useState } from 'react';

interface PlayFitImageProps {
  src: string;
  alt: string;
  className?: string;
  fallback?: React.ReactNode;
  maxHeight?: string;
}

export default function PlayFitImage({ 
  src, 
  alt, 
  className = '', 
  fallback,
  maxHeight = '150px'
}: PlayFitImageProps) {
  const [imageError, setImageError] = useState(false);

  const handleError = () => {
    setImageError(true);
  };

  if (imageError && fallback) {
    return <>{fallback}</>;
  }

  return (
    <img 
      src={src} 
      alt={alt} 
      className={`max-h-full max-w-full object-contain ${className}`}
      style={{
        width: 'auto',
        height: 'auto',
        maxHeight: maxHeight,
        maxWidth: '100%'
      }}
      onError={handleError}
    />
  );
}
