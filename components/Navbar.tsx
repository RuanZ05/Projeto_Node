import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-green-600 text-white shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold hover:text-green-200 transition">
            Projeto Ruan
          </Link>
          <ul className="flex gap-6">
            <li>
              <Link href="/" className="hover:text-green-200 transition">
                Início
              </Link>
            </li>
            <li>
              <Link href="/produtos" className="hover:text-green-200 transition">
                Produtos
              </Link>
            </li>
            <li>
              <Link href="/blog" className="hover:text-green-200 transition">
                Blog
              </Link>
            </li>
            <li>
              <Link href="/sobre" className="hover:text-green-200 transition">
                Sobre
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}



