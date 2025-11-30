import { posts } from "@/data/posts";
import PostCard from "@/components/PostCard";
import Breadcrumb from "@/components/Breadcrumb";

export default function BlogPage() {
  const postsOrdenados = [...posts].sort(
    (a, b) =>
      new Date(b.dataPublicacao).getTime() - new Date(a.dataPublicacao).getTime()
  );

  const breadcrumbItems = [
    { label: "Início", href: "/" },
    { label: "Blog" },
  ];

  return (
    <div>
      <Breadcrumb items={breadcrumbItems} />

      <div className="mb-6">
        <p className="text-gray-600">
          {postsOrdenados.length} artigo{postsOrdenados.length !== 1 ? "s" : ""} publicado{postsOrdenados.length !== 1 ? "s" : ""}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {postsOrdenados.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}



