import { useState, useCallback } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';

interface OptimizedImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackSrc?: string;
  placeholder?: string;
  loading?: 'lazy' | 'eager';
  width?: number;
  height?: number;
  onError?: () => void;
}

/**
 * Componente optimizado para imágenes con fallback automático
 * Usa Next.js Image para optimización automática
 */
export default function OptimizedImage({
  src,
  alt,
  className,
  fallbackSrc,
  placeholder = 'AL',
  loading = 'lazy',
  width = 100,
  height = 100,
  onError
}: OptimizedImageProps) {
  const [currentSrc, setCurrentSrc] = useState(src);
  const [hasError, setHasError] = useState(false);

  const handleError = useCallback(() => {
    if (currentSrc === src && fallbackSrc) {
      // Intentar con fallback
      setCurrentSrc(fallbackSrc);
    } else if (!hasError) {
      // Mostrar placeholder
      setHasError(true);
      onError?.();
    }
  }, [currentSrc, src, fallbackSrc, hasError, onError]);

  if (hasError) {
    return (
      <div
        className={cn(
          'flex items-center justify-center bg-gradient-to-br from-orange-400 to-red-500 rounded-full text-white font-bold',
          className
        )}
        role="img"
        aria-label={`Placeholder para ${alt}`}
      >
        {placeholder}
      </div>
    );
  }

  return (
    <Image
      src={currentSrc}
      alt={alt}
      className={cn('transition-opacity duration-300', className)}
      width={width}
      height={height}
      loading={loading}
      onError={handleError}
    />
  );
}
