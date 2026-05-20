'use client';

import Image, { type ImageProps } from 'next/image';
import { useState } from 'react';

const FALLBACK = '/logo_1.svg';

type SiteImageProps = Omit<ImageProps, 'src' | 'onError'> & {
  src: string;
};

/** Image locale avec repli si le fichier a été supprimé du dossier public */
export default function SiteImage({ src, alt, ...props }: SiteImageProps) {
  const [currentSrc, setCurrentSrc] = useState(src);

  return (
    <Image
      {...props}
      src={currentSrc}
      alt={alt}
      onError={() => {
        if (currentSrc !== FALLBACK) setCurrentSrc(FALLBACK);
      }}
    />
  );
}
