/** Cartão com cabeçalho opcional (título, subtítulo e ações à direita). */
export function Cartao({ titulo, subtitulo, acoes, className = "", children, corpo = false, ...props }) {
  return (
    <section className={`cartao ${className}`} {...props}>
      {(titulo || acoes) && (
        <div className="cartao-cab">
          <div>
            {titulo && <h2>{titulo}</h2>}
            {subtitulo && <p>{subtitulo}</p>}
          </div>
          {acoes}
        </div>
      )}
      {corpo ? <div className="cartao-corpo">{children}</div> : children}
    </section>
  );
}

/** Indicador numérico do dashboard. */
export function CartaoKpi({ titulo, valor, rodape, icone: Icone, critico = false }) {
  return (
    <div className={`cartao kpi${critico ? " destaque-critico" : ""}`}>
      <div className="kpi-topo">
        {titulo}
        <div className={`kpi-icone${critico ? " critico" : ""}`}>
          <Icone size={18} aria-hidden="true" />
        </div>
      </div>
      <div className="kpi-valor">{valor}</div>
      <div className="kpi-rodape">{rodape}</div>
    </div>
  );
}
