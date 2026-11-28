import { Link } from "react-router-dom";
import { AlertTriangle, ArrowLeftRight, ArrowRight, Box, DollarSign, FileBarChart, Layers } from "lucide-react";
import { CabecalhoPagina, Cartao, CartaoKpi, Selo } from "../components/ui";
import { GraficoMovimentacoes, LegendaMovimentacoes } from "../components/graficos/GraficoMovimentacoes";
import { GraficoCategorias } from "../components/graficos/GraficoCategorias";
import { ListaAlertas } from "../components/ListaAlertas";
import { TabelaMovimentacoes } from "../components/TabelaMovimentacoes";
import { useEstoque } from "../hooks/useEstoque";
import { useAuth } from "../hooks/useAuth";
import { agora } from "../services/api";
import { indicadores, ordenarRecentes, produtosParaRepor, serieMensal, valorPorCategoria } from "../utils/estoque";
import { dataBR, moeda, numero } from "../utils/formatadores";
import { pode } from "../utils/permissoes";

export default function Dashboard() {
  const { produtos, categorias, movimentacoes, usuarios } = useEstoque();
  const { usuario } = useAuth();
  const referencia = agora();
  const k = indicadores(produtos, movimentacoes, referencia);
  const alertas = produtosParaRepor(produtos);
  const recentes = ordenarRecentes(movimentacoes).slice(0, 6);

  return (
    <>
      <CabecalhoPagina
        titulo="Dashboard"
        descricao={`Visão geral do estoque em ${dataBR(referencia)}.`}
        acoes={
          <>
            {pode(usuario, "verRelatorios") && (
              <Link className="btn btn-secundario" to="/relatorios">
                <FileBarChart size={18} aria-hidden="true" /> Ver relatórios
              </Link>
            )}
            <Link className="btn btn-primario" to="/movimentacoes">
              <ArrowLeftRight size={18} aria-hidden="true" /> Nova movimentação
            </Link>
          </>
        }
      />

      <section className="kpis" aria-label="Indicadores">
        <CartaoKpi titulo="Produtos cadastrados" valor={numero(k.totalProdutos)} rodape={`em ${categorias.length} categorias`} icone={Box} />
        <CartaoKpi titulo="Itens em estoque" valor={numero(k.totalItens)} rodape="unidades disponíveis" icone={Layers} />
        <CartaoKpi titulo="Valor em estoque" valor={moeda(k.valorTotal)} rodape="quantidade × preço de venda" icone={DollarSign} />
        <CartaoKpi
          titulo="Estoque baixo"
          valor={numero(k.paraRepor)}
          rodape={
            <Selo tom="critico" icone={AlertTriangle}>
              precisam de reposição
            </Selo>
          }
          icone={AlertTriangle}
          critico={k.paraRepor > 0}
        />
        <CartaoKpi titulo="Movimentações no mês" valor={numero(k.movimentacoesMes)} rodape={`${k.entradasMes} entradas · ${k.saidasMes} saídas`} icone={ArrowLeftRight} />
      </section>

      <section className="grade-2">
        <Cartao titulo="Entradas x Saídas" subtitulo="Unidades movimentadas nos últimos 6 meses (junho inclui a carga inicial do estoque)" acoes={<LegendaMovimentacoes />} corpo>
          <GraficoMovimentacoes dados={serieMensal(movimentacoes, referencia, 6)} />
        </Cartao>
        <Cartao titulo="Valor por categoria" subtitulo="Valor total em estoque (R$)" corpo>
          <GraficoCategorias dados={valorPorCategoria(produtos, categorias)} />
        </Cartao>
      </section>

      <section className="grade-2 inferior">
        <Cartao
          titulo="Alertas de reposição"
          subtitulo="Produtos no estoque mínimo ou abaixo dele"
          acoes={
            alertas.length > 0 && (
              <Selo tom="critico" icone={AlertTriangle}>
                {alertas.length} alertas
              </Selo>
            )
          }
        >
          <ListaAlertas produtos={alertas} />
        </Cartao>
        <Cartao
          titulo="Movimentações recentes"
          subtitulo="Registros mais recentes de entrada e saída"
          acoes={
            <Link to="/movimentacoes" className="btn btn-texto">
              Ver todas <ArrowRight size={16} aria-hidden="true" />
            </Link>
          }
        >
          <TabelaMovimentacoes movimentacoes={recentes} produtos={produtos} usuarios={usuarios} comObservacao={false} vazio="Nenhuma movimentação registrada." />
        </Cartao>
      </section>
    </>
  );
}
