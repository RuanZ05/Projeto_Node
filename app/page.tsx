import Link from "next/link";
import Container from "@/components/Container";
import ProductCard from "@/components/ProductCard";
import PostCard from "@/components/PostCard";
import { produtos } from "@/data/produtos";
import { posts } from "@/data/posts";

export default function Home() {
  const produtosRecentes = produtos
    .sort((a, b) => new Date(b.dataLancamento).getTime() - new Date(a.dataLancamento).getTime())
    .slice(0, 3);

  const postsRecentes = posts
    .sort((a, b) => new Date(b.dataPublicacao).getTime() - new Date(a.dataPublicacao).getTime())
    .slice(0, 3);

  return (
    <Container className="py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          Bem-vindo ao Projeto Ruan
        </h1>
        <p className="text-xl text-gray-600">
          Explore nossos produtos e descubra artigos interessantes
        </p>
      </div>

      <section className="mb-16">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold text-gray-800">Produtos Recentes</h2>
          <Link
            href="/produtos"
            className="text-green-600 hover:text-green-800 font-semibold transition"
          >
            Ver todos →
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {produtosRecentes.map((produto) => (
            <ProductCard key={produto.id} produto={produto} />
          ))}
        </div>
      </section>

      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold text-gray-800">Artigos Recentes</h2>
          <Link
            href="/blog"
            className="text-green-600 hover:text-green-800 font-semibold transition"
          >
            Ver todos →
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {postsRecentes.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </section>
    </Container>
  );
}



