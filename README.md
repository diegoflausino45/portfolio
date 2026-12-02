# Portfólio — Diego Flausino

[![Build](https://github.com/diegoflausino45/portfolio/actions/workflows/build.yml/badge.svg)](https://github.com/diegoflausino45/portfolio/actions/workflows/build.yml)

[![Página inicial do portfólio, com barra de menu, janela e Dock no estilo macOS](public/og-image.jpg)](https://diegoflausino.vercel.app)

Portfólio pessoal construído como um **desktop macOS dentro do navegador**: barra de menu
funcional, Dock, janela de aplicativo que não rola (só o conteúdo interno rola) e um terminal
que responde a comandos de verdade.

**[Ver ao vivo →](https://diegoflausino.vercel.app)**

## O que tem de diferente

**Terminal funcional.** Abre pelo Dock ou pela barra de menu e aceita comandos:

| Comando         | O que faz                                  |
| --------------- | ------------------------------------------ |
| `help`          | lista os comandos disponíveis              |
| `whoami`        | ficha de apresentação                      |
| `git log`       | a carreira renderizada commit a commit     |
| `cat agora.txt` | no que estou trabalhando agora             |
| `ls`            | lista as seções do site                    |
| `cd <seção>`    | navega para uma seção (ex.: `cd projetos`) |
| `stack`         | tecnologias que uso                        |
| `contato`       | e-mail, LinkedIn e GitHub                  |
| `curriculo`     | baixa o currículo em PDF                   |
| `clear`         | limpa a tela (ou `Ctrl+L`)                 |
| `exit`          | fecha o terminal (ou `Esc`)                |

O `git log` não é texto fixo: é gerado a partir de `src/data/experience.ts`, convertendo cargos
em commits `feat` (pela data de início) e formações em commits `docs` (pelo ano de conclusão),
ordenados do mais recente para o mais antigo, com hash FNV-1a estável por entrada. Atualizar a
experiência no arquivo de dados atualiza o `git log` sozinho.

**Estudos de caso.** Projetos podem ter uma página própria em `/projetos/:slug`, com a decisão
técnica por trás de cada escolha — o do SGSST, por exemplo, cobre integridade de documentos
assinados, numeração sob concorrência e separação de papéis.

**Tema claro e escuro**, aplicado antes da primeira pintura por um script inline no `index.html`
para não piscar no carregamento.

## Stack

| Camada    | Tecnologia                                             |
| --------- | ------------------------------------------------------ |
| Build     | [Vite](https://vite.dev) 6                             |
| UI        | [React](https://react.dev) 19 + TypeScript             |
| Estilo    | [Tailwind CSS](https://tailwindcss.com) 4 (CSS-first)  |
| Rotas     | [React Router](https://reactrouter.com) 7 (HashRouter) |
| Animações | CSS (keyframes no `@theme` do Tailwind)                |
| Visitas   | [Vercel Web Analytics](https://vercel.com/analytics)   |
| Ícones    | [Lucide React](https://lucide.dev)                     |

## Decisões técnicas

- **HashRouter em vez de BrowserRouter** — permite hospedar em qualquer servidor estático
  (GitHub Pages, Vercel, Netlify) sem configurar rewrites, e mantém deep-links do tipo
  `site.com/#/projetos` funcionando junto com os botões voltar/avançar do navegador.
- **Tailwind v4 CSS-first** — não existe `tailwind.config.js`; o tema é declarado com `@theme`
  direto no `src/index.css`. Alterar `--color-brand` propaga para botões, links, ícones e
  destaques do site inteiro, sem configuração em JS.
- **Dois papéis para a cor da marca** — `bg-brand` para preenchimentos que carregam texto
  branco, `text-accent` para texto e ícones na cor da marca (mais claro no tema escuro, para
  manter contraste legível).
- **Conteúdo separado da apresentação** — todo o texto vive em `src/data/`, tipado por
  `src/types.ts`; os componentes não têm conteúdo hardcoded. Trocar depois para um CMS ou API
  não exige tocar nos componentes.
- **Terminal carregado sob demanda** — fica fora do bundle inicial e só é baixado quando o
  usuário abre.
- **Acessibilidade** — navegação por teclado com foco visível, `aria-label` nos links externos,
  `role="meter"` nas barras de idioma e respeito à preferência de movimento reduzido do sistema.

## Como rodar

Requer **Node.js 18+**.

```bash
npm install      # instalar dependências
npm run dev      # desenvolvimento em http://localhost:5173
npm run build    # typecheck (tsc -b) + build de produção em dist/
npm run preview  # pré-visualizar o build
```

Não há suíte de testes; `npm run build` roda `tsc -b` antes do bundle, então erro de tipo
quebra o build.

## Estrutura

```
src/
├── main.tsx                   # Entrada — monta o HashRouter
├── App.tsx                    # Shell do desktop + rotas
├── index.css                  # Tailwind + design tokens (@theme)
├── types.ts                   # Tipos de todo o conteúdo
├── lib/
│   ├── cn.ts                  # Concatenação condicional de classes
│   ├── theme.ts               # Alternância de tema claro/escuro
│   └── clipboard.ts           # Cópia para a área de transferência
├── data/                      # TODO o conteúdo do site vive aqui
│   ├── profile.ts             # Bio, serviços, idiomas, soft skills
│   ├── experience.ts          # Experiência e formação
│   ├── projects.ts            # Projetos por categoria
│   ├── caseStudies.ts         # Estudos de caso de projetos
│   ├── stack.ts               # Stack técnica por categoria
│   ├── terminal.ts            # Saídas do terminal + git log da carreira
│   ├── contact.ts             # Itens de contato
│   ├── navigation.ts          # Abas do menu e rótulos
│   └── iconPaths.ts           # Caminhos de ícones
├── components/
│   ├── MenuBar.tsx            # Barra de menu do macOS
│   ├── Dock.tsx               # Dock
│   ├── Terminal.tsx           # Terminal (carregado sob demanda)
│   ├── terminalCommands.tsx   # Implementação dos comandos
│   ├── AboutDialog.tsx        # Diálogo "Sobre"
│   ├── TitleBar.tsx           # Barra de título com breadcrumb
│   ├── NavBar.tsx             # Menu horizontal de abas
│   ├── Panel.tsx              # Wrapper animado das seções
│   ├── ProjectCard.tsx        # Card de projeto
│   ├── TimelineItem.tsx       # Item de linha do tempo
│   ├── Avatar.tsx             # Foto de perfil
│   └── ui.tsx                 # Primitivos compartilhados
└── sections/                  # Uma seção por rota
    ├── Inicio.tsx
    ├── Sobre.tsx
    ├── Formacao.tsx
    ├── Experiencia.tsx
    ├── Projetos.tsx
    ├── EstudoDeCaso.tsx       # Rota aninhada /projetos/:slug
    ├── Stack.tsx
    └── Contato.tsx
```

O alias `@/*` aponta para `src/*` — use `@/...` em vez de caminhos relativos entre diretórios.

## Deploy

O projeto é 100% estático. Depois de `npm run build`, publique a pasta `dist/` em qualquer
hospedagem estática.

---

Feito por Diego Flausino · [LinkedIn](https://www.linkedin.com/in/diego-flausino/) ·
[GitHub](https://github.com/diegoflausino45)
