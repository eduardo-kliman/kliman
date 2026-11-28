import { Outlet } from "react-router-dom";
import { MenuLateral } from "./MenuLateral";
import { BarraSuperior } from "./BarraSuperior";
import { AssistenteIA } from "../AssistenteIA";
import { useEstoque } from "../../hooks/useEstoque";
import { produtosParaRepor } from "../../utils/estoque";
import { Aviso, Carregando } from "../ui";

/** Estrutura das telas internas: menu lateral + barra superior + conteúdo + assistente. */
export function LayoutApp() {
  const { produtos, carregando, erro, recarregar } = useEstoque();
  const alertas = produtosParaRepor(produtos).length;
  return (
    <div className="app">
      <MenuLateral alertas={alertas} />
      <div className="principal">
        <BarraSuperior alertas={alertas} />
        <main className="conteudo" id="conteudo">
          {erro ? (
            <Aviso tom="critico">
              <b>Não foi possível carregar os dados.</b> {erro}{" "}
              <button type="button" className="btn btn-texto" onClick={recarregar}>
                Tentar novamente
              </button>
            </Aviso>
          ) : carregando ? (
            <Carregando texto="Carregando dados do estoque..." />
          ) : (
            <Outlet />
          )}
        </main>
      </div>
      <AssistenteIA />
    </div>
  );
}
