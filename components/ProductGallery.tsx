"use client";

import ProductImage from "./ProductImage";

interface ProductGalleryProps {
  imagens: string[];
  nome: string;
}

export default function ProductGallery({ imagens, nome }: ProductGalleryProps) {
  if (!imagens || imagens.length === 0) {
    return (
      <div className="aspect-square bg-gray-200 rounded-lg flex items-center justify-center">
        <span className="text-gray-400">Sem imagem disponível</span>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="aspect-square bg-gray-200 rounded-lg overflow-hidden">
        <ProductImage
          src={imagens[0]}
          alt={nome}
          className="w-full h-full object-cover"
          fallbackSrc="https://via.placeholder.com/600x600?text=Sem+Imagem"
        />
      </div>
      {imagens.length > 1 && (
        <div className="grid grid-cols-4 gap-2">
          {imagens.slice(1).map((imagem, index) => (
            <div
              key={index}
              className="aspect-square bg-gray-200 rounded-lg overflow-hidden"
            >
              <ProductImage
                src={imagem}
                alt={`${nome} ${index + 2}`}
                className="w-full h-full object-cover"
                fallbackSrc="https://via.placeholder.com/150x150?text=Sem+Imagem"
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}


