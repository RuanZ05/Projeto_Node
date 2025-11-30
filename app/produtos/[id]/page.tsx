import { notFound } from "next/navigation";
import Link from "next/link";
import { produtos } from "@/data/produtos";
import { categorias } from "@/data/categorias";
import Breadcrumb from "@/components/Breadcrumb";
import Container from "@/components/Container";
import ProductGallery from "@/components/ProductGallery";

interface PageProps {
  params: {
    id: string;
  };
}

export default function ProdutoPage({ params }: PageProps) {
  const produto = produtos.find((p) => p.id === params.id);

  if (!produto) {
    notFound();
  }

  const categoria = categorias.find((c) => c.id === produto.categoria);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(price);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat("pt-BR", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    }).format(date);
  };

  const breadcrumbItems = [
    { label: "Início", href: "/" },
    { label: "Produtos", href: "/produtos" },
    { label: produto.nome },
  ];

  return (
    <Container className="py-8">
      <Breadcrumb items={breadcrumbItems} />

      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8">
          <div>
            <div className="mb-4">
              <ProductGallery imagens={produto.imagens} nome={produto.nome} />
            </div>
          </div>

          <div>
            <div className="mb-4">
              {categoria && (
                <Link
                  href={`/categorias/${categoria.id}`}
                  className="inline-block bg-green-100 text-green-800 px-3 py-1 rounded text-sm font-semibold hover:bg-green-200 transition"
                >
                  {categoria.nome}
                </Link>
              )}
            </div>

            <h1 className="text-4xl font-bold text-gray-800 mb-4">
              {produto.nome}
            </h1>

            <div className="mb-6">
              <p className="text-4xl font-bold text-green-600 mb-2">
                {formatPrice(produto.preco)}
              </p>
              <p className="text-gray-600">
                Estoque disponível: {produto.estoque} unidades
              </p>
            </div>

            <div className="mb-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-2">
                Descrição
              </h2>
              <p className="text-gray-700 leading-relaxed">{produto.descricao}</p>
            </div>

            <div className="mb-6 p-4 bg-gray-50 rounded-lg">
              <h3 className="font-semibold text-gray-800 mb-2">
                Informações do Produto
              </h3>
              <ul className="space-y-1 text-sm text-gray-600">
                <li>
                  <strong>ID:</strong> {produto.id}
                </li>
                <li>
                  <strong>Data de Lançamento:</strong> {formatDate(produto.dataLancamento)}
                </li>
                <li>
                  <strong>Categoria:</strong> {categoria?.nome || "N/A"}
                </li>
              </ul>
            </div>

            <div className="flex gap-4">
              <Link
                href="/produtos"
                className="px-6 py-3 bg-gray-200 text-gray-800 rounded-lg font-semibold hover:bg-gray-300 transition"
              >
                ← Voltar para Produtos
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Container>
  );
}


