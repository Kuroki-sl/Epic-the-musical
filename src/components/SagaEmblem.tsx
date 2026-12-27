import type { SagaId } from '../data/epicData';
import type { ExtraCategoryId } from '../data/extrasData';

interface SagaEmblemProps {
  sagaId: SagaId;
  size?: number;
  className?: string;
}

export function SagaEmblem({ sagaId, size = 20, className }: SagaEmblemProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      {sagaId === 'troy' && (
        <>
          <path d="M5 19H19" />
          <path d="M8.5 19V14.5L6.5 13L7.5 8.5L10.5 6.5L13 4.5L14 6.5L17.5 8.5L18.5 11L16 11.8L14.5 10.5L13.5 13.5V19" />
          <path d="M10.5 6.5L9.5 11.5" />
          <circle cx="14.5" cy="9.2" r="0.6" fill="currentColor" stroke="none" />
        </>
      )}

      {sagaId === 'cyclops' && (
        <>
          <path d="M3.5 18.5V11C3.5 6.3 7.3 3 12 3C16.7 3 20.5 6.3 20.5 11V18.5" />
          <path d="M6.5 13.2C8.1 10.6 9.9 9.5 12 9.5C14.1 9.5 15.9 10.6 17.5 13.2C15.9 15.8 14.1 16.9 12 16.9C9.9 16.9 8.1 15.8 6.5 13.2Z" />
          <circle cx="12" cy="13.2" r="1.9" />
          <circle cx="12" cy="13.2" r="0.6" fill="currentColor" stroke="none" />
        </>
      )}

      {sagaId === 'ocean' && (
        <>
          <path d="M12 3.5V16.5" />
          <path d="M7.5 5.5V9.5C7.5 11.8 9.5 13.5 12 13.5C14.5 13.5 16.5 11.8 16.5 9.5V5.5" />
          <path d="M12 3.5L10.3 6H13.7L12 3.5Z" fill="currentColor" stroke="none" />
          <path d="M4 18.2C5.6 16.8 7.2 16.8 8.8 18.2C10.4 19.6 12 19.6 13.6 18.2C15.2 16.8 16.8 16.8 18.4 18.2C19.2 18.9 19.8 19.2 20.4 19.2" />
          <path d="M5.5 21C7 19.9 8.5 19.9 10 21C11.5 22.1 13 22.1 14.5 21C16 19.9 17.5 19.9 19 21" />
        </>
      )}

      {sagaId === 'circe' && (
        <>
          <circle cx="12" cy="8.5" r="1.6" />
          <path d="M12 3.5C13.3 4.8 13.3 6 12 6.9C10.7 6 10.7 4.8 12 3.5Z" />
          <path d="M16.3 6C15.9 7.8 14.8 8.4 13.5 7.7C13.7 6.3 14.7 5.6 16.3 6Z" />
          <path d="M16.3 11C14.7 11.4 13.7 10.7 13.5 9.3C14.8 8.6 15.9 9.2 16.3 11Z" />
          <path d="M7.7 11C8.1 9.2 9.2 8.6 10.5 9.3C10.3 10.7 9.3 11.4 7.7 11Z" />
          <path d="M7.7 6C9.3 5.6 10.3 6.3 10.5 7.7C9.2 8.4 8.1 7.8 7.7 6Z" />
          <path d="M12 10.5V20.5" />
          <path d="M8.5 20.5H15.5" />
          <path d="M9.5 16.5C10.4 15.5 11.2 15.2 12 15.2C12.8 15.2 13.6 15.5 14.5 16.5" />
        </>
      )}

      {sagaId === 'underworld' && (
        <>
          <path d="M9.5 5.5H14.5" />
          <path d="M12 3V5.5" />
          <path d="M8.5 8.5L10 6.5H14L15.5 8.5L14.5 14.5H9.5L8.5 8.5Z" />
          <path d="M12 9.2C13 10.5 13 12 12 12.8C11 12 11 10.5 12 9.2Z" fill="currentColor" stroke="none" />
          <path d="M4 17.8C6 16.6 8 16.6 10 17.8C12 19 14 19 16 17.8C18 16.6 19.2 16.9 20 17.6" />
          <path d="M5.5 20.6C7.4 19.5 9.3 19.5 11.2 20.6C13.1 21.7 15 21.7 16.9 20.6C17.8 20.1 18.6 19.9 19.3 20.2" />
        </>
      )}

      {sagaId === 'thunder' && (
        <>
          <path d="M13.8 3.2L7.5 12.2H12.1L10.2 20.8L16.5 11.6H11.9L13.8 3.2Z" />
          <path d="M4.8 7.5C3.6 9.8 3.6 14.2 4.8 16.5" />
          <path d="M19.2 7.5C20.4 9.8 20.4 14.2 19.2 16.5" />
        </>
      )}

      {sagaId === 'wisdom' && (
        <>
          <path d="M12 2.8L20 10L12 21.2L4 10L12 2.8Z" />
          <path d="M7.5 8.8C9.2 8.2 10.8 9 12 10.3C13.2 9 14.8 8.2 16.5 8.8" />
          <circle cx="9.6" cy="11.6" r="1.4" />
          <circle cx="14.4" cy="11.6" r="1.4" />
          <path d="M11 13.8L12 15.8L13 13.8H11Z" fill="currentColor" stroke="none" />
        </>
      )}

      {sagaId === 'vengeance' && (
        <>
          <path d="M12 4C16.4 4 20 7.6 20 12C20 16.4 16.4 20 12 20C8.1 20 5 17.2 4.4 13.5" />
          <path d="M12 7.5C14.5 7.5 16.5 9.5 16.5 12C16.5 14.5 14.5 16.5 12 16.5C9.8 16.5 8 14.8 7.7 12.7" />
          <path d="M3.2 10.8L8.5 9.5L6.8 13L12 11.4" />
          <circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none" />
        </>
      )}

      {sagaId === 'ithaca' && (
        <>
          <path d="M10.5 4C14 5.5 16 8.6 16 12C16 15.4 14 18.5 10.5 20" />
          <path d="M10.5 4V20" />
          <path d="M4.5 12H19.5" />
          <path d="M16.8 9.4L19.8 12L16.8 14.6" />
          <path d="M6.8 10.2L4.5 12L6.8 13.8" />
        </>
      )}
    </svg>
  );
}

interface OdysseyCrestProps {
  size?: number;
  className?: string;
}

export function OdysseyCrest({ size = 30, className }: OdysseyCrestProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <rect
        x="1.5"
        y="1.5"
        width="33"
        height="33"
        rx="3"
        fill="#0D1118"
        stroke="currentColor"
        strokeOpacity="0.48"
        strokeWidth="1.2"
      />
      <rect
        x="4"
        y="4"
        width="28"
        height="28"
        rx="1.5"
        stroke="currentColor"
        strokeOpacity="0.16"
        strokeWidth="0.9"
      />
      <path
        d="M18 7.5V28.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M11.5 11.5V16.8C11.5 20.4 14.4 23.2 18 23.2C21.6 23.2 24.5 20.4 24.5 16.8V11.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M18 6.5L15.7 10.8H20.3L18 6.5Z" fill="currentColor" />
      <path d="M11.5 8.5L9.7 12.2H13.3L11.5 8.5Z" fill="currentColor" />
      <path d="M24.5 8.5L22.7 12.2H26.3L24.5 8.5Z" fill="currentColor" />
      <path
        d="M14.2 26.5H21.8"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

interface ExtraEmblemProps {
  categoryId: ExtraCategoryId;
  size?: number;
  className?: string;
}

export function ExtraEmblem({ categoryId, size = 20, className }: ExtraEmblemProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      {categoryId === 'cut' && (
        <>
          <path d="M6.5 6.5V17.5C6.5 19.2 5.4 20 4.5 20H16.5C18.2 20 19.5 18.7 19.5 17V6.5C19.5 4.8 18.2 3.5 16.5 3.5H8.5C7.4 3.5 6.5 4.4 6.5 5.5" />
          <path d="M6.5 6.5C6.5 5.4 5.6 4.5 4.5 4.5C3.7 4.5 3 5.2 3 6C3 6.8 3.7 7.5 4.5 7.5H6.5" />
          <path d="M12.2 14.2V9.2L15.8 8.3V13" />
          <circle cx="11" cy="14.4" r="1.4" />
          <circle cx="14.6" cy="13.2" r="1.4" />
        </>
      )}

      {categoryId === 'memes' && (
        <>
          <path d="M5 6.2C7.4 4.8 16.6 4.8 19 6.2V12.2C19 16.4 15.8 19.8 12 20.5C8.2 19.8 5 16.4 5 12.2V6.2Z" />
          <path d="M8.2 10.6C8.8 9.6 10.1 9.6 10.7 10.6" />
          <path d="M13.3 10.6C13.9 9.6 15.2 9.6 15.8 10.6" />
          <path d="M8.4 14.2C9.5 16.4 14.5 16.4 15.6 14.2Z" />
        </>
      )}
    </svg>
  );
}
