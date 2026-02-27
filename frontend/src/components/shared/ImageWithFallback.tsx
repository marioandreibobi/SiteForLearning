'use client';

import React, { useState } from 'react';
import Image, { ImageProps } from 'next/image';
import { Package } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ImageWithFallbackProps extends Omit<ImageProps, 'onError'> {
  fallbackClassName?: string;
}

export function ImageWithFallback({
  src,
  alt,
  className,
  fallbackClassName,
  ...props
}: ImageWithFallbackProps) {
  const [hasError, setHasError] = useState(false);

  // Next.js Image requires src to start with "/" or be an absolute URL
  const isValidSrc =
    typeof src === 'string'
      ? src.startsWith('/') || src.startsWith('http://') || src.startsWith('https://')
      : true; // StaticImport is always valid

  if (hasError || !src || !isValidSrc) {
    return (
      <div
        className={cn(
          'flex items-center justify-center bg-slate-100',
          fallbackClassName || className,
        )}
        role="img"
        aria-label={alt}
      >
        <Package className="h-8 w-8 text-slate-300" />
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      className={className}
      onError={() => setHasError(true)}
      {...props}
    />
  );
}
