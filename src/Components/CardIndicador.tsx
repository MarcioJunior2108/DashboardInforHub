import "./../styles/CardIndicador.css";

interface CardIndicadorProps {
  titulo: string;
  valor: string;
  variacao: string;
  icone?: React.ReactNode;
}

export default function CardIndicador({ titulo, valor, variacao, icone }: CardIndicadorProps) {
  return (
    <div className="card-indicador">
      <div className="card-topo">
        <span className="titulo">{titulo}</span>
        <span className="icone">{icone}</span>
      </div>
      <div className="card-valor">{valor}</div>
      <div className="card-variacao">{variacao}</div>
    </div>
  );
}
