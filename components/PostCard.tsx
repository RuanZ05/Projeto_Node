import Link from "next/link";
import { Post } from "@/types/post";
import PostImage from "./PostImage";

interface PostCardProps {
  post: Post;
}

export default function PostCard({ post }: PostCardProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat("pt-BR", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    }).format(date);
  };

  const truncateContent = (content: string, maxLength: number = 150) => {
    const text = content.replace(/[#*`]/g, "").trim();
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + "...";
  };

  return (
    <Link href={`/blog/${post.id}`}>
      <article className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 h-full flex flex-col">
        <div className="h-48 bg-gray-200 flex items-center justify-center">
          <PostImage
            src={post.imagem}
            alt={post.titulo}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="p-6 flex flex-col flex-grow">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
              {post.categoria}
            </span>
            <span className="text-xs text-gray-500">
              {formatDate(post.dataPublicacao)}
            </span>
          </div>
          <h2 className="text-2xl font-bold mb-3 text-gray-800">{post.titulo}</h2>
          <p className="text-gray-600 mb-4 flex-grow">
            {truncateContent(post.conteudo)}
          </p>
          <div className="flex items-center justify-between mt-auto">
            <span className="text-sm text-gray-500">Por {post.autor}</span>
            <span className="text-green-600 font-semibold hover:text-green-800 transition">
              Ler mais →
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}


