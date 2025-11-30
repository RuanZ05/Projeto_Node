import { notFound } from "next/navigation";
import Link from "next/link";
import { posts } from "@/data/posts";
import Breadcrumb from "@/components/Breadcrumb";
import Container from "@/components/Container";
import PostImage from "@/components/PostImage";

interface PageProps {
  params: {
    id: string;
  };
}

export default function PostPage({ params }: PageProps) {
  const post = posts.find((p) => p.id === params.id);

  if (!post) {
    notFound();
  }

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
    { label: "Blog", href: "/blog" },
    { label: post.titulo },
  ];

  // Converte markdown simples para HTML básico
  const formatContent = (content: string) => {
    return content
      .split("\n")
      .map((line, index) => {
        if (line.startsWith("## ")) {
          return `<h2 class="text-2xl font-bold mt-6 mb-4 text-gray-800">${line.substring(3)}</h2>`;
        }
        if (line.startsWith("### ")) {
          return `<h3 class="text-xl font-semibold mt-4 mb-3 text-gray-800">${line.substring(4)}</h3>`;
        }
        if (line.startsWith("- ")) {
          return `<li class="ml-6 mb-2">${line.substring(2)}</li>`;
        }
        if (line.trim() === "") {
          return "<br />";
        }
        if (line.match(/^\d+\. /)) {
          return `<li class="ml-6 mb-2 list-decimal">${line.replace(/^\d+\. /, "")}</li>`;
        }
        return `<p class="mb-4 text-gray-700 leading-relaxed">${line}</p>`;
      })
      .join("");
  };

  return (
    <Container className="py-8">
      <Breadcrumb items={breadcrumbItems} />

      <article className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="h-64 md:h-96 bg-gray-200">
          <PostImage
            src={post.imagem}
            alt={post.titulo}
            className="w-full h-full object-cover"
            fallbackSrc="https://via.placeholder.com/800x400?text=Sem+Imagem"
          />
        </div>

        <div className="p-8">
          <div className="flex items-center gap-4 mb-4">
            <span className="bg-green-100 text-green-800 px-3 py-1 rounded text-sm font-semibold">
              {post.categoria}
            </span>
            <span className="text-gray-500 text-sm">
              {formatDate(post.dataPublicacao)}
            </span>
          </div>

          <h1 className="text-4xl font-bold text-gray-800 mb-4">{post.titulo}</h1>

          <div className="flex items-center gap-2 mb-8 pb-6 border-b border-gray-200">
            <span className="text-gray-600">Por</span>
            <span className="font-semibold text-gray-800">{post.autor}</span>
          </div>

          <div
            className="prose max-w-none"
            dangerouslySetInnerHTML={{ __html: formatContent(post.conteudo) }}
          />

          <div className="mt-8 pt-6 border-t border-gray-200">
            <Link
              href="/blog"
              className="px-6 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition inline-block"
            >
              ← Voltar para o Blog
            </Link>
          </div>
        </div>
      </article>
    </Container>
  );
}


