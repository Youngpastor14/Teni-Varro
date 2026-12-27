import { useState } from 'react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  objectPosition?: string;
  zoom?: boolean;
  loading?: 'eager' | 'lazy';
  decoding?: 'async' | 'sync' | 'auto';
  fetchPriority?: 'high' | 'low' | 'auto';
}

export function SafeImage({
  src,
  alt,
  className = '',
  containerClassName = '',
  objectPosition,
  zoom = false,
  loading = 'lazy',
  decoding = 'async',
  fetchPriority,
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-[#EAE2D7] text-[#5B5750] p-6 text-center text-sm ${containerClassName}`}
      >
        <span className="max-w-xs font-serif text-lg text-[#222220]">{alt}</span>
      </div>
    );
  }

  if (zoom) {
    return (
      <div className={`overflow-hidden ${containerClassName || 'w-full h-full'}`}>
        <img
          src={src}
          alt={alt}
          loading={loading}
          decoding={decoding}
          fetchPriority={fetchPriority}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={className}
          style={{
            objectPosition: objectPosition || 'center',
            transformOrigin: objectPosition || 'center',
            scale: '1.45',
          }}
        />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding={decoding}
      fetchPriority={fetchPriority}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      style={objectPosition ? { objectPosition } : undefined}
    />
  );
}
