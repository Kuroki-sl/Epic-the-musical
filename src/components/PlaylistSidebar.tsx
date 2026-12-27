import { useEffect, useMemo, useRef, type CSSProperties } from 'react';
import { CheckCircle2, Play, Search, X } from 'lucide-react';
import {
  formatTrackNumber,
  getThumbnailUrl,
  SAGAS,
  SONGS,
  type SagaId,
  type Song,
} from '../data/epicData';
import { SagaEmblem } from './SagaEmblem';

export type ActFilter = 'all' | 1 | 2;

interface PlaylistSidebarProps {
  currentSongNumber: number;
  watchedNumbers: Set<number>;
  actFilter: ActFilter;
  sagaFilter: SagaId | 'all';
  searchQuery: string;
  onChangeAct: (act: ActFilter) => void;
  onChangeSaga: (sagaId: SagaId | 'all') => void;
  onChangeSearch: (q: string) => void;
  onSelectSong: (song: Song) => void;
}

export function PlaylistSidebar({
  currentSongNumber,
  watchedNumbers,
  actFilter,
  sagaFilter,
  searchQuery,
  onChangeAct,
  onChangeSaga,
  onChangeSearch,
  onSelectSong,
}: PlaylistSidebarProps) {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const activeRowRef = useRef<HTMLButtonElement | null>(null);
  const sagaPillsRef = useRef<HTMLDivElement | null>(null);
  const activePillRef = useRef<HTMLButtonElement | null>(null);

  const visibleSagas = useMemo(() => {
    return SAGAS.filter((saga) => actFilter === 'all' || saga.act === actFilter);
  }, [actFilter]);

  const groupedSongs = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return visibleSagas
      .filter((saga) => sagaFilter === 'all' || saga.id === sagaFilter)
      .map((saga) => {
        const items = SONGS.filter((song) => {
          if (song.sagaId !== saga.id) return false;
          if (!query) return true;
          return (
            song.title.toLowerCase().includes(query) ||
            song.creator.toLowerCase().includes(query) ||
            saga.name.toLowerCase().includes(query) ||
            saga.location.toLowerCase().includes(query) ||
            formatTrackNumber(song.number).includes(query)
          );
        });
        return { saga, items };
      })
      .filter((group) => group.items.length > 0);
  }, [visibleSagas, sagaFilter, searchQuery]);

  const totalVisible = useMemo(
    () => groupedSongs.reduce((acc, g) => acc + g.items.length, 0),
    [groupedSongs],
  );

  // Smoothly scroll ONLY the internal playlist container (never the outer document)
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
  }, [currentSongNumber, actFilter, sagaFilter]);

  // Smoothly reveal the active saga pill horizontally inside the pills strip
  useEffect(() => {
    const strip = sagaPillsRef.current;
    const pill = activePillRef.current;
    if (!strip || !pill) return;
    const stripRect = strip.getBoundingClientRect();
    const pillRect = pill.getBoundingClientRect();
    if (pillRect.left < stripRect.left) {
      strip.scrollTo({
        left: strip.scrollLeft - (stripRect.left - pillRect.left) - 16,
        behavior: 'smooth',
      });
    } else if (pillRect.right > stripRect.right) {
      strip.scrollTo({
        left: strip.scrollLeft + (pillRect.right - stripRect.right) + 28,
        behavior: 'smooth',
      });
    }
  }, [sagaFilter, actFilter]);

  const handleResetFilters = () => {
    onChangeSearch('');
    onChangeAct('all');
    onChangeSaga('all');
  };

  return (
    <aside className="sidebar libretto-panel" aria-label="Libreto de las 40 animaciones">
      <div className="sidebar-header">
        <div className="sidebar-title-row">
          <h2 className="sidebar-title">La Odisea</h2>
          <span className="sidebar-count">
            {totalVisible} {totalVisible === 1 ? 'escena' : 'escenas'}
          </span>
        </div>

        <div className="search-box">
          <Search size={15} className="search-icon" aria-hidden="true" />
          <input
            type="text"
            className="search-input"
            placeholder="Buscar canción, saga o animador..."
            value={searchQuery}
            onChange={(e) => onChangeSearch(e.target.value)}
            aria-label="Buscar canción, saga o animador"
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

        <div className="act-tabs" role="tablist" aria-label="Filtrar por acto">
          <button
            type="button"
            role="tab"
            aria-selected={actFilter === 'all'}
            className={`act-tab${actFilter === 'all' ? ' is-active' : ''}`}
            onClick={() => {
              onChangeAct('all');
              onChangeSaga('all');
            }}
          >
            Todas (40)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={actFilter === 1}
            className={`act-tab${actFilter === 1 ? ' is-active' : ''}`}
            onClick={() => {
              onChangeAct(1);
              onChangeSaga('all');
            }}
          >
            Acto I (20)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={actFilter === 2}
            className={`act-tab${actFilter === 2 ? ' is-active' : ''}`}
            onClick={() => {
              onChangeAct(2);
              onChangeSaga('all');
            }}
          >
            Acto II (20)
          </button>
        </div>

        <div className="saga-pills" ref={sagaPillsRef} aria-label="Filtrar por saga">
          <button
            type="button"
            ref={sagaFilter === 'all' ? activePillRef : null}
            className={`saga-pill${sagaFilter === 'all' ? ' is-active' : ''}`}
            onClick={() => onChangeSaga('all')}
          >
            Todas
          </button>
          {visibleSagas.map((saga) => (
            <button
              key={saga.id}
              type="button"
              ref={sagaFilter === saga.id ? activePillRef : null}
              className={`saga-pill${sagaFilter === saga.id ? ' is-active' : ''}`}
              style={{ '--pill-color': saga.accent } as CSSProperties}
              onClick={() => onChangeSaga(sagaFilter === saga.id ? 'all' : saga.id)}
            >
              <SagaEmblem sagaId={saga.id} size={13} className="saga-pill-emblem" />
              {saga.shortName}
            </button>
          ))}
        </div>
      </div>

      <div className="playlist-scroll" ref={scrollContainerRef}>
        {groupedSongs.length === 0 ? (
          <div className="empty-state">
            <p className="empty-state-text">
              {searchQuery
                ? `No se encontraron escenas para “${searchQuery}”.`
                : 'No hay escenas con el filtro actual.'}
            </p>
            <button type="button" className="empty-reset-btn" onClick={handleResetFilters}>
              Mostrar todas
            </button>
          </div>
        ) : (
          groupedSongs.map(({ saga, items }) => (
            <section key={saga.id} className="saga-chapter" aria-label={saga.name}>
              <div
                className="saga-group-header"
                style={{ '--group-accent': saga.accent } as CSSProperties}
              >
                <span className="saga-group-title">
                  <SagaEmblem sagaId={saga.id} size={15} className="saga-group-emblem" />
                  <span>{saga.name}</span>
                </span>
                <span className="saga-group-act">
                  Acto {saga.act === 1 ? 'I' : 'II'} · {saga.songRange}
                </span>
              </div>

              <div className="song-items">
                {items.map((song) => {
                  const isActive = song.number === currentSongNumber;
                  const isWatched = watchedNumbers.has(song.number);
                  return (
                    <button
                      key={song.videoId}
                      ref={isActive ? activeRowRef : null}
                      type="button"
                      className={`song-row${isActive ? ' is-active' : ''}`}
                      style={{ '--row-accent': saga.accent } as CSSProperties}
                      onClick={() => onSelectSong(song)}
                      aria-current={isActive ? 'true' : undefined}
                    >
                      <div className="song-thumb-wrap">
                        <img
                          className="song-thumb"
                          src={getThumbnailUrl(song.videoId, 'mq')}
                          alt=""
                          loading="lazy"
                          decoding="async"
                        />
                        {isActive && (
                          <div className="song-playing-badge" aria-hidden="true">
                            <Play size={17} fill="currentColor" />
                          </div>
                        )}
                        <span className="song-dur-chip">{song.duration}</span>
                      </div>

                      <div className="song-info">
                        <div className="song-row-top">
                          <span className="song-row-title">{song.title}</span>
                          {isWatched && (
                            <CheckCircle2
                              size={14}
                              className="watched-icon"
                              aria-label="Vista"
                            />
                          )}
                        </div>
                        <div className="song-row-sub">
                          <span className="song-num">#{formatTrackNumber(song.number)}</span>
                          <span className="song-creator">{song.creator}</span>
                          {song.hasSpanishSub && <span className="song-sub-tag">SUB ES</span>}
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
