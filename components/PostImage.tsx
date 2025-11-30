"use client";

interface PostImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackSrc?: string;
}

export default function PostImage({ 
  src, 
  alt, 
  className = "", 
  fallbackSrc = "https://via.placeholder.com/400x250?text=Sem+Imagem" 
}: PostImageProps) {
  const handleError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    (e.target as HTMLImageElement).src = fallbackSrc;
  };

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={handleError}
    />
  );
}


