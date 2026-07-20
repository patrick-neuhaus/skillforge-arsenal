import { useEffect, useState, type ReactNode } from 'react';
import { useNavigate, useMatch } from 'react-router-dom';
import { findDeck } from '../lib/discoverSlides';

/**
 * PresentMode — fullscreen sem chrome. Toggle via F. Escape sai.
 * Setas/PageUp/PageDown/Space navegam.
 *
 * Usa useMatch (não useParams) — Provider vive FORA de Routes e useParams
 * retorna {} nesse contexto.
 */
export function PresentModeProvider({ children }: { children: ReactNode }) {
  const [isPresenting, setIsPresenting] = useState(false);
  const navigate = useNavigate();
  const matchPage = useMatch('/s/:deckId/:pageIdx');
  const matchDeck = useMatch('/s/:deckId');
  const match = matchPage || matchDeck;
  const deckId = match?.params.deckId;
  const pageIdx = matchPage?.params.pageIdx;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      if (e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        setIsPresenting((p) => {
          if (!p) document.documentElement.requestFullscreen?.().catch(() => {});
          else document.exitFullscreen?.().catch(() => {});
          return !p;
        });
        return;
      }

      if (e.key === 'Escape' && isPresenting) {
        setIsPresenting(false);
        document.exitFullscreen?.().catch(() => {});
        return;
      }

      if (!deckId) return;
      const deck = findDeck(deckId);
      if (!deck) return;
      const cur = pageIdx ? parseInt(pageIdx, 10) : 0;

      if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
        e.preventDefault();
        const next = Math.min(cur + 1, deck.pages.length - 1);
        navigate(`/s/${deckId}/${next}`);
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        const prev = Math.max(cur - 1, 0);
        navigate(`/s/${deckId}/${prev}`);
      }
    };

    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [deckId, pageIdx, isPresenting, navigate]);

  return (
    <div className={`af-app ${isPresenting ? 'is-presenting' : ''}`}>{children}</div>
  );
}
