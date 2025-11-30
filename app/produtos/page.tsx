"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { produtos } from "@/data/produtos";
import { categorias } from "@/data/categorias";
import ProductCard from "@/components/ProductCard";
import Breadcrumb from "@/components/Breadcrumb";
import Link from "next/link";

function ProdutosContent() {
  const searchParams = useSearchParams();
  const categoriaFiltro = searchParams.get("categoria");

  const produtosFiltrados = categoriaFiltro
    ? produtos.filter((produto) => produto.categoria === categoriaFiltro)
    : produtos;

  const categoriaAtual = categorias.find((cat) => cat.id === categoriaFiltro);

  const breadcrumbItems = [
    { label: "Início", href: "/" },
    { label: "Produtos", href: "/produtos" },
    ...(categoriaAtual ? [{ label: categoriaAtual.nome }] : []),
  ];

  return (
    <div>
      <Breadcrumb items={breadcrumbItems} />

      <div className="mb-6">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">
          Filtrar por Categoria
        </h2>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/produtos"
            className={`px-4 py-2 rounded-lg transition ${
              !categoriaFiltro
                ? "bg-green-600 text-white"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            Todos
          </Link>
          {categorias.map((categoria) => (
            <Link
              key={categoria.id}
              href={`/produtos?categoria=${categoria.id}`}
              className={`px-4 py-2 rounded-lg transition ${
                categoriaFiltro === categoria.id
                  ? "bg-green-600 text-white"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              {categoria.nome}
            </Link>
          ))}
        </div>
      </div>

      {categoriaAtual && (
        <div className="mb-6 p-4 bg-green-50 rounded-lg">
          <h3 className="text-lg font-semibold text-gray-800 mb-2">
            {categoriaAtual.nome}
          </h3>
          <p className="text-gray-600">{categoriaAtual.descricao}</p>
        </div>
      )}

      <div className="mb-4">
        <p className="text-gray-600">
          {produtosFiltrados.length} produto{produtosFiltrados.length !== 1 ? "s" : ""} encontrado{produtosFiltrados.length !== 1 ? "s" : ""}
        </p>
      </div>

      {produtosFiltrados.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {produtosFiltrados.map((produto) => (
            <ProductCard key={produto.id} produto={produto} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-gray-600 text-lg">
            Nenhum produto encontrado nesta categoria.
          </p>
          <Link
            href="/produtos"
            className="text-green-600 hover:text-green-800 font-semibold mt-4 inline-block"
          >
            Ver todos os produtos
          </Link>
        </div>
      )}
    </div>
  );
}

export default function ProdutosPage() {
  return (
    <Suspense fallback={<div className="text-center py-12">Carregando...</div>}>
      <ProdutosContent />
    </Suspense>
  );
}



