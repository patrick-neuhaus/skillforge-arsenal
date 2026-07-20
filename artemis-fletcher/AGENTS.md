# AGENTS.md — Artemis Fletcher

> Regras pra agentes que escrevem slides aqui (Claude Code, skill project-slide-maker, dev humano).

## Iron Law: 1 arquivo por deck

Tudo do deck mora em `slides/<deck-id>/index.tsx`. Sem exceção.

- Tokens inline (objeto `tokens` no topo)
- `@keyframes` inline (string `styles` injetada via `<style>`)
- Components inline (`Card`, `Pill`, `Section`, etc — definidos no mesmo file)
- Pages inline (cada page = function render)

Razão: deck = unidade portável. Copiar um deck = `cp slides/<id>/index.tsx`. Sem rastrear 14 imports, sem CSS leak, sem theme drift.

## Header obrigatório

```tsx
// MEDIUM: <css | framer-motion | lottie | rive | video>
// FUNCAO: <reveal | foco | causalidade | state-change | reduce-load>
// REDUCED-MOTION: <fallback descrito>
```

Sem isso, deck não está pronto. Motion paga aluguel — declara função ou some.

## Tokens disponíveis (harness apenas)

Harness usa `--af-*` (artemis fletcher) em `src/theme/tokens.css`. **Slide NÃO depende disso.** Slide define próprios tokens locais (`--<prefix>-*`).

Razão: slide brilha sozinho. Mover deck pra outro projeto = funciona sem harness Fletcher.

## Convenção de prefixo

Prefixe tudo do slide com slug do deck:

- `slides/plus-pitch/index.tsx` → CSS classes `plus-pitch-headline`, `plus-pitch-card`
- `slides/barry-q1/index.tsx` → `barry-q1-stage`, `barry-q1-pill`

Use `npm run new <deck-id>` que faz substituição automática a partir do exemplo.

## Reduced motion

Toda animação tem fallback `@media (prefers-reduced-motion: reduce)`. Não delegue ao harness.

```css
@media (prefers-reduced-motion: reduce) {
  .my-deck-headline, .my-deck-grid {
    animation: none !important;
  }
}
```

## Export shape

```tsx
import type { Deck } from '../../src/lib/pageType';

const deck: Deck = {
  id: 'plus-pitch',
  title: 'Plus · Pitch deck',
  pages: [
    { id: 'cover', render: cover, meta: { title: 'Cover', medium: 'css', funcao: 'reveal' } },
    // ...
  ],
};

export default deck;
```

`discoverSlides.ts` faz auto-pickup. Sem necessidade de registrar manualmente.

## Quando usar framer-motion / Lottie / Rive

- **CSS @keyframes** = default. 90% dos casos.
- **framer-motion** = `npm install framer-motion` opt-in. Use quando precisa `layoutId` (kanban move), `AnimatePresence` (mount/unmount com exit), gestures.
- **Lottie / dotLottie** = ícones decorativos, micro-interações pré-feitas.
- **Rive** = state-machine interativo (rare).

Cada install = peso no bundle. Justifique no header `MEDIUM:`.

## Estrutura recomendada do file

```
1. Header MEDIUM/FUNCAO/REDUCED-MOTION
2. Imports (Deck type)
3. const tokens = { ... }
4. const styles = `@keyframes ... .deck-id-stage { ... }`
5. function StyleInjector() { return <style ...> }
6. function Card({...}) { ... }       ← components reusáveis
7. const cover = () => ( ... )         ← pages
8. const problema = () => ( ... )
9. const deck: Deck = { id, title, pages: [...] }
10. export default deck;
```

Ordem importa pra leitura linear. Patrick lê de cima a baixo, encontra tudo.
