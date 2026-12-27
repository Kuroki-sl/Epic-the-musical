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
import { ExtrasSidebar, type ExtraFilter } from './components/ExtrasSidebar';
import { OdysseyProgress } from './components/OdysseyProgress';
import { PlaylistSidebar, type ActFilter } from './components/PlaylistSidebar';
import { ExtraEmblem, OdysseyCrest, SagaEmblem } from './components/SagaEmblem';
import { YouTubePlayer, type PlayerMedia } from './components/YouTubePlayer';
import {
  formatTrackNumber,
  getTotalDurationLabel,
  getYouTubeWatchUrl,
  SAGA_MAP,
  SONGS,
  type SagaId,
  type Song,
} from './data/epicData';
import {
  EXTRA_CATEGORIES,
  EXTRA_CATEGORY_MAP,
  EXTRAS,
  getExtrasTotalDurationLabel,
  getExtraYouTubeWatchUrl,
  type ExtraCategoryId,
  type ExtraVideo,
} from './data/extrasData';

type AppSection = 'odyssey' | 'extras';

const STORAGE_KEYS = {
  lastSong: 'epic_last_song',
  watched: 'epic_watched_songs',
  lastExtra: 'epic_last_extra',
  watchedExtras: 'epic_watched_extras',
  autoplay: 'epic_autoplay_next',
} as const;

function readInitialSection(): AppSection {
  try {
    const extraParam = new URLSearchParams(window.location.search).get('extra');
    if (extraParam) {
      const parsed = Number.parseInt(extraParam, 10);
      if (parsed >= 1 && parsed <= EXTRAS.length) return 'extras';
    }
  } catch {
    // Ignore URL errors
  }
  return 'odyssey';
}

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

function readInitialExtraNumber(): number {
  try {
    const param = new URLSearchParams(window.location.search).get('extra');
    if (param) {
      const parsed = Number.parseInt(param, 10);
      if (parsed >= 1 && parsed <= EXTRAS.length) return parsed;
    }
    const saved = localStorage.getItem(STORAGE_KEYS.lastExtra);
    if (saved) {
      const parsed = Number.parseInt(saved, 10);
      if (parsed >= 1 && parsed <= EXTRAS.length) return parsed;
    }
  } catch {
    // Ignore storage errors
  }
  return 1;
}

function readNumberSetFromStorage(key: string): Set<number> {
  try {
    const raw = localStorage.getItem(key);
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
  const [section, setSection] = useState<AppSection>(readInitialSection);

  const [currentNumber, setCurrentNumber] = useState<number>(readInitialSongNumber);
  const [watchedNumbers, setWatchedNumbers] = useState<Set<number>>(() =>
    readNumberSetFromStorage(STORAGE_KEYS.watched),
  );

  const [currentExtraNumber, setCurrentExtraNumber] = useState<number>(readInitialExtraNumber);
  const [watchedExtras, setWatchedExtras] = useState<Set<number>>(() =>
    readNumberSetFromStorage(STORAGE_KEYS.watchedExtras),
  );

  const [autoAdvance, setAutoAdvance] = useState<boolean>(readInitialAutoplay);
  const [hasStarted, setHasStarted] = useState<boolean>(false);
  const [cinemaMode, setCinemaMode] = useState<boolean>(false);
  const [countdown, setCountdown] = useState<number | null>(null);

  const [actFilter, setActFilter] = useState<ActFilter>('all');
  const [sagaFilter, setSagaFilter] = useState<SagaId | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const [extraFilter, setExtraFilter] = useState<ExtraFilter>('all');
  const [extraSearchQuery, setExtraSearchQuery] = useState<string>('');

  const totalDuration = useMemo(() => getTotalDurationLabel(), []);
  const extrasTotalDuration = useMemo(() => getExtrasTotalDurationLabel(), []);

  // Active Odyssey item
  const currentIndex = Math.max(0, currentNumber - 1);
  const currentSong = SONGS[currentIndex];
  const currentSaga = SAGA_MAP[currentSong.sagaId];
  const prevSong = currentIndex > 0 ? SONGS[currentIndex - 1] : null;
  const nextSong = currentIndex < SONGS.length - 1 ? SONGS[currentIndex + 1] : null;

  // Active Extra item
  const currentExtraIndex = Math.max(0, currentExtraNumber - 1);
  const currentExtra = EXTRAS[currentExtraIndex];
  const currentExtraCategory = EXTRA_CATEGORY_MAP[currentExtra.categoryId];
  const prevExtra = currentExtraIndex > 0 ? EXTRAS[currentExtraIndex - 1] : null;
  const nextExtra = currentExtraIndex < EXTRAS.length - 1 ? EXTRAS[currentExtraIndex + 1] : null;

  const isExtras = section === 'extras';

  const activeTheme = isExtras ? currentExtraCategory : currentSaga;
  const dynamicThemeStyle = {
    '--saga-accent': activeTheme.accent,
    '--saga-secondary': activeTheme.accentSecondary,
    '--saga-glow': activeTheme.glow,
    '--saga-bg': activeTheme.bgTint,
  } as CSSProperties;

  const activeWatchedCount = isExtras ? watchedExtras.size : watchedNumbers.size;
  const activeTotalCount = isExtras ? EXTRAS.length : SONGS.length;
  const watchedRatio = activeTotalCount > 0 ? activeWatchedCount / activeTotalCount : 0;
  const isCurrentWatched = isExtras
    ? watchedExtras.has(currentExtra.number)
    : watchedNumbers.has(currentSong.number);

  const activeMedia: PlayerMedia = isExtras
    ? {
        videoId: currentExtra.videoId,
        title: currentExtra.title,
        duration: currentExtra.duration,
        creator: currentExtra.creator,
        subline: `#${formatTrackNumber(currentExtra.number)} · ${currentExtraCategory.name}`,
        watchUrl: getExtraYouTubeWatchUrl(currentExtra.videoId, currentExtra.categoryId),
      }
    : {
        videoId: currentSong.videoId,
        title: currentSong.title,
        duration: currentSong.duration,
        creator: currentSong.creator,
        subline: `#${formatTrackNumber(currentSong.number)} · ${currentSaga.name} · ${currentSaga.location}`,
        watchUrl: getYouTubeWatchUrl(currentSong.videoId),
      };

  const renderActiveEmblem = useCallback(
    (size: number, className: string) =>
      isExtras ? (
        <ExtraEmblem categoryId={currentExtra.categoryId} size={size} className={className} />
      ) : (
        <SagaEmblem sagaId={currentSaga.id} size={size} className={className} />
      ),
    [isExtras, currentExtra.categoryId, currentSaga.id],
  );

  // Persist current selection & sync URL query param without reloading
  useEffect(() => {
    const url = new URL(window.location.href);
    if (section === 'extras') {
      try {
        localStorage.setItem(STORAGE_KEYS.lastExtra, String(currentExtra.number));
      } catch {
        // Ignore storage errors
      }
      url.searchParams.delete('cancion');
      url.searchParams.set('extra', String(currentExtra.number));
      document.title = `${currentExtra.title} · Extras — EPIC: The Musical`;
    } else {
      try {
        localStorage.setItem(STORAGE_KEYS.lastSong, String(currentSong.number));
      } catch {
        // Ignore storage errors
      }
      url.searchParams.delete('extra');
      url.searchParams.set('cancion', String(currentSong.number));
      document.title = `${currentSong.title} — EPIC: The Musical`;
    }
    window.history.replaceState({}, '', url.toString());
  }, [section, currentSong.number, currentSong.title, currentExtra.number, currentExtra.title]);

  // Persist watched Odyssey songs
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.watched, JSON.stringify(Array.from(watchedNumbers)));
    } catch {
      // Ignore storage errors
    }
  }, [watchedNumbers]);

  // Persist watched Extras
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.watchedExtras, JSON.stringify(Array.from(watchedExtras)));
    } catch {
      // Ignore storage errors
    }
  }, [watchedExtras]);

  // Persist autoplay preference
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.autoplay, String(autoAdvance));
    } catch {
      // Ignore storage errors
    }
  }, [autoAdvance]);

  const markWatched = useCallback(
    (itemNumber: number) => {
      if (section === 'extras') {
        setWatchedExtras((prev) => {
          if (prev.has(itemNumber)) return prev;
          const next = new Set(prev);
          next.add(itemNumber);
          return next;
        });
      } else {
        setWatchedNumbers((prev) => {
          if (prev.has(itemNumber)) return prev;
          const next = new Set(prev);
          next.add(itemNumber);
          return next;
        });
      }
    },
    [section],
  );

  const switchSection = useCallback((nextSection: AppSection) => {
    setCountdown(null);
    setSection(nextSection);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const selectSong = useCallback((song: Song, startPlayback = true) => {
    setCountdown(null);
    setCurrentNumber(song.number);
    if (startPlayback) {
      setHasStarted(true);
    }
  }, []);

  const selectExtra = useCallback((extra: ExtraVideo, startPlayback = true) => {
    setCountdown(null);
    setCurrentExtraNumber(extra.number);
    if (startPlayback) {
      setHasStarted(true);
    }
  }, []);

  const hasNext = isExtras ? nextExtra !== null : nextSong !== null;
  const hasPrev = isExtras ? prevExtra !== null : prevSong !== null;

  const goPrev = useCallback(() => {
    if (isExtras) {
      if (prevExtra) selectExtra(prevExtra, hasStarted);
    } else if (prevSong) {
      selectSong(prevSong, hasStarted);
    }
  }, [isExtras, prevExtra, prevSong, selectExtra, selectSong, hasStarted]);

  const goNext = useCallback(() => {
    if (isExtras) {
      if (nextExtra) selectExtra(nextExtra, hasStarted);
    } else if (nextSong) {
      selectSong(nextSong, hasStarted);
    }
  }, [isExtras, nextExtra, nextSong, selectExtra, selectSong, hasStarted]);

  const handleVideoEnded = useCallback(() => {
    if (isExtras) {
      markWatched(currentExtra.number);
      if (autoAdvance && nextExtra) {
        setCountdown(3);
      }
    } else {
      markWatched(currentSong.number);
      if (autoAdvance && nextSong) {
        setCountdown(3);
      }
    }
  }, [isExtras, markWatched, currentExtra.number, currentSong.number, autoAdvance, nextExtra, nextSong]);

  // Auto-advance countdown timer
  useEffect(() => {
    if (countdown === null) return;
    if (countdown <= 0) {
      setCountdown(null);
      if (isExtras && nextExtra) {
        setCurrentExtraNumber(nextExtra.number);
        setHasStarted(true);
      } else if (!isExtras && nextSong) {
        setCurrentNumber(nextSong.number);
        setHasStarted(true);
      }
      return;
    }
    const timer = window.setTimeout(() => {
      setCountdown((prev) => (prev === null ? null : prev - 1));
    }, 1000);
    return () => window.clearTimeout(timer);
  }, [countdown, isExtras, nextExtra, nextSong]);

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
    if (isExtras) {
      setWatchedExtras((prev) => {
        const next = new Set(prev);
        if (next.has(currentExtra.number)) {
          next.delete(currentExtra.number);
        } else {
          next.add(currentExtra.number);
        }
        return next;
      });
    } else {
      setWatchedNumbers((prev) => {
        const next = new Set(prev);
        if (next.has(currentSong.number)) {
          next.delete(currentSong.number);
        } else {
          next.add(currentSong.number);
        }
        return next;
      });
    }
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

  const handleSelectExtraCategorySegment = (categoryId: ExtraCategoryId) => {
    setExtraFilter(categoryId);
    setExtraSearchQuery('');
    const firstExtra = EXTRAS.find((item) => item.categoryId === categoryId);
    if (firstExtra) {
      selectExtra(firstExtra, hasStarted);
    }
  };

  const handleResetProgress = () => {
    if (isExtras) {
      if (window.confirm('¿Reiniciar el progreso de extras vistos?')) {
        setWatchedExtras(new Set());
      }
    } else if (window.confirm('¿Reiniciar el progreso de animaciones vistas?')) {
      setWatchedNumbers(new Set());
    }
  };

  const nextTitle = isExtras ? nextExtra?.title : nextSong?.title;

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
              <div className="brand-sub">
                {isExtras
                  ? `${EXTRAS.length} extras · ${extrasTotalDuration}`
                  : `Las 40 animaciones · ${totalDuration}`}
              </div>
            </div>
          </div>

          <nav className="section-nav" aria-label="Secciones">
            <button
              type="button"
              className={`section-nav-btn${!isExtras ? ' is-active' : ''}`}
              aria-current={!isExtras ? 'page' : undefined}
              onClick={() => switchSection('odyssey')}
            >
              La Odisea
            </button>
            <button
              type="button"
              className={`section-nav-btn${isExtras ? ' is-active' : ''}`}
              aria-current={isExtras ? 'page' : undefined}
              onClick={() => switchSection('extras')}
            >
              Extras
            </button>
          </nav>

          <div className="header-actions">
            <div
              className="progress-chip"
              title={
                isExtras
                  ? 'Extras marcados como vistos'
                  : 'Animaciones marcadas como vistas'
              }
            >
              <span className="progress-meter-mini" aria-hidden="true">
                <span
                  className="progress-meter-mini-fill"
                  style={{ transform: `scaleX(${watchedRatio})` }}
                />
              </span>
              <span>
                {activeWatchedCount} / {activeTotalCount} vistas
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
              title="Reproducir automáticamente el siguiente video al terminar"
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

      {isExtras ? (
        <nav className="odyssey-voyage" aria-label="Categorías de extras">
          <div className="odyssey-track is-extras">
            {EXTRA_CATEGORIES.map((category) => {
              const items = EXTRAS.filter((item) => item.categoryId === category.id);
              const watchedCount = items.filter((item) => watchedExtras.has(item.number)).length;
              const ratio = items.length > 0 ? watchedCount / items.length : 0;
              const isCurrent = category.id === currentExtra.categoryId;
              const isComplete = items.length > 0 && watchedCount === items.length;

              return (
                <button
                  key={category.id}
                  type="button"
                  className={`voyage-stop${isCurrent ? ' is-current' : ''}${isComplete ? ' is-complete' : ''}`}
                  style={{ '--seg-accent': category.accent } as CSSProperties}
                  onClick={() => handleSelectExtraCategorySegment(category.id)}
                  aria-current={isCurrent ? 'step' : undefined}
                  title={`${category.name} (${watchedCount}/${items.length} vistas)`}
                >
                  <div className="voyage-stop-meta">
                    <span className="voyage-numeral">{category.romanNumeral}</span>
                    <span className="voyage-count">
                      {watchedCount}/{items.length}
                    </span>
                  </div>

                  <div className="voyage-stop-main">
                    <ExtraEmblem categoryId={category.id} size={17} className="voyage-emblem" />
                    <span className="voyage-name">{category.shortName}</span>
                  </div>

                  <div className="voyage-rail" aria-hidden="true">
                    <div
                      className="voyage-rail-fill"
                      style={{ transform: `scaleX(${ratio})` }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </nav>
      ) : (
        <OdysseyProgress
          currentSagaId={currentSaga.id}
          watchedNumbers={watchedNumbers}
          onSelectSaga={handleSelectSagaSegment}
        />
      )}

      <main className={`main-layout${cinemaMode ? ' is-cinema' : ''}`}>
        <section className="stage-column" aria-label="Escenario principal">
          <YouTubePlayer
            media={activeMedia}
            renderEmblem={renderActiveEmblem}
            hasStarted={hasStarted}
            onRequestPlay={() => setHasStarted(true)}
            onEnded={handleVideoEnded}
            onNext={goNext}
            hasNext={hasNext}
            countdown={countdown}
            nextTitle={nextTitle}
            onCancelCountdown={() => setCountdown(null)}
            onSkipCountdown={() => {
              setCountdown(null);
              if (isExtras && nextExtra) {
                selectExtra(nextExtra, true);
              } else if (!isExtras && nextSong) {
                selectSong(nextSong, true);
              }
            }}
          />

          <article className="scene-folio">
            <div className="folio-header">
              <div className="folio-title-block">
                <h1 className="song-title-main">{activeMedia.title}</h1>
                <div className="scene-meta-ledger">
                  <span className="meta-saga">
                    {renderActiveEmblem(16, 'meta-saga-emblem')}
                    <span>{isExtras ? currentExtraCategory.name : currentSaga.name}</span>
                  </span>
                  <span className="meta-sep" aria-hidden="true">
                    /
                  </span>
                  <span className="meta-item">
                    {isExtras
                      ? `Extras · #${formatTrackNumber(currentExtra.number)} de ${EXTRAS.length}`
                      : `Acto ${currentSaga.act === 1 ? 'I' : 'II'} · #${formatTrackNumber(currentSong.number)} de ${SONGS.length}`}
                  </span>
                  <span className="meta-sep" aria-hidden="true">
                    /
                  </span>
                  <span className="meta-item">
                    <Clock size={13} aria-hidden="true" />
                    <span>{activeMedia.duration}</span>
                  </span>
                  {!isExtras && currentSong.hasSpanishSub && (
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
                  href={activeMedia.watchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink size={15} />
                  <span>YouTube</span>
                </a>
              </div>
            </div>

            <div className="folio-body">
              <p className="saga-tagline">
                {isExtras ? currentExtraCategory.tagline : currentSaga.tagline}
              </p>
              <p className="creator-line">
                Animación / canal: <strong>{activeMedia.creator}</strong>
                {!isExtras && (
                  <>
                    <span className="meta-sep" aria-hidden="true">
                      ·
                    </span>
                    <span className="location-note">{currentSaga.location}</span>
                  </>
                )}
              </p>
            </div>

            <nav className="nav-row" aria-label="Navegación entre videos">
              <button
                type="button"
                className="nav-card"
                onClick={goPrev}
                disabled={!hasPrev}
              >
                <ChevronLeft size={18} aria-hidden="true" />
                <div className="nav-card-text">
                  <span className="nav-card-label">Anterior</span>
                  <span className="nav-card-title">
                    {isExtras
                      ? prevExtra
                        ? `#${formatTrackNumber(prevExtra.number)} · ${prevExtra.title}`
                        : 'Inicio de Extras'
                      : prevSong
                        ? `#${formatTrackNumber(prevSong.number)} · ${prevSong.title}`
                        : 'Inicio de la Odisea'}
                  </span>
                </div>
              </button>

              <button
                type="button"
                className="nav-card is-next"
                onClick={goNext}
                disabled={!hasNext}
              >
                <div className="nav-card-text">
                  <span className="nav-card-label">Siguiente</span>
                  <span className="nav-card-title">
                    {isExtras
                      ? nextExtra
                        ? `#${formatTrackNumber(nextExtra.number)} · ${nextExtra.title}`
                        : 'Fin de Extras'
                      : nextSong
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

        {!cinemaMode &&
          (isExtras ? (
            <ExtrasSidebar
              currentExtraNumber={currentExtra.number}
              watchedExtras={watchedExtras}
              categoryFilter={extraFilter}
              searchQuery={extraSearchQuery}
              onChangeCategory={setExtraFilter}
              onChangeSearch={setExtraSearchQuery}
              onSelectExtra={(extra) => selectExtra(extra, true)}
            />
          ) : (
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
          ))}
      </main>

      {activeWatchedCount > 0 && (
        <footer className="site-footer">
          <button type="button" className="reset-link" onClick={handleResetProgress}>
            {isExtras ? 'Reiniciar progreso de extras' : 'Reiniciar progreso'}
          </button>
        </footer>
      )}
    </div>
  );
}
