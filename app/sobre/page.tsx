import Container from "@/components/Container";
import Breadcrumb from "@/components/Breadcrumb";

export default function SobrePage() {
  const breadcrumbItems = [
    { label: "Início", href: "/" },
    { label: "Sobre" },
  ];

  return (
    <Container className="py-8">
      <Breadcrumb items={breadcrumbItems} />

      <div className="bg-white rounded-lg shadow-lg p-8 max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-800 mb-6">Sobre o Portal</h1>

        <div className="space-y-6 text-gray-700 leading-relaxed">
          <section>
            <h2 className="text-2xl font-semibold text-gray-800 mb-3">
              Bem-vindo ao Projeto Ruan
            </h2>
            <p>
              Este é um portal completo desenvolvido com Next.js 14 utilizando o App Router.
              Nossa plataforma oferece uma experiência integrada entre um catálogo de produtos
              e um blog de artigos, tudo construído com as melhores práticas de desenvolvimento web.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-800 mb-3">
              Nossa Missão
            </h2>
            <p>
              Proporcionar uma experiência de navegação fluida e intuitiva, oferecendo produtos
              de qualidade e conteúdo informativo através de artigos relevantes e atualizados.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-800 mb-3">
              Tecnologias Utilizadas
            </h2>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li><strong>Next.js 14:</strong> Framework React com App Router</li>
              <li><strong>TypeScript:</strong> Tipagem estática para maior segurança</li>
              <li><strong>Tailwind CSS:</strong> Estilização moderna e responsiva</li>
              <li><strong>React 18:</strong> Biblioteca JavaScript para interfaces</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-800 mb-3">
              Recursos da Plataforma
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-green-50 rounded-lg">
                <h3 className="font-semibold text-gray-800 mb-2">Catálogo de Produtos</h3>
                <p className="text-sm">
                  Explore nossa seleção completa de produtos com filtros por categoria,
                  visualização detalhada e informações completas.
                </p>
              </div>
              <div className="p-4 bg-green-50 rounded-lg">
                <h3 className="font-semibold text-gray-800 mb-2">Blog de Artigos</h3>
                <p className="text-sm">
                  Acesse artigos informativos sobre diversos temas, organizados
                  cronologicamente e com conteúdo rico.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-800 mb-3">
              Contato
            </h2>
            <p>
              Para mais informações, dúvidas ou sugestões, entre em contato conosco através
              dos canais disponíveis no rodapé do site.
            </p>
          </section>
        </div>
      </div>
    </Container>
  );
}



