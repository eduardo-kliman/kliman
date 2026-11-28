import { moeda, percentual } from "../../utils/formatadores";

/** Barras horizontais do valor em estoque por categoria, com o valor escrito ao lado (rótulo direto). */
export function GraficoCategorias({ dados }) {
  const maior = Math.max(...dados.map((d) => d.valor), 1);
  const total = dados.reduce((s, d) => s + d.valor, 0) || 1;
  return (
    <div className="barras-categoria">
      {dados.map((d) => (
        <div key={d.id} title={`${d.nome}: ${moeda(d.valor)} (${percentual((d.valor / total) * 100)} do total) · ${d.produtos} produto(s)`}>
          <div className="barra-cat-topo">
            <span>{d.nome}</span>
            <b>{moeda(d.valor)}</b>
          </div>
          <div className="barra-cat-trilho" role="img" aria-label={`${d.nome}: ${percentual((d.valor / total) * 100)} do valor total`}>
            <div style={{ width: `${(d.valor / maior) * 100}%` }} />
          </div>
        </div>
      ))}
    </div>
  );
}
