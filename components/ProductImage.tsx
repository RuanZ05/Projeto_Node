"use client";

interface ProductImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackSrc?: string;
}

export default function ProductImage({ 
  src, 
  alt, 
  className = "", 
  fallbackSrc = "https://via.placeholder.com/300x200?text=Sem+Imagem" 
}: ProductImageProps) {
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


