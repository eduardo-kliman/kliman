import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { numero } from "../../utils/formatadores";
import { useCoresTema } from "../../hooks/useCoresTema";

function Dica({ active, payload }) {
  if (!active || !payload?.length) return null;
  const { mesAno, entradas, saidas } = payload[0].payload;
  return (
    <div className="tooltip-grafico">
      <b>{mesAno}</b>
      <div>
        <i style={{ background: "var(--serie-1)" }} />
        Entradas: {numero(entradas)} un.
      </div>
      <div>
        <i style={{ background: "var(--serie-2)" }} />
        Saídas: {numero(saidas)} un.
      </div>
    </div>
  );
}

/** Barras agrupadas de unidades de entrada x saída por mês. */
export function GraficoMovimentacoes({ dados, altura = 260 }) {
  const cores = useCoresTema();
  const resumo = dados.map((d) => `${d.mesAno}: ${d.entradas} entradas e ${d.saidas} saídas`).join("; ");
  return (
    <div role="img" aria-label={`Gráfico de unidades de entrada e saída por mês. ${resumo}`}>
      <ResponsiveContainer width="100%" height={altura}>
        <BarChart data={dados} barGap={2} barCategoryGap="28%" margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
          <CartesianGrid vertical={false} stroke={cores["grade-grafico"]} />
          <XAxis dataKey="mes" tickLine={false} axisLine={{ stroke: cores["borda-forte"] }} tick={{ fill: cores["texto-2"], fontSize: 12 }} />
          <YAxis tickLine={false} axisLine={false} width={48} tick={{ fill: cores["texto-2"], fontSize: 12 }} tickFormatter={numero} />
          <Tooltip content={<Dica />} cursor={{ fill: cores["grade-grafico"], opacity: 0.6 }} />
          <Bar dataKey="entradas" name="Entradas" fill={cores["serie-1"]} radius={[4, 4, 0, 0]} maxBarSize={26} isAnimationActive={false} />
          <Bar dataKey="saidas" name="Saídas" fill={cores["serie-2"]} radius={[4, 4, 0, 0]} maxBarSize={26} isAnimationActive={false} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function LegendaMovimentacoes() {
  return (
    <div className="legenda" aria-hidden="true">
      <span>
        <i style={{ background: "var(--serie-1)" }} />
        Entradas
      </span>
      <span>
        <i style={{ background: "var(--serie-2)" }} />
        Saídas
      </span>
    </div>
  );
}
