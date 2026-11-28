import { beforeEach, describe, expect, it } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { Rotas } from "./App";
import { AuthProvider } from "./context/AuthProvider";
import { ToastProvider } from "./context/ToastProvider";
import { TemaProvider } from "./context/TemaProvider";
import { _reiniciarParaTestes } from "./services/mockApi";

function renderizar(rota = "/login") {
  return render(
    <TemaProvider>
      <ToastProvider>
        <AuthProvider>
          <MemoryRouter initialEntries={[rota]}>
            <Rotas />
          </MemoryRouter>
        </AuthProvider>
      </ToastProvider>
    </TemaProvider>,
  );
}

async function entrarComo(perfil) {
  await userEvent.click(screen.getByRole("button", { name: perfil }));
  await userEvent.click(screen.getByRole("button", { name: /Entrar/ }));
}

beforeEach(() => _reiniciarParaTestes());

describe("fluxo da aplicação", () => {
  it("redireciona para o login quando não há sessão", async () => {
    renderizar("/dashboard");
    expect(await screen.findByRole("heading", { name: "Entrar na plataforma" })).toBeInTheDocument();
  });

  it("valida o formulário de login", async () => {
    renderizar();
    await userEvent.click(screen.getByRole("button", { name: /Entrar/ }));
    expect(screen.getByText("Informe um e-mail válido.")).toBeInTheDocument();
    expect(screen.getByText("Informe a senha.")).toBeInTheDocument();
  });

  it("recusa senha errada", async () => {
    renderizar();
    await userEvent.type(screen.getByLabelText("E-mail"), "eduardo.meireles@smartstock.com");
    await userEvent.type(screen.getByLabelText("Senha"), "errada");
    await userEvent.click(screen.getByRole("button", { name: /Entrar/ }));
    expect(await screen.findByText("E-mail ou senha inválidos.")).toBeInTheDocument();
  });

  it("administrador entra e vê os indicadores do dashboard", async () => {
    renderizar();
    await entrarComo("Administrador");
    const kpis = await screen.findByRole("region", { name: "Indicadores" });
    expect(within(kpis).getByText("12")).toBeInTheDocument();
    expect(within(kpis).getByText("318")).toBeInTheDocument();
    expect(within(kpis).getByText("42")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Relatórios/ })).toBeInTheDocument();
  });

  it("operador não vê Relatórios nem Configurações (RN12)", async () => {
    renderizar();
    await entrarComo("Operador");
    await screen.findByRole("region", { name: "Indicadores" });
    const menu = screen.getByRole("complementary", { name: "Menu principal" });
    expect(within(menu).queryByRole("link", { name: /Relatórios/ })).toBeNull();
    expect(within(menu).queryByRole("link", { name: /Configurações/ })).toBeNull();
    expect(within(menu).getByRole("link", { name: /Movimentações/ })).toBeInTheDocument();
  });
});
