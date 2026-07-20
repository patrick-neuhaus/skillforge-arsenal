import type { Deck, Page } from './pageType';

/**
 * Auto-discovery de slides via Vite import.meta.glob.
 *
 * Cada `slides/<id>/index.tsx` deve exportar:
 *   export default {
 *     id: '<id>',
 *     title: '...',
 *     pages: [...] satisfies Page[]
 *   } satisfies Deck;
 *
 * eager: true → tudo carrega no bundle (slide count tipicamente <20, OK).
 */
const modules = import.meta.glob('/slides/*/index.tsx', { eager: true }) as Record<
  string,
  { default: Deck }
>;

export const decks: Deck[] = Object.entries(modules)
  .map(([path, mod]) => {
    if (!mod.default) {
      console.warn(`[fletcher] ${path} sem export default. Skip.`);
      return null;
    }
    const deck = mod.default;
    if (!deck.id || !deck.pages || !Array.isArray(deck.pages)) {
      console.warn(`[fletcher] ${path} export malformado. Esperado { id, title, pages }.`);
      return null;
    }
    return deck;
  })
  .filter((d): d is Deck => d !== null)
  .sort((a, b) => a.id.localeCompare(b.id));

export const findDeck = (id: string): Deck | undefined =>
  decks.find((d) => d.id === id);

export const findPage = (deckId: string, pageIdx: number): Page | undefined =>
  findDeck(deckId)?.pages[pageIdx];
