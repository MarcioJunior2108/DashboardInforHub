import CardIndicador from "../Components/CardIndicador";
import { DollarSign, Users, Box, TrendingUp } from "lucide-react";
import '../Styles/Dashboard.css';
import GraficoVendas from "../Components/GraficoVendas";
import ProdutosMaisVendidos from "../Components/ProdutosMaisVendidos";

const indicadores = [
  {
    titulo: "Receita Total",
    valor: "R$ 45.231,89",
    variacao: "+20.1% em relação ao mês passado",
    icone: <DollarSign size={18} />,
  },
  {
    titulo: "Novos Clientes",
    valor: "+2.350",
    variacao: "+180.1% em relação ao mês passado",
    icone: <Users size={18} />,
  },
  {
    titulo: "Produtos Vendidos",
    valor: "12.234",
    variacao: "+19% em relação ao mês passado",
    icone: <Box size={18} />,
  },
  {
    titulo: "Taxa de Conversão",
    valor: "3.2%",
    variacao: "+0.5% em relação ao mês passado",
    icone: <TrendingUp size={18} />,
  },
];

export default function Dashboard() {
  return (
    <div className="dashboard-container">
      <h1>Dashboard</h1>
      <p>Acompanhe o desempenho da sua plataforma de infoprodutos</p>

      <div className="indicadores">
        {indicadores.map((item, index) => (
          <CardIndicador
            key={index}
            titulo={item.titulo}
            valor={item.valor}
            variacao={item.variacao}
            icone={item.icone}
          />
        ))}
      </div>

      <div className="grafico-e-produtos">
        <GraficoVendas />
        <ProdutosMaisVendidos />
      </div>
    </div>
  );
}
