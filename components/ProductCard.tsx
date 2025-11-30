import Link from "next/link";
import { Produto } from "@/types/produto";
import ProductImage from "./ProductImage";

interface ProductCardProps {
  produto: Produto;
}

export default function ProductCard({ produto }: ProductCardProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(price);
  };

  return (
    <Link href={`/produtos/${produto.id}`}>
      <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 h-full flex flex-col">
        <div className="h-48 bg-gray-200 flex items-center justify-center">
          {produto.imagens && produto.imagens.length > 0 ? (
            <ProductImage
              src={produto.imagens[0]}
              alt={produto.nome}
              className="w-full h-full object-cover"
            />
          ) : (
            <span className="text-gray-400">Sem imagem</span>
          )}
        </div>
        <div className="p-4 flex flex-col flex-grow">
          <h3 className="text-xl font-bold mb-2 text-gray-800">{produto.nome}</h3>
          <p className="text-gray-600 text-sm mb-4 line-clamp-2 flex-grow">
            {produto.descricao}
          </p>
          <div className="mt-auto">
            <p className="text-2xl font-bold text-green-600 mb-2">
              {formatPrice(produto.preco)}
            </p>
            <span className="text-sm text-gray-500">
              Estoque: {produto.estoque} unidades
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}


