import { notFound } from "next/navigation";
import Link from "next/link";
import { categorias } from "@/data/categorias";
import { produtos } from "@/data/produtos";
import Breadcrumb from "@/components/Breadcrumb";
import ProductCard from "@/components/ProductCard";
import Container from "@/components/Container";

interface PageProps {
  params: {
    id: string;
  };
}

export default function CategoriaPage({ params }: PageProps) {
  const categoria = categorias.find((c) => c.id === params.id);

  if (!categoria) {
    notFound();
  }

  const produtosCategoria = produtos.filter(
    (produto) => produto.categoria === categoria.id
  );

  const breadcrumbItems = [
    { label: "Início", href: "/" },
    { label: "Produtos", href: "/produtos" },
    { label: categoria.nome },
  ];

  return (
    <Container className="py-8">
      <Breadcrumb items={breadcrumbItems} />

      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          {categoria.nome}
        </h1>
        <p className="text-lg text-gray-600 mb-6">{categoria.descricao}</p>
        <Link
          href="/produtos"
          className="text-green-600 hover:text-green-800 font-semibold"
        >
          ← Voltar para todos os produtos
        </Link>
      </div>

      <div className="mb-4">
        <p className="text-gray-600">
          {produtosCategoria.length} produto{produtosCategoria.length !== 1 ? "s" : ""} nesta categoria
        </p>
      </div>

      {produtosCategoria.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {produtosCategoria.map((produto) => (
            <ProductCard key={produto.id} produto={produto} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 bg-white rounded-lg shadow">
          <p className="text-gray-600 text-lg">
            Nenhum produto encontrado nesta categoria.
          </p>
        </div>
      )}
    </Container>
  );
}



