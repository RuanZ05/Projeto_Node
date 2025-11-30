export interface Categoria {
  id: string;
  nome: string;
  descricao: string;
}

export const categorias: Categoria[] = [
  {
    id: "eletronicos",
    nome: "Eletrônicos",
    descricao: "Dispositivos eletrônicos e gadgets"
  },
  {
    id: "roupas",
    nome: "Roupas",
    descricao: "Vestuário e acessórios"
  },
  {
    id: "casa",
    nome: "Casa e Decoração",
    descricao: "Itens para casa e decoração"
  },
  {
    id: "esportes",
    nome: "Esportes",
    descricao: "Equipamentos e acessórios esportivos"
  }
];



