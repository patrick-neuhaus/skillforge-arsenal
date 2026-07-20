import { useParams, Navigate } from 'react-router-dom';
import { findDeck } from '../lib/discoverSlides';

/**
 * Resolve /s/:deckId/:pageIdx? → renderiza a página correspondente.
 * Page idx ausente = primeira página. ID inválido → home.
 */
export function SlideRoute() {
  const { deckId, pageIdx } = useParams<{ deckId: string; pageIdx?: string }>();
  if (!deckId) return <Navigate to="/" replace />;

  const deck = findDeck(deckId);
  if (!deck) return <Navigate to="/" replace />;

  const idx = pageIdx ? parseInt(pageIdx, 10) : 0;
  if (Number.isNaN(idx) || idx < 0 || idx >= deck.pages.length) {
    return <Navigate to={`/s/${deckId}/0`} replace />;
  }

  const page = deck.pages[idx];
  // CRITICO: render como component (<PageComponent />) — NAO chamada (page.render()).
  // Chamada direta vaza hooks pro SlideRoute, quebra ordem de hooks entre slides.
  const PageComponent = page.render;
  return (
    <div className="af-stage" data-deck={deck.id} data-page={page.id} key={`${deck.id}-${idx}`}>
      <PageComponent />
    </div>
  );
}

export function HomeRoute() {
  return (
    <div className="af-home">
      <div className="af-home__hero">
        <h1>artemis fletcher</h1>
        <p className="af-home__sub">
          Slide factory artesanal. Selecione um deck na sidebar.
        </p>
      </div>
    </div>
  );
}
