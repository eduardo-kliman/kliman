import { useEffect, useState } from "react";
import { useTema } from "./useTema";

const TOKENS = ["serie-1", "serie-2", "grade-grafico", "texto-2", "borda-forte", "primaria"];

/** Lê os tokens de cor do tema atual (o Recharts precisa das cores como valores, não como var()). */
export function useCoresTema() {
  const { tema } = useTema();
  const [cores, setCores] = useState({});
  useEffect(() => {
    const estilo = getComputedStyle(document.documentElement);
    setCores(Object.fromEntries(TOKENS.map((t) => [t, estilo.getPropertyValue(`--${t}`).trim()])));
  }, [tema]);
  return cores;
}
