import { useEffect, useMemo, useRef, type CSSProperties } from 'react';
import { CheckCircle2, Play, Search, X } from 'lucide-react';
import { formatTrackNumber, getThumbnailUrl } from '../data/epicData';
import {
  EXTRA_CATEGORIES,
  EXTRAS,
  type ExtraCategoryId,
  type ExtraVideo,
} from '../data/extrasData';
import { ExtraEmblem } from './SagaEmblem';

export type ExtraFilter = 'all' | ExtraCategoryId;

interface ExtrasSidebarProps {
  currentExtraNumber: number;
  watchedExtras: Set<number>;
  categoryFilter: ExtraFilter;
  searchQuery: string;
  onChangeCategory: (category: ExtraFilter) => void;
  onChangeSearch: (q: string) => void;
  onSelectExtra: (extra: ExtraVideo) => void;
}

export function ExtrasSidebar({
  currentExtraNumber,
  watchedExtras,
  categoryFilter,
  searchQuery,
  onChangeCategory,
  onChangeSearch,
  onSelectExtra,
}: ExtrasSidebarProps) {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const activeRowRef = useRef<HTMLButtonElement | null>(null);

  const cutCount = useMemo(
    () => EXTRAS.filter((item) => item.categoryId === 'cut').length,
    [],
  );
  const memesCount = useMemo(
    () => EXTRAS.filter((item) => item.categoryId === 'memes').length,
    [],
  );

  const groupedExtras = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return EXTRA_CATEGORIES.filter(
      (cat) => categoryFilter === 'all' || cat.id === categoryFilter,
    )
      .map((category) => {
        const items = EXTRAS.filter((item) => {
          if (item.categoryId !== category.id) return false;
          if (!query) return true;
          return (
            item.title.toLowerCase().includes(query) ||
            item.creator.toLowerCase().includes(query) ||
            category.name.toLowerCase().includes(query) ||
            formatTrackNumber(item.number).includes(query)
          );
        });
        return { category, items };
      })
      .filter((group) => group.items.length > 0);
  }, [categoryFilter, searchQuery]);

  const totalVisible = useMemo(
    () => groupedExtras.reduce((acc, g) => acc + g.items.length, 0),
    [groupedExtras],
  );

  useEffect(() => {
    const container = scrollContainerRef.current;
    const row = activeRowRef.current;
    if (!container || !row) return;
    const containerRect = container.getBoundingClientRect();
    const rowRect = row.getBoundingClientRect();
    if (rowRect.top < containerRect.top) {
      container.scrollTo({
        top: container.scrollTop - (containerRect.top - rowRect.top) - 12,
        behavior: 'smooth',
      });
    } else if (rowRect.bottom > containerRect.bottom) {
      container.scrollTo({
        top: container.scrollTop + (rowRect.bottom - containerRect.bottom) + 12,
        behavior: 'smooth',
      });
    }
  }, [currentExtraNumber, categoryFilter]);

  const handleResetFilters = () => {
    onChangeSearch('');
    onChangeCategory('all');
  };

  return (
    <aside className="sidebar libretto-panel" aria-label="Lista de extras del musical">
      <div className="sidebar-header">
        <div className="sidebar-title-row">
          <h2 className="sidebar-title">Extras</h2>
          <span className="sidebar-count">
            {totalVisible} {totalVisible === 1 ? 'video' : 'videos'}
          </span>
        </div>

        <div className="search-box">
          <Search size={15} className="search-icon" aria-hidden="true" />
          <input
            type="text"
            className="search-input"
            placeholder="Buscar canción descartada o meme..."
            value={searchQuery}
            onChange={(e) => onChangeSearch(e.target.value)}
            aria-label="Buscar canción descartada o meme"
          />
          {searchQuery && (
            <button
              type="button"
              className="search-clear"
              onClick={() => onChangeSearch('')}
              aria-label="Limpiar búsqueda"
            >
              <X size={14} />
            </button>
          )}
        </div>

        <div className="act-tabs" role="tablist" aria-label="Filtrar extras por categoría">
          <button
            type="button"
            role="tab"
            aria-selected={categoryFilter === 'all'}
            className={`act-tab${categoryFilter === 'all' ? ' is-active' : ''}`}
            onClick={() => onChangeCategory('all')}
          >
            Todos ({EXTRAS.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={categoryFilter === 'cut'}
            className={`act-tab${categoryFilter === 'cut' ? ' is-active' : ''}`}
            onClick={() => onChangeCategory('cut')}
          >
            Descartadas ({cutCount})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={categoryFilter === 'memes'}
            className={`act-tab${categoryFilter === 'memes' ? ' is-active' : ''}`}
            onClick={() => onChangeCategory('memes')}
          >
            Memes ({memesCount})
          </button>
        </div>
      </div>

      <div className="playlist-scroll" ref={scrollContainerRef}>
        {groupedExtras.length === 0 ? (
          <div className="empty-state">
            <p className="empty-state-text">
              {searchQuery
                ? `No se encontraron extras para “${searchQuery}”.`
                : 'No hay extras con el filtro actual.'}
            </p>
            <button type="button" className="empty-reset-btn" onClick={handleResetFilters}>
              Mostrar todos
            </button>
          </div>
        ) : (
          groupedExtras.map(({ category, items }) => (
            <section key={category.id} className="saga-chapter" aria-label={category.name}>
              <div
                className="saga-group-header"
                style={{ '--group-accent': category.accent } as CSSProperties}
              >
                <span className="saga-group-title">
                  <ExtraEmblem
                    categoryId={category.id}
                    size={15}
                    className="saga-group-emblem"
                  />
                  <span>{category.name}</span>
                </span>
                <span className="saga-group-act">{items.length}</span>
              </div>

              <div className="song-items">
                {items.map((extra) => {
                  const isActive = extra.number === currentExtraNumber;
                  const isWatched = watchedExtras.has(extra.number);
                  return (
                    <button
                      key={extra.videoId}
                      ref={isActive ? activeRowRef : null}
                      type="button"
                      className={`song-row${isActive ? ' is-active' : ''}`}
                      style={{ '--row-accent': category.accent } as CSSProperties}
                      onClick={() => onSelectExtra(extra)}
                      aria-current={isActive ? 'true' : undefined}
                    >
                      <div className="song-thumb-wrap">
                        <img
                          className="song-thumb"
                          src={getThumbnailUrl(extra.videoId, 'mq')}
                          alt=""
                          loading="lazy"
                          decoding="async"
                        />
                        {isActive && (
                          <div className="song-playing-badge" aria-hidden="true">
                            <Play size={17} fill="currentColor" />
                          </div>
                        )}
                        <span className="song-dur-chip">{extra.duration}</span>
                      </div>

                      <div className="song-info">
                        <div className="song-row-top">
                          <span className="song-row-title">{extra.title}</span>
                          {isWatched && (
                            <CheckCircle2
                              size={14}
                              className="watched-icon"
                              aria-label="Vista"
                            />
                          )}
                        </div>
                        <div className="song-row-sub">
                          <span className="song-num">#{formatTrackNumber(extra.number)}</span>
                          <span className="song-creator">{extra.creator}</span>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          ))
        )}
      </div>
    </aside>
  );
}
