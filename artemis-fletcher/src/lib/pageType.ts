import type { ReactNode } from 'react';

/**
 * Page = unidade renderizável de slide. Cada arquivo `slides/<id>/index.tsx`
 * exporta `default` um array de Page. Harness route `/s/:id` renderiza páginas
 * em sequência (0..N) navegáveis via setas / Present mode.
 */
export type Page = {
  /** Identificador único da página dentro do deck (string slug). */
  id: string;
  /** Componente que renderiza a página. */
  render: () => ReactNode;
  /** Metadata opcional pra harness (sidebar thumb, present caption). */
  meta?: {
    title?: string;
    medium?: 'css' | 'framer-motion' | 'lottie' | 'rive' | 'video';
    funcao?: string;
    reducedMotion?: string;
  };
};

export type Deck = {
  id: string;
  title: string;
  pages: Page[];
};
