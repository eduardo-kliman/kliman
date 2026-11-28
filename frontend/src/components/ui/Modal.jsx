import { useEffect, useRef } from "react";
import { X, Trash2 } from "lucide-react";
import { Botao, BotaoIcone } from "./Botao";

/** Janela modal: fecha com Esc ou clique fora, e coloca o foco no primeiro campo. */
export function Modal({ titulo, aoFechar, pequeno = false, rodape, children, rotuloId = "titulo-modal", papel = "dialog", focarRodape = false }) {
  const ref = useRef(null);
  const fecharRef = useRef(aoFechar);
  fecharRef.current = aoFechar;

  // Foco inicial só ao abrir (não a cada renderização, senão o foco "pula" enquanto o usuário digita)
  useEffect(() => {
    const seletor = focarRodape ? ".modal-rodape button" : "input:not([disabled]), select, textarea, .modal-rodape button";
    ref.current?.querySelector(seletor)?.focus();
  }, [focarRodape]);

  useEffect(() => {
    const tecla = (e) => e.key === "Escape" && fecharRef.current();
    document.addEventListener("keydown", tecla);
    return () => document.removeEventListener("keydown", tecla);
  }, []);

  return (
    <div className="modal-fundo" onMouseDown={(e) => e.target === e.currentTarget && aoFechar()}>
      <div ref={ref} className={`modal${pequeno ? " pequeno" : ""}`} role={papel} aria-modal="true" aria-labelledby={rotuloId}>
        {titulo && (
          <div className="modal-cab">
            <h2 id={rotuloId}>{titulo}</h2>
            <BotaoIcone icone={X} rotulo="Fechar" onClick={aoFechar} />
          </div>
        )}
        <div className="modal-corpo">{children}</div>
        {rodape && <div className="modal-rodape">{rodape}</div>}
      </div>
    </div>
  );
}

/** Confirmação de ação destrutiva (sem usar window.confirm). */
export function DialogoConfirmacao({ titulo, children, rotuloConfirmar = "Excluir", aoConfirmar, aoFechar, carregando }) {
  return (
    <Modal
      pequeno
      papel="alertdialog"
      rotuloId="titulo-confirmacao"
      aoFechar={aoFechar}
      focarRodape
      rodape={
        <>
          <Botao variante="secundario" onClick={aoFechar}>
            Cancelar
          </Botao>
          <Botao variante="perigo" icone={Trash2} onClick={aoConfirmar} carregando={carregando}>
            {rotuloConfirmar}
          </Botao>
        </>
      }
    >
      <div className="icone-perigo">
        <Trash2 size={22} aria-hidden="true" />
      </div>
      <h2 id="titulo-confirmacao" style={{ margin: "0 0 8px", fontSize: 20 }}>
        {titulo}
      </h2>
      {children}
    </Modal>
  );
}
