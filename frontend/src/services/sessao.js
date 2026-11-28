// Guarda a sessão (token JWT e usuário) no navegador.
const CHAVE = "smartstock:sessao";

export function lerSessao() {
  try {
    return JSON.parse(localStorage.getItem(CHAVE)) || null;
  } catch {
    return null;
  }
}

export function salvarSessao(sessao) {
  try {
    localStorage.setItem(CHAVE, JSON.stringify(sessao));
  } catch {
    /* navegação privada sem armazenamento: a sessão dura até recarregar */
  }
}

export function limparSessao() {
  try {
    localStorage.removeItem(CHAVE);
  } catch {
    /* nada a limpar */
  }
}

export const lerToken = () => lerSessao()?.token || null;
