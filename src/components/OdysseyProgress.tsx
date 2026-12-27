import { Fragment, useEffect, useRef, type CSSProperties } from 'react';
import { SAGAS, SONGS, type SagaId } from '../data/epicData';
import { SagaEmblem } from './SagaEmblem';

interface OdysseyProgressProps {
  currentSagaId: SagaId;
  watchedNumbers: Set<number>;
  onSelectSaga: (sagaId: SagaId) => void;
}

export function OdysseyProgress({
  currentSagaId,
  watchedNumbers,
  onSelectSaga,
}: OdysseyProgressProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const currentSegRef = useRef<HTMLButtonElement | null>(null);

  const isFirstRunRef = useRef(true);

  useEffect(() => {
    const track = trackRef.current;
    const seg = currentSegRef.current;
    if (!track || !seg) return;

    const scrollCurrentIntoView = (instant: boolean) => {
      if (track.scrollWidth <= track.clientWidth) return;
      const trackRect = track.getBoundingClientRect();
      const segRect = seg.getBoundingClientRect();
      const behavior: ScrollBehavior = instant ? 'auto' : 'smooth';
      if (segRect.left < trackRect.left) {
        track.scrollTo({
          left: Math.max(0, track.scrollLeft - (trackRect.left - segRect.left) - 16),
          behavior,
        });
      } else if (segRect.right > trackRect.right) {
        track.scrollTo({
          left: track.scrollLeft + (segRect.right - trackRect.right) + 32,
          behavior,
        });
      }
    };

    const instant = isFirstRunRef.current;
    isFirstRunRef.current = false;
    scrollCurrentIntoView(instant);

    const rafId = window.requestAnimationFrame(() => scrollCurrentIntoView(instant));
    return () => window.cancelAnimationFrame(rafId);
  }, [currentSagaId]);

  return (
    <nav className="odyssey-voyage" aria-label="Ruta de la Odisea por las nueve sagas">
      <div className="odyssey-track" ref={trackRef}>
        {SAGAS.map((saga, index) => {
          const sagaSongs = SONGS.filter((song) => song.sagaId === saga.id);
          const watchedCount = sagaSongs.filter((song) => watchedNumbers.has(song.number)).length;
          const ratio = sagaSongs.length > 0 ? watchedCount / sagaSongs.length : 0;
          const isCurrent = saga.id === currentSagaId;
          const isComplete = sagaSongs.length > 0 && watchedCount === sagaSongs.length;

          return (
            <Fragment key={saga.id}>
              {index === 5 && (
                <div
                  className="act-caesura"
                  role="separator"
                  aria-label="Separación entre Acto I y Acto II"
                  title="Acto I / Acto II"
                >
                  <span className="act-caesura-line" aria-hidden="true" />
                  <span className="act-caesura-label">II</span>
                  <span className="act-caesura-line" aria-hidden="true" />
                </div>
              )}

              <button
                ref={isCurrent ? currentSegRef : null}
                type="button"
                className={`voyage-stop${isCurrent ? ' is-current' : ''}${isComplete ? ' is-complete' : ''}`}
                style={{ '--seg-accent': saga.accent } as CSSProperties}
                onClick={() => onSelectSaga(saga.id)}
                aria-current={isCurrent ? 'step' : undefined}
                title={`${saga.name} — ${saga.location} (${watchedCount}/${sagaSongs.length} vistas)`}
              >
                <div className="voyage-stop-meta">
                  <span className="voyage-numeral">{saga.romanNumeral}</span>
                  <span className="voyage-count">
                    {watchedCount}/{sagaSongs.length}
                  </span>
                </div>

                <div className="voyage-stop-main">
                  <SagaEmblem sagaId={saga.id} size={17} className="voyage-emblem" />
                  <span className="voyage-name">{saga.shortName}</span>
                </div>

                <div className="voyage-rail" aria-hidden="true">
                  <div
                    className="voyage-rail-fill"
                    style={{ transform: `scaleX(${ratio})` }}
                  />
                </div>
              </button>
            </Fragment>
          );
        })}
      </div>
    </nav>
  );
}
