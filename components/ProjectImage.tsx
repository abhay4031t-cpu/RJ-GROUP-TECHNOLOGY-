'use client';

import React, { useState } from 'react';
import Image from 'next/image';

interface ProjectImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  priority?: boolean;
  aspectRatio?: string;
}

export function ProjectImage({
  src,
  alt,
  className = '',
  containerClassName = '',
  priority = false,
}: ProjectImageProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`relative w-full h-full bg-[#F5F8FC] overflow-hidden ${containerClassName}`}
    >
      {/* Loading Skeleton */}
      {!isLoaded && !hasError && (
        <div className="absolute inset-0 bg-gradient-to-r from-[#F0F4FA] via-[#E4EBF5] to-[#F0F4FA] animate-pulse" />
      )}

      {/* Optimized Image with Lazy Loading & Object-fit Cover */}
      <Image
        src={hasError ? '/projects/cl-fitness.jpg' : src}
        alt={alt}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
        loading={priority ? undefined : 'lazy'}
        priority={priority}
        referrerPolicy="no-referrer"
        onLoad={() => setIsLoaded(true)}
        onError={() => setHasError(true)}
        className={`object-cover object-center transition-all duration-700 ease-out ${
          isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
        } ${className}`}
      />
    </div>
  );
}
