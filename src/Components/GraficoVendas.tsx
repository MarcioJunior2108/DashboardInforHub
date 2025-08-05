// src/Components/GraficoVendas.tsx
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import "../Styles/GraficoVendas.css";

const data = [
  { mes: "Jan", receita: 7000, vendas: 3000 },
  { mes: "Fev", receita: 4500, vendas: 2000 },
  { mes: "Mar", receita: 11800, vendas: 7000 },
  { mes: "Abr", receita: 7000, vendas: 3000 },
  { mes: "Mai", receita: 7200, vendas: 4000 },
  { mes: "Jun", receita: 6900, vendas: 3500 },
  { mes: "Jul", receita: 8500, vendas: 4700 },
  { mes: "Ago", receita: 9700, vendas: 5000 },
  { mes: "Set", receita: 8800, vendas: 4800 },
  { mes: "Out", receita: 10200, vendas: 5500 },
  { mes: "Nov", receita: 12300, vendas: 6200 },
  { mes: "Dez", receita: 15000, vendas: 8000 },
];

export default function GraficoVendas() {
  return (
    <div className="grafico-card">
      <h3>Vendas por Mês</h3>
      <p>Receita e número de vendas nos últimos 12 meses</p>
      <div className="grafico-scroll-wrapper">
        <ResponsiveContainer width={500} height={300}>
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorReceita" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6B7280" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#6B7280" stopOpacity={0.2} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="mes" />
            <YAxis />
            <Tooltip />
            <Area
              type="monotone"
              dataKey="receita"
              stroke="#6B7280"
              fillOpacity={1}
              fill="url(#colorReceita)"
            />
            <Area
              type="monotone"
              dataKey="vendas"
              stroke="#D1D5DB"
              fillOpacity={0}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
