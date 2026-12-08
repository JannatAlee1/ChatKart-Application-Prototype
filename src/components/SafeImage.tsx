import React, { useState } from 'react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackIcon?: string;
  fallbackText?: string;
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackIcon = 'bakery_dining',
  fallbackText,
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    const initials =
      fallbackText ||
      alt
        .split(' ')
        .slice(0, 2)
        .map((w) => w[0])
        .join('')
        .toUpperCase();

    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-bakery-cream border border-bakery-beige text-bakery-cocoa font-label select-none ${className}`}
      >
        {fallbackIcon ? (
          <span className="material-symbols-outlined text-lg" aria-hidden="true">
            {fallbackIcon}
          </span>
        ) : (
          <span className="text-xs font-semibold">{initials}</span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
