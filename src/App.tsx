import { useCallback, useEffect, useMemo, useState, type CSSProperties } from 'react';
import {
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  ExternalLink,
  Maximize2,
  Minimize2,
  PlaySquare,
  Subtitles,
} from 'lucide-react';
import { OdysseyProgress } from './components/OdysseyProgress';
import { PlaylistSidebar, type ActFilter } from './components/PlaylistSidebar';
import { OdysseyCrest, SagaEmblem } from './components/SagaEmblem';
import { YouTubePlayer } from './components/YouTubePlayer';
import {
  formatTrackNumber,
  getTotalDurationLabel,
  getYouTubeWatchUrl,
  SAGA_MAP,
  SONGS,
  type SagaId,
  type Song,
} from './data/epicData';

const STORAGE_KEYS = {
  lastSong: 'epic_last_song',
  watched: 'epic_watched_songs',
  autoplay: 'epic_autoplay_next',
} as const;

function readInitialSongNumber(): number {
  try {
    const param = new URLSearchParams(window.location.search).get('cancion');
    if (param) {
      const parsed = Number.parseInt(param, 10);
      if (parsed >= 1 && parsed <= SONGS.length) return parsed;
    }
    const saved = localStorage.getItem(STORAGE_KEYS.lastSong);
    if (saved) {
      const parsed = Number.parseInt(saved, 10);
      if (parsed >= 1 && parsed <= SONGS.length) return parsed;
    }
  } catch {
    // Ignore storage errors
  }
  return 1;
}

function readInitialWatched(): Set<number> {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.watched);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return new Set(parsed.filter((n): n is number => typeof n === 'number'));
    }
  } catch {
    // Ignore storage errors
  }
  return new Set();
}

function readInitialAutoplay(): boolean {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.autoplay);
    return raw === null ? true : raw === 'true';
  } catch {
    return true;
  }
}

export default function App() {
  const [currentNumber, setCurrentNumber] = useState<number>(readInitialSongNumber);
  const [watchedNumbers, setWatchedNumbers] = useState<Set<number>>(readInitialWatched);
  const [autoAdvance, setAutoAdvance] = useState<boolean>(readInitialAutoplay);
  const [hasStarted, setHasStarted] = useState<boolean>(false);
  const [cinemaMode, setCinemaMode] = useState<boolean>(false);
  const [countdown, setCountdown] = useState<number | null>(null);

  const [actFilter, setActFilter] = useState<ActFilter>('all');
  const [sagaFilter, setSagaFilter] = useState<SagaId | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const totalDuration = useMemo(() => getTotalDurationLabel(), []);

  const currentIndex = Math.max(0, currentNumber - 1);
  const currentSong = SONGS[currentIndex];
  const currentSaga = SAGA_MAP[currentSong.sagaId];
  const prevSong = currentIndex > 0 ? SONGS[currentIndex - 1] : null;
  const nextSong = currentIndex < SONGS.length - 1 ? SONGS[currentIndex + 1] : null;
  const isCurrentWatched = watchedNumbers.has(currentSong.number);
  const watchedRatio = SONGS.length > 0 ? watchedNumbers.size / SONGS.length : 0;

  const dynamicThemeStyle = {
    '--saga-accent': currentSaga.accent,
    '--saga-secondary': currentSaga.accentSecondary,
    '--saga-glow': currentSaga.glow,
    '--saga-bg': currentSaga.bgTint,
  } as CSSProperties;

  // Persist current song & sync URL query param without reloading
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.lastSong, String(currentSong.number));
    } catch {
      // Ignore storage errors
    }
    const url = new URL(window.location.href);
    url.searchParams.set('cancion', String(currentSong.number));
    window.history.replaceState({}, '', url.toString());
    document.title = `${currentSong.title} — EPIC: The Musical`;
  }, [currentSong.number, currentSong.title]);

  // Persist watched songs
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.watched, JSON.stringify(Array.from(watchedNumbers)));
    } catch {
      // Ignore storage errors
    }
  }, [watchedNumbers]);

  // Persist autoplay preference
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.autoplay, String(autoAdvance));
    } catch {
      // Ignore storage errors
    }
  }, [autoAdvance]);

  const markWatched = useCallback((songNumber: number) => {
    setWatchedNumbers((prev) => {
      if (prev.has(songNumber)) return prev;
      const next = new Set(prev);
      next.add(songNumber);
      return next;
    });
  }, []);

  const selectSong = useCallback((song: Song, startPlayback = true) => {
    setCountdown(null);
    setCurrentNumber(song.number);
    if (startPlayback) {
      setHasStarted(true);
    }
  }, []);

  const goPrev = useCallback(() => {
    if (prevSong) {
      selectSong(prevSong, hasStarted);
    }
  }, [prevSong, selectSong, hasStarted]);

  const goNext = useCallback(() => {
    if (nextSong) {
      selectSong(nextSong, hasStarted);
    }
  }, [nextSong, selectSong, hasStarted]);

  const handleVideoEnded = useCallback(() => {
    markWatched(currentSong.number);
    if (autoAdvance && nextSong) {
      setCountdown(3);
    }
  }, [markWatched, currentSong.number, autoAdvance, nextSong]);

  // Auto-advance countdown timer
  useEffect(() => {
    if (countdown === null) return;
    if (countdown <= 0) {
      setCountdown(null);
      if (nextSong) {
        setCurrentNumber(nextSong.number);
        setHasStarted(true);
      }
      return;
    }
    const timer = window.setTimeout(() => {
      setCountdown((prev) => (prev === null ? null : prev - 1));
    }, 1000);
    return () => window.clearTimeout(timer);
  }, [countdown, nextSong]);

  // Keyboard shortcuts: C (cinema mode), N (next), P (previous)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)
      ) {
        return;
      }
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      const key = e.key.toLowerCase();
      if (key === 'c') {
        setCinemaMode((prev) => !prev);
      } else if (key === 'n') {
        goNext();
      } else if (key === 'p') {
        goPrev();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goNext, goPrev]);

  const toggleCurrentWatched = () => {
    setWatchedNumbers((prev) => {
      const next = new Set(prev);
      if (next.has(currentSong.number)) {
        next.delete(currentSong.number);
      } else {
        next.add(currentSong.number);
      }
      return next;
    });
  };

  const handleSelectSagaSegment = (sagaId: SagaId) => {
    const saga = SAGA_MAP[sagaId];
    setActFilter(saga.act);
    setSagaFilter(sagaId);
    setSearchQuery('');
    const firstSong = SONGS.find((s) => s.sagaId === sagaId);
    if (firstSong) {
      selectSong(firstSong, hasStarted);
    }
  };

  const handleResetProgress = () => {
    if (window.confirm('¿Reiniciar el progreso de animaciones vistas?')) {
      setWatchedNumbers(new Set());
    }
  };

  return (
    <div className="app-shell" style={dynamicThemeStyle}>
      <div className="atmosphere" aria-hidden="true" />

      <header className="site-header">
        <div className="header-inner">
          <div className="brand">
            <OdysseyCrest size={30} className="brand-mark" />
            <div className="brand-text">
              <div className="brand-title">
                EPIC<span>: The Musical</span>
              </div>
              <div className="brand-sub">Las 40 animaciones · {totalDuration}</div>
            </div>
          </div>

          <div className="header-actions">
            <div className="progress-chip" title="Animaciones marcadas como vistas">
              <span className="progress-meter-mini" aria-hidden="true">
                <span
                  className="progress-meter-mini-fill"
                  style={{ transform: `scaleX(${watchedRatio})` }}
                />
              </span>
              <span>
                {watchedNumbers.size} / {SONGS.length} vistas
              </span>
            </div>

            <button
              type="button"
              className={`icon-btn${autoAdvance ? ' is-active' : ''}`}
              onClick={() => {
                setAutoAdvance((prev) => !prev);
                setCountdown(null);
              }}
              aria-pressed={autoAdvance}
              title="Reproducir automáticamente la siguiente animación al terminar"
            >
              <PlaySquare size={15} />
              <span className="btn-label-desktop">Auto-siguiente</span>
            </button>

            <button
              type="button"
              className={`icon-btn${cinemaMode ? ' is-active' : ''}`}
              onClick={() => setCinemaMode((prev) => !prev)}
              aria-pressed={cinemaMode}
              title="Alternar Modo Cine (tecla C)"
            >
              {cinemaMode ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
              <span className="btn-label-desktop">
                {cinemaMode ? 'Salir de cine' : 'Modo cine'}
              </span>
            </button>
          </div>
        </div>
      </header>

      <OdysseyProgress
        currentSagaId={currentSaga.id}
        watchedNumbers={watchedNumbers}
        onSelectSaga={handleSelectSagaSegment}
      />

      <main className={`main-layout${cinemaMode ? ' is-cinema' : ''}`}>
        <section className="stage-column" aria-label="Escenario principal">
          <YouTubePlayer
            song={currentSong}
            hasStarted={hasStarted}
            onRequestPlay={() => setHasStarted(true)}
            onEnded={handleVideoEnded}
            onNext={goNext}
            hasNext={nextSong !== null}
            countdown={countdown}
            nextSongTitle={nextSong?.title}
            onCancelCountdown={() => setCountdown(null)}
            onSkipCountdown={() => {
              setCountdown(null);
              if (nextSong) {
                selectSong(nextSong, true);
              }
            }}
          />

          <article className="scene-folio">
            <div className="folio-header">
              <div className="folio-title-block">
                <h1 className="song-title-main">{currentSong.title}</h1>
                <div className="scene-meta-ledger">
                  <span className="meta-saga">
                    <SagaEmblem sagaId={currentSaga.id} size={16} className="meta-saga-emblem" />
                    <span>{currentSaga.name}</span>
                  </span>
                  <span className="meta-sep" aria-hidden="true">
                    /
                  </span>
                  <span className="meta-item">
                    Acto {currentSaga.act === 1 ? 'I' : 'II'} · #{formatTrackNumber(currentSong.number)}{' '}
                    de {SONGS.length}
                  </span>
                  <span className="meta-sep" aria-hidden="true">
                    /
                  </span>
                  <span className="meta-item">
                    <Clock size={13} aria-hidden="true" />
                    <span>{currentSong.duration}</span>
                  </span>
                  {currentSong.hasSpanishSub && (
                    <>
                      <span className="meta-sep" aria-hidden="true">
                        /
                      </span>
                      <span className="meta-sub-tag">
                        <Subtitles size={13} aria-hidden="true" />
                        <span>Sub Español</span>
                      </span>
                    </>
                  )}
                </div>
              </div>

              <div className="info-controls">
                <button
                  type="button"
                  className={`icon-btn${isCurrentWatched ? ' is-active' : ''}`}
                  onClick={toggleCurrentWatched}
                >
                  {isCurrentWatched ? <CheckCircle2 size={15} /> : <Check size={15} />}
                  <span>{isCurrentWatched ? 'Vista' : 'Marcar vista'}</span>
                </button>

                <a
                  className="icon-btn"
                  href={getYouTubeWatchUrl(currentSong.videoId)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink size={15} />
                  <span>YouTube</span>
                </a>
              </div>
            </div>

            <div className="folio-body">
              <p className="saga-tagline">{currentSaga.tagline}</p>
              <p className="creator-line">
                Animación / canal: <strong>{currentSong.creator}</strong>
                <span className="meta-sep" aria-hidden="true">
                  ·
                </span>
                <span className="location-note">{currentSaga.location}</span>
              </p>
            </div>

            <nav className="nav-row" aria-label="Navegación entre escenas">
              <button
                type="button"
                className="nav-card"
                onClick={goPrev}
                disabled={!prevSong}
              >
                <ChevronLeft size={18} aria-hidden="true" />
                <div className="nav-card-text">
                  <span className="nav-card-label">Anterior</span>
                  <span className="nav-card-title">
                    {prevSong
                      ? `#${formatTrackNumber(prevSong.number)} · ${prevSong.title}`
                      : 'Inicio de la Odisea'}
                  </span>
                </div>
              </button>

              <button
                type="button"
                className="nav-card is-next"
                onClick={goNext}
                disabled={!nextSong}
              >
                <div className="nav-card-text">
                  <span className="nav-card-label">Siguiente</span>
                  <span className="nav-card-title">
                    {nextSong
                      ? `#${formatTrackNumber(nextSong.number)} · ${nextSong.title}`
                      : 'Fin de la Odisea'}
                  </span>
                </div>
                <ChevronRight size={18} aria-hidden="true" />
              </button>
            </nav>

            <div className="shortcuts-hint">
              <span>
                <span className="kbd">P</span> Anterior
              </span>
              <span>
                <span className="kbd">N</span> Siguiente
              </span>
              <span>
                <span className="kbd">C</span> Modo cine
              </span>
            </div>
          </article>
        </section>

        {!cinemaMode && (
          <PlaylistSidebar
            currentSongNumber={currentSong.number}
            watchedNumbers={watchedNumbers}
            actFilter={actFilter}
            sagaFilter={sagaFilter}
            searchQuery={searchQuery}
            onChangeAct={setActFilter}
            onChangeSaga={setSagaFilter}
            onChangeSearch={setSearchQuery}
            onSelectSong={(song) => selectSong(song, true)}
          />
        )}
      </main>

      {watchedNumbers.size > 0 && (
        <footer className="site-footer">
          <button type="button" className="reset-link" onClick={handleResetProgress}>
            Reiniciar progreso
          </button>
        </footer>
      )}
    </div>
  );
}
