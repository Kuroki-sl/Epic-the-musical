import { useEffect, useRef, useState } from 'react';
import { ExternalLink, Play, SkipForward } from 'lucide-react';
import {
  formatTrackNumber,
  getThumbnailUrl,
  getYouTubeWatchUrl,
  SAGA_MAP,
  type Song,
  type ThumbnailQuality,
} from '../data/epicData';
import { SagaEmblem } from './SagaEmblem';

interface YTPlayerInstance {
  loadVideoById: (videoId: string) => void;
  destroy: () => void;
  getPlayerState: () => number;
}

interface YTPlayerEvent {
  data: number;
}

interface YTNamespace {
  Player: new (
    element: HTMLElement | string,
    options: {
      host?: string;
      videoId: string;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: () => void;
        onStateChange?: (event: YTPlayerEvent) => void;
        onError?: (event: YTPlayerEvent) => void;
      };
    },
  ) => YTPlayerInstance;
  PlayerState: {
    ENDED: number;
    PLAYING: number;
    PAUSED: number;
  };
}

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let ytApiPromise: Promise<YTNamespace> | null = null;

function loadYouTubeIframeAPI(): Promise<YTNamespace> {
  if (window.YT?.Player) {
    return Promise.resolve(window.YT);
  }
  if (ytApiPromise) {
    return ytApiPromise;
  }
  ytApiPromise = new Promise<YTNamespace>((resolve) => {
    const prevCallback = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      prevCallback?.();
      if (window.YT) {
        resolve(window.YT);
      }
    };
    const existing = document.querySelector('script[src="https://www.youtube.com/iframe_api"]');
    if (!existing) {
      const script = document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      script.async = true;
      document.head.appendChild(script);
    }
  });
  return ytApiPromise;
}

interface YouTubePlayerProps {
  song: Song;
  hasStarted: boolean;
  onRequestPlay: () => void;
  onEnded: () => void;
  onNext: () => void;
  hasNext: boolean;
  countdown: number | null;
  nextSongTitle?: string;
  onCancelCountdown: () => void;
  onSkipCountdown: () => void;
}

export function YouTubePlayer({
  song,
  hasStarted,
  onRequestPlay,
  onEnded,
  onNext,
  hasNext,
  countdown,
  nextSongTitle,
  onCancelCountdown,
  onSkipCountdown,
}: YouTubePlayerProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const playerRef = useRef<YTPlayerInstance | null>(null);
  const isReadyRef = useRef(false);
  const latestVideoIdRef = useRef(song.videoId);
  const onEndedRef = useRef(onEnded);

  const [isLoading, setIsLoading] = useState(false);
  const [embedError, setEmbedError] = useState<number | null>(null);
  const [thumbQuality, setThumbQuality] = useState<ThumbnailQuality>('maxres');

  const saga = SAGA_MAP[song.sagaId];

  useEffect(() => {
    latestVideoIdRef.current = song.videoId;
  }, [song.videoId]);

  useEffect(() => {
    onEndedRef.current = onEnded;
  }, [onEnded]);

  // Clear error state and retry highest-res thumbnail when switching song
  useEffect(() => {
    setEmbedError(null);
    setThumbQuality('maxres');
  }, [song.videoId]);

  const fallbackThumbnail = () => {
    setThumbQuality((prev) => {
      if (prev === 'maxres') return 'sd';
      if (prev === 'sd') return 'hq';
      return 'hq';
    });
  };

  // Initialize a single persistent YouTube IFrame Player once user initiates playback
  useEffect(() => {
    if (!hasStarted || !hostRef.current) {
      return;
    }

    if (playerRef.current) {
      if (isReadyRef.current) {
        playerRef.current.loadVideoById(song.videoId);
      }
      return;
    }

    let cancelled = false;
    setIsLoading(true);

    const mountNode = document.createElement('div');
    hostRef.current.innerHTML = '';
    hostRef.current.appendChild(mountNode);

    loadYouTubeIframeAPI().then((YT) => {
      if (cancelled) return;

      playerRef.current = new YT.Player(mountNode, {
        host: 'https://www.youtube-nocookie.com',
        videoId: latestVideoIdRef.current,
        playerVars: {
          autoplay: 1,
          rel: 0,
          modestbranding: 1,
          playsinline: 1,
          hl: 'es',
          cc_lang_pref: 'es',
          origin: window.location.origin,
        },
        events: {
          onReady: () => {
            if (cancelled) return;
            isReadyRef.current = true;
            setIsLoading(false);
          },
          onStateChange: (event) => {
            if (event.data === YT.PlayerState.PLAYING) {
              setIsLoading(false);
              setEmbedError(null);
            } else if (event.data === YT.PlayerState.ENDED) {
              onEndedRef.current();
            }
          },
          onError: (event) => {
            setIsLoading(false);
            setEmbedError(event.data);
          },
        },
      });
    });

    return () => {
      cancelled = true;
    };
    // Only run initialization when hasStarted transitions to true;
    // subsequent track changes are handled in the effect below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hasStarted]);

  // Switch active video on the existing player instance without recreating iframe
  useEffect(() => {
    if (hasStarted && playerRef.current && isReadyRef.current) {
      playerRef.current.loadVideoById(song.videoId);
    }
  }, [song.videoId, hasStarted]);

  // Cleanup player on full unmount
  useEffect(() => {
    return () => {
      playerRef.current?.destroy();
      playerRef.current = null;
      isReadyRef.current = false;
    };
  }, []);

  return (
    <div className="proscenium-frame">
      <span className="proscenium-corner is-tl" aria-hidden="true" />
      <span className="proscenium-corner is-tr" aria-hidden="true" />
      <span className="proscenium-corner is-bl" aria-hidden="true" />
      <span className="proscenium-corner is-br" aria-hidden="true" />

      <div className="player-aspect">
        <div ref={hostRef} className="player-host" />

        {!hasStarted && (
          <button
            type="button"
            className="player-facade"
            onClick={onRequestPlay}
            aria-label={`Reproducir ${song.title}`}
          >
            <img
              key={song.videoId}
              className="facade-img"
              src={getThumbnailUrl(song.videoId, thumbQuality)}
              alt={`Miniatura de ${song.title}`}
              decoding="async"
              fetchPriority="high"
              onError={fallbackThumbnail}
              onLoad={(e) => {
                // YouTube serves a 120x90 grey placeholder when maxresdefault/sddefault is absent
                if (e.currentTarget.naturalWidth <= 120 && thumbQuality !== 'hq') {
                  fallbackThumbnail();
                }
              }}
            />
            <div className="facade-scrim" aria-hidden="true" />

            <div className="facade-emblem-wrap" aria-hidden="true">
              <SagaEmblem sagaId={saga.id} size={44} className="facade-emblem" />
            </div>

            <div className="facade-center">
              <div className="facade-play-ring">
                <div className="facade-play-btn">
                  <Play className="facade-play-icon" fill="currentColor" style={{ marginLeft: 3 }} />
                </div>
              </div>
              <span className="facade-hint">Iniciar escena</span>
            </div>

            <div className="facade-meta">
              <div className="facade-meta-text">
                <div className="facade-title">{song.title}</div>
                <div className="facade-subline">
                  #{formatTrackNumber(song.number)} · {saga.name} · {saga.location}
                </div>
              </div>
              <span className="facade-duration">{song.duration}</span>
            </div>
          </button>
        )}

        {hasStarted && isLoading && !embedError && (
          <div className="player-loading" aria-live="polite">
            <SagaEmblem sagaId={saga.id} size={28} className="overlay-emblem" />
            <div className="spinner" aria-hidden="true" />
            <span>Preparando la escena...</span>
          </div>
        )}

        {embedError !== null && (
          <div className="player-overlay" role="alert">
            <SagaEmblem sagaId={saga.id} size={28} className="overlay-emblem" />
            <h3 className="player-overlay-title">Reproducción externa restringida</h3>
            <p className="player-overlay-text">
              YouTube no permite reproducir esta animación de <strong>{song.creator}</strong> de
              forma incrustada (código {embedError}), ya sea por configuración del canal o
              restricciones de derechos de audio. Puedes verla directamente en YouTube o continuar
              con la siguiente.
            </p>
            <div className="overlay-actions">
              <a
                className="btn-primary"
                href={getYouTubeWatchUrl(song.videoId)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <ExternalLink size={16} />
                Ver en YouTube
              </a>
              {hasNext && (
                <button type="button" className="btn-secondary" onClick={onNext}>
                  <SkipForward size={16} />
                  Siguiente animación
                </button>
              )}
            </div>
          </div>
        )}

        {countdown !== null && nextSongTitle && embedError === null && (
          <div className="player-overlay" aria-live="polite">
            <SagaEmblem sagaId={saga.id} size={28} className="overlay-emblem" />
            <h3 className="player-overlay-title">Siguiente escena en {countdown}s</h3>
            <p className="player-overlay-text">
              A continuación: <strong>{nextSongTitle}</strong>
            </p>
            <div className="overlay-actions">
              <button type="button" className="btn-primary" onClick={onSkipCountdown}>
                <SkipForward size={16} />
                Reproducir ahora
              </button>
              <button type="button" className="btn-secondary" onClick={onCancelCountdown}>
                Cancelar
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
