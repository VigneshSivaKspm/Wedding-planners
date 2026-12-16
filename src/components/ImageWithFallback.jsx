import React, { useState } from 'react';

export function ImageWithFallback({
  src,
  fallbackSrc = '/assets/images/hero/indian-couple-hero.jpeg',
  alt,
  className = '',
  loading = 'lazy',
  fetchPriority,
  ...rest
}) {
  const [failedSrc, setFailedSrc] = useState(null);
  const resolvedSrc = failedSrc === src ? fallbackSrc : src;

  return (
    <img
      src={resolvedSrc}
      alt={alt}
      loading={loading}
      fetchPriority={fetchPriority}
      decoding="async"
      onError={() => {
        if (failedSrc !== src) {
          setFailedSrc(src);
        }
      }}
      className={className}
      {...rest}
    />
  );
}
