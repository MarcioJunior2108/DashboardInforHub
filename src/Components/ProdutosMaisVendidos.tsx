import '../Styles/ProdutosMaisVendidos.CSS';

interface Produto {
  nome: string;
  vendas: number;
  receita: number;
}

const produtos: Produto[] = [
  { nome: 'Curso de Marketing Digital', vendas: 1234, receita: 613278 },
  { nome: 'E-book Growth Hacking', vendas: 892, receita: 86504 },
  { nome: 'Mentoria Individual', vendas: 234, receita: 280800 },
  { nome: 'Bundle Completo', vendas: 156, receita: 155532 },
  { nome: 'Workshop Online', vendas: 445, receita: 87665 },
];

export default function ProdutosMaisVendidos() {
  const maxVendas = Math.max(...produtos.map(p => p.vendas));

  return (
    <div className="produtos-vendidos-container">
      <h3>Produtos Mais Vendidos</h3>
      <p className="subtitulo">Ranking dos produtos por número de vendas</p>
      <ul>
        {produtos.map((produto, index) => {
          const porcentagem = (produto.vendas / maxVendas) * 100;
          return (
            <li key={index}>
              <strong>{index + 1}. {produto.nome}</strong>
              <span className="detalhes">{produto.vendas} vendas • R$ {produto.receita.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
              <div className="barra-container">
                <div className="barra" style={{ width: `${porcentagem}%` }}></div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
