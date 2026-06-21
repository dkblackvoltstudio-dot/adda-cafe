import React, { useState } from 'react';
import { cn } from '../utils';

export function ImageWithLoader({
  className,
  containerClassName,
  src,
  alt,
  ...props
}: React.ImgHTMLAttributes<HTMLImageElement> & { containerClassName?: string }) {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div className={cn("relative overflow-hidden", containerClassName)}>
      {!isLoaded && (
        <div className="absolute inset-0 bg-[#1a1a1a] animate-pulse" />
      )}
      <img
        src={src}
        alt={alt}
        {...props}
        className={cn(className, "transition-opacity duration-500", isLoaded ? "opacity-100" : "opacity-0")}
        onLoad={() => setIsLoaded(true)}
      />
    </div>
  );
}
