import React, { useState } from 'react';
import { Stethoscope } from 'lucide-react';

interface ClinicImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  style?: React.CSSProperties;
}

export const ClinicImage: React.FC<ClinicImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  containerClassName = '',
  style,
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#E6F4F1] to-slate-100 text-[#0F2942] p-6 text-center ${containerClassName} ${className}`}
        role="img"
        aria-label={alt}
      >
        <Stethoscope className="w-8 h-8 text-[#0D9488] mb-2" aria-hidden="true" />
        <span className="text-xs font-medium text-slate-600 max-w-[22ch]">{alt}</span>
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
      style={style}
      loading="lazy"
    />
  );
};
