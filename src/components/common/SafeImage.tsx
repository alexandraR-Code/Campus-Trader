import React, { useState } from 'react';
import { TrendingUp } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className="w-full h-full bg-gradient-to-br from-[#0B1F3A] via-[#132F54] to-[#047857]/80 flex flex-col items-center justify-center p-6 text-center text-white"
        role="img"
        aria-label={alt}
      >
        <TrendingUp className="w-8 h-8 text-[#F5B700] mb-2" strokeWidth={1.75} />
        <span className="font-display text-sm font-medium text-white/90">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
