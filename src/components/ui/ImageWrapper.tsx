import React from 'react';
import { cn } from '@/lib/utils.ts';
import { BASE_URL } from '@/config/api.ts';

interface ImageWrapperProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  wrapperClassName?: string;
}

const ImageWrapper: React.FC<ImageWrapperProps> = ({
  src,
  alt = 'image',
  className,
  wrapperClassName,
  ...props
}) => {
  const baseUrl = `${BASE_URL}/files/`;
  const fullSrc = src ? `${baseUrl}${src}` : null;

  return (
    <div className={cn('relative w-full h-full', wrapperClassName)}>
      {fullSrc ? (
        <img
          src={fullSrc}
          alt={alt}
          className={cn('rounded-t-2xl object-cover h-full w-full', className)}
          {...props}
          onError={(e) => {
            (e.target as HTMLImageElement).src =
              'https://via.placeholder.com/150'; // Placeholder on error
          }}
        />
      ) : (
        <div className="rounded-t-2xl flex items-center justify-center w-full h-full bg-gray-300">
          <span className="text-gray-500 text-sm">No Image Available</span>
        </div>
      )}
    </div>
  );
};

export default ImageWrapper;
