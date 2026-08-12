# Portfólio — Diego Flausino

Portfólio pessoal construído como uma **janela de aplicativo dentro do navegador**: a página em si
não rola, apenas o conteúdo interno da janela, e a navegação acontece exclusivamente pelo menu
horizontal de abas.

## Stack

| Camada       | Tecnologia                                            |
| ------------ | ----------------------------------------------------- |
| Build        | [Vite](https://vite.dev) 6                            |
| UI           | [React](https://react.dev) 19 + TypeScript            |
| Estilo       | [Tailwind CSS](https://tailwindcss.com) 4 (CSS-first) |
| Rotas        | [React Router](https://reactrouter.com) 7 (HashRouter)|
| Animações    | [Framer Motion](https://www.framer.com/motion/)       |
| Ícones       | [Lucide React](https://lucide.dev)                    |

## Como rodar

Requer **Node.js 18+**.

```bash
# 1. Instalar dependências
npm install

# 2. Ambiente de desenvolvimento (http://localhost:5173)
npm run dev

# 3. Build de produção (gera a pasta dist/)
npm run build

# 4. Pré-visualizar o build
npm run preview
```

## Estrutura

```
src/
├── main.tsx              # Entrada — monta o HashRouter
├── App.tsx               # Shell da janela + definição das rotas
├── index.css             # Tailwind + design tokens (@theme) + utilitários
├── types.ts              # Tipos compartilhados de todo o conteúdo
├── lib/
│   └── cn.ts             # Helper para concatenar classes condicionais
├── data/                 # TODO o conteúdo do portfólio vive aqui
│   ├── profile.ts        # Dados pessoais, bio, serviços, idiomas, soft skills
│   ├── experience.ts     # Experiência profissional e formação acadêmica
│   ├── projects.ts       # Projetos agrupados por categoria
│   ├── stack.ts          # Stack técnica por categoria
│   ├── contact.ts        # Itens de contato
│   └── navigation.ts     # Abas do menu (rota + rótulo + ícone)
├── components/
│   ├── TitleBar.tsx      # Barra de título com breadcrumb dinâmico
│   ├── NavBar.tsx        # Menu horizontal de abas
│   ├── Panel.tsx         # Wrapper animado usado por todas as seções
│   ├── ProjectCard.tsx   # Card de projeto
│   ├── TimelineItem.tsx  # Item de linha do tempo (experiência/formação)
│   └── ui.tsx            # SectionHeader, SubTitle, Card, Chip, ActionLink
└── sections/             # Uma seção por rota
    ├── Inicio.tsx
    ├── Sobre.tsx
    ├── Formacao.tsx
    ├── Experiencia.tsx
    ├── Projetos.tsx
    ├── Stack.tsx
    └── Contato.tsx
```

### Onde editar o conteúdo

**Todo o texto do site está em `src/data/`** — os componentes não têm conteúdo hardcoded.
Para atualizar sua bio, adicionar um projeto ou trocar uma tecnologia, edite apenas o arquivo de
dados correspondente; o layout se ajusta sozinho.

## Personalizações comuns

### Trocar a foto de perfil

O círculo tracejado na tela inicial é um placeholder. Para usar sua foto real:

1. Coloque o arquivo em `public/foto.jpg`
2. Em `src/sections/Inicio.tsx`, substitua o componente `PhotoPlaceholder` por:

```tsx
<img
  src="/foto.jpg"
  alt="Diego Flausino"
  className="size-[168px] flex-none rounded-full object-cover"
/>
```

### Atualizar o currículo em PDF

Substitua `public/curriculo-diego-flausino.pdf` pelo arquivo novo (mantendo o nome), ou ajuste
`resumeUrl` em `src/data/profile.ts`.

### Trocar a paleta de cores

Todas as cores são tokens definidos em `src/index.css`, dentro do bloco `@theme`. Alterar
`--color-brand` já propaga para botões, links, ícones e destaques do site inteiro.

### Adicionar uma nova seção

1. Crie o componente em `src/sections/`
2. Adicione a rota em `src/App.tsx`
3. Adicione a entrada correspondente em `src/data/navigation.ts`

## Decisões técnicas

- **HashRouter em vez de BrowserRouter** — permite hospedar em qualquer servidor estático
  (GitHub Pages, Vercel, Netlify) sem precisar configurar rewrites, e mantém deep-links do tipo
  `site.com/#/projetos` funcionando junto com os botões voltar/avançar do navegador.
- **Tailwind v4 CSS-first** — não existe `tailwind.config.js`; o tema é declarado com `@theme`
  direto no CSS, e o plugin `@tailwindcss/vite` cuida do resto.
- **Conteúdo separado da apresentação** — todo texto fica em `src/data/`, tipado por `src/types.ts`,
  o que permite trocar depois para um CMS ou API sem tocar nos componentes.
- **Acessibilidade** — navegação por teclado com foco visível, `aria-label` nos links externos,
  `role="meter"` nas barras de idioma e respeito à preferência de movimento reduzido do sistema.

## Deploy

O projeto é 100% estático. Depois de `npm run build`, publique a pasta `dist/`.

```bash
# Vercel
npx vercel --prod

# Ou suba a pasta dist/ em qualquer hospedagem estática
```

---

Feito por Diego Flausino · [LinkedIn](https://www.linkedin.com/in/diego-flausino/) ·
[GitHub](https://github.com/diegoflausino45)
