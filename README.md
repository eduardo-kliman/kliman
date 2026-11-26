# SmartStock — Plataforma Inteligente de Gestão de Estoque

> Projeto Integrador do **Programa de Estágio de Férias — Desenvolvimento de Software (DEV)**\
> **Dia 6 — Planejamento e estruturação da solução**

O **SmartStock** é uma plataforma web que ajuda empresas a controlar o estoque: cadastro de produtos, entradas e saídas, estoque mínimo com alertas automáticos de reposição, dashboard com indicadores, relatórios gerenciais e, no Dia 9, integração com **Inteligência Artificial** e **N8N**.

![Dashboard do SmartStock](prototipo/capturas/02-dashboard.png)

---

## Entregáveis do Dia 6

| Entregável exigido | Onde está |
|---|---|
| **Documento de requisitos** | [`docs/01-requisitos.md`](docs/01-requisitos.md) (também em PDF e DOCX na pasta [`entrega/`](entrega/)) |
| **Modelo do banco de dados** | [`docs/02-banco-de-dados.md`](docs/02-banco-de-dados.md) · DER em [`docs/img/02-der.png`](docs/img/02-der.png) · script em [`database/schema.sql`](database/schema.sql) |
| **Fluxograma da arquitetura da solução** | [`docs/03-arquitetura.md`](docs/03-arquitetura.md) · imagem em [`docs/img/01-arquitetura.png`](docs/img/01-arquitetura.png) |
| **Protótipo das telas** | [`docs/04-prototipo.md`](docs/04-prototipo.md) · protótipo navegável em [`prototipo/index.html`](prototipo/index.html) |
| **Link do protótipo no Figma** | `<cole aqui o link do Figma>` (veja o [passo a passo](docs/04-prototipo.md#46-como-montar-o-protótipo-no-figma-e-gerar-o-link)) |
| **Capturas de tela do protótipo** | [`prototipo/capturas/`](prototipo/capturas/) (22 imagens) |
| **Link do GitHub com toda a documentação** | [github.com/eduardo-kliman/kliman](https://github.com/eduardo-kliman/kliman) |
| Planejamento (roadmap, backlog e riscos) | [`docs/05-planejamento.md`](docs/05-planejamento.md) |

## Telas do protótipo

| Login | Gestão de Produtos | Movimentação de Estoque |
|---|---|---|
| ![](prototipo/capturas/01-login.png) | ![](prototipo/capturas/03-produtos.png) | ![](prototipo/capturas/04-movimentacoes.png) |
| **Relatórios** | **Configurações** | **Assistente de IA (Dia 9)** |
| ![](prototipo/capturas/05-relatorios.png) | ![](prototipo/capturas/06-configuracoes.png) | ![](prototipo/capturas/02b-dashboard-assistente-ia.png) |

## Arquitetura

![Arquitetura da solução](docs/img/01-arquitetura.png)

**Usuário → Front-end (HTML/CSS/JS ou React) → API REST (Node.js + Express) → PostgreSQL**, com integração futura do **N8N** (alertas por e-mail ou WhatsApp e resumo diário) e de um **Agente de IA** (chat em linguagem natural) **através da API**.

## Estrutura do repositório

```
smartstock/
├── README.md                  ← você está aqui
├── docs/
│   ├── 01-requisitos.md       ← objetivo, problema, público, RF, RNF, regras, casos de uso, benefícios
│   ├── 02-banco-de-dados.md   ← DER, dicionário de dados, regras e views
│   ├── 03-arquitetura.md      ← camadas, endpoints da API, integração IA/N8N, segurança
│   ├── 04-prototipo.md        ← telas, design system, UX e guia do Figma
│   ├── 05-planejamento.md     ← roadmap, backlog, histórias e riscos
│   └── img/                   ← diagramas (PNG e SVG)
├── database/
│   ├── schema.sql             ← tabelas, triggers e views (PostgreSQL)
│   ├── seed.sql               ← dados de exemplo
│   └── testes_regras.sql      ← 25 testes automatizados das regras
├── diagramas/                 ← fontes editáveis (SVG e Mermaid)
├── prototipo/
│   ├── index.html             ← protótipo navegável (abrir no navegador)
│   ├── estilos.css            ← design system (tokens e componentes)
│   ├── app.js                 ← telas e interações
│   ├── dados.js               ← dados fictícios (iguais ao seed.sql)
│   └── capturas/              ← capturas de tela (2x)
└── entrega/                   ← documentação consolidada em PDF e DOCX
```

## Como usar

**Ver o protótipo:** abra `prototipo/index.html` no navegador e entre com qualquer e-mail e senha.

**Criar o banco de dados (PostgreSQL 14+):**

```bash
createdb smartstock
psql -d smartstock -f database/schema.sql
psql -d smartstock -f database/seed.sql
psql -d smartstock -f database/testes_regras.sql   # 25 testes; não altera os dados
```

Usuários de teste (senha `SmartStock@2026`): `eduardo.meireles@smartstock.com` (Administrador), `carlos.lima@smartstock.com` (Gestor) e `beatriz.rocha@smartstock.com` (Operador).

## Repositório e protótipo online

- **Repositório:** [github.com/eduardo-kliman/kliman](https://github.com/eduardo-kliman/kliman)
- **Protótipo online (GitHub Pages):** para ativar, acesse *Settings → Pages*, escolha *Deploy from a branch*, depois *Branch: main* e a pasta */ (root)*, e clique em **Save**. Em 1 ou 2 minutos o protótipo abre em [eduardo-kliman.github.io/kliman/prototipo/](https://eduardo-kliman.github.io/kliman/prototipo/).
- **Clonar o projeto:**

```bash
git clone https://github.com/eduardo-kliman/kliman.git
```

## Tecnologias planejadas

| Camada | Tecnologia |
|---|---|
| Front-end (Dia 7) | HTML5, CSS3, JavaScript (ou React + Vite) |
| Back-end (Dia 8) | Node.js, Express, JWT, bcrypt |
| Banco de dados (Dia 8) | PostgreSQL |
| Automação e IA (Dia 9) | N8N, agente de IA com LLM |
| Design | Figma |
| Versionamento | Git e GitHub |

---

*Dados de empresa, pessoas e produtos são fictícios e foram criados para fins de estudo.*
