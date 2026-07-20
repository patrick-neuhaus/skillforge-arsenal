import { NavLink, useMatch } from 'react-router-dom';
import { decks } from '../lib/discoverSlides';

/**
 * Sidebar — auto-list de decks + páginas.
 *
 * Usa useMatch (não useParams) pq Sidebar vive FORA de <Routes>. useParams
 * retorna {} fora de Route element. useMatch funciona em qualquer lugar
 * dentro do Router.
 */
export function Sidebar() {
  const matchPage = useMatch('/s/:deckId/:pageIdx');
  const matchDeck = useMatch('/s/:deckId');
  const match = matchPage || matchDeck;
  const currentDeckId = match?.params.deckId;
  const currentPageIdx = matchPage?.params.pageIdx
    ? parseInt(matchPage.params.pageIdx, 10)
    : 0;

  return (
    <aside className="af-sidebar">
      <div className="af-sidebar__brand">
        <span className="af-brand-mark">◆</span>
        <span className="af-brand-text">artemis fletcher</span>
      </div>

      <nav className="af-sidebar__nav">
        {decks.length === 0 && (
          <div className="af-sidebar__empty">
            <p>Sem decks.</p>
            <p className="af-sidebar__empty-hint">
              Rode <code>npm run new &lt;name&gt;</code>
            </p>
          </div>
        )}

        {decks.map((deck) => {
          const isActive = deck.id === currentDeckId;
          return (
            <div key={deck.id} className="af-sidebar__deck">
              <NavLink
                to={`/s/${deck.id}`}
                className={({ isActive: a }) =>
                  `af-deck-title ${a || isActive ? 'is-active' : ''}`
                }
              >
                {deck.title}
              </NavLink>
              {isActive && (
                <ol className="af-page-list">
                  {deck.pages.map((page, idx) => (
                    <li key={page.id}>
                      <NavLink
                        to={`/s/${deck.id}/${idx}`}
                        className={() =>
                          `af-page-item ${idx === currentPageIdx ? 'is-active' : ''}`
                        }
                      >
                        <span className="af-page-num">{String(idx + 1).padStart(2, '0')}</span>
                        <span className="af-page-name">
                          {page.meta?.title || page.id}
                        </span>
                      </NavLink>
                    </li>
                  ))}
                </ol>
              )}
            </div>
          );
        })}
      </nav>

      <div className="af-sidebar__footer">
        <kbd>F</kbd> presentar · <kbd>←</kbd>/<kbd>→</kbd> navegar
      </div>
    </aside>
  );
}
