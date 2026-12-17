'use client';

import Image from 'next/image';
import { useState, type CSSProperties } from 'react';

type LoadingImageProps = {
  src: string;
  alt: string;
  className?: string;
  imageClassName?: string;
  sizes: string;
  width?: number;
  height?: number;
  loading?: 'eager' | 'lazy';
  preload?: boolean;
  style?: CSSProperties;
};

const LoadingImage = ({
  src,
  alt,
  className = '',
  imageClassName = '',
  sizes,
  width,
  height,
  loading = 'lazy',
  preload = false,
  style,
}: LoadingImageProps) => {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <div className={`loading-image ${className}`} style={style}>
      {!loaded && !failed && <span className="loading-image-skeleton" aria-hidden="true" />}
      {failed ? (
        <span className="loading-image-fallback" role="img" aria-label={`${alt} — image indisponible`}>
          Image indisponible
        </span>
      ) : (
        <Image
          src={src}
          alt={alt}
          draggable={false}
          {...(width && height ? { width, height } : { fill: true })}
          sizes={sizes}
          {...(preload ? { preload: true as const } : { loading })}
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`loading-image-content ${loaded ? 'is-loaded' : ''} ${imageClassName}`}
        />
      )}
    </div>
  );
};

export default LoadingImage;
