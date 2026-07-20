# Artemis Fletcher

Slide factory artesanal. Vite + React + harness minimal + theme Plus dark.

## Instalar

```bash
npm install
npm run dev
```

Abre `http://localhost:5173`. Sidebar lista decks de `slides/*`. Slide exemplo já vem populado.

## Criar deck novo

```bash
npm run new plus-pitch
```

Gera `slides/plus-pitch/index.tsx` esqueleto baseado no exemplo. Edita conteúdo, salva, hot reload.

## Atalhos

- `F` — toggle present mode (fullscreen, sem sidebar)
- `←` / `→` — navegar páginas
- `Space` / `PageDown` — próxima
- `PageUp` — anterior
- `Esc` — sai de present mode

## Convenção de slide

1 arquivo por deck (`slides/<id>/index.tsx`). Tokens inline, animações inline, components inline. Detalhes em `AGENTS.md`.

## Build

```bash
npm run build       # gera dist/ static
npm run preview     # serve dist em :4173
```

## Estrutura

```
artemis-fletcher/
├── src/
│   ├── harness/      # Sidebar, PresentMode, SlideRoute, harness.css
│   ├── theme/        # tokens.css (harness), reset.css
│   ├── lib/          # discoverSlides, pageType
│   ├── App.tsx       # Routes
│   └── main.tsx      # ReactDOM.createRoot
├── slides/
│   └── exemplo/      # PREFAB pattern monolithic
│       └── index.tsx
├── scripts/
│   └── new-deck.mjs  # gerador de esqueleto
├── AGENTS.md         # regras pra agentes (skill, claude code)
└── package.json
```

## Versionamento

Releases via git tag:

```bash
git tag v0.1.0
git push --tags
```

Skill consumidora pinna versão:

```bash
git clone --depth 1 --branch v0.1.0 https://github.com/patrick-neuhaus/artemis-fletcher.git my-deck
```
