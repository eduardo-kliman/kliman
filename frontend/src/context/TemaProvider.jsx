import { useCallback, useLayoutEffect, useMemo, useState } from "react";
import { TemaContext } from "./contextos";

const CHAVE = "smartstock:tema";

function temaInicial() {
  try {
    const salvo = localStorage.getItem(CHAVE);
    if (salvo === "claro" || salvo === "escuro") return salvo;
  } catch {
    /* sem armazenamento */
  }
  return "claro";
}

/** Tema personalizado (claro/escuro), aplicado em <html data-theme="...">. */
export function TemaProvider({ children }) {
  const [tema, setTema] = useState(temaInicial);

  // useLayoutEffect: o atributo é aplicado antes dos componentes lerem as cores do tema
  useLayoutEffect(() => {
    document.documentElement.dataset.theme = tema;
    try {
      localStorage.setItem(CHAVE, tema);
    } catch {
      /* sem armazenamento */
    }
  }, [tema]);

  const alternarTema = useCallback(() => setTema((t) => (t === "claro" ? "escuro" : "claro")), []);
  const valor = useMemo(() => ({ tema, alternarTema, setTema }), [tema, alternarTema]);
  return <TemaContext.Provider value={valor}>{children}</TemaContext.Provider>;
}
