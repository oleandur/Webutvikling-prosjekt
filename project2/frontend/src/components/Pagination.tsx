import "../styles/Pagination.css";

type Props = {
  currentPage: number;
  totalPages: number | null;
  isLoading?: boolean;
  onFirst: () => void;
  onPrev: () => void;
  onNext: () => void;
  onLast: () => void;
};

export default function Pagination({
  currentPage,
  totalPages,
  isLoading = false,
  onFirst,
  onPrev,
  onNext,
  onLast,
}: Props) {
  const atFirst = currentPage <= 1;
  const atLast = totalPages != null ? currentPage >= totalPages : false;

  return (
    <nav
      className="pagination"
      aria-label="Side-navigasjon for søkeresultater"
      aria-busy={isLoading || undefined}
    >
      <button
        className="page-btn"
        onClick={onFirst}
        disabled={isLoading || atFirst}
        aria-label="Første side"
      >
        « Første
      </button>
      <button
        className="page-btn"
        onClick={onPrev}
        disabled={isLoading || atFirst}
        aria-label="Forrige side"
      >
        ← Forrige
      </button>

      <span className="page-status" aria-live="polite">
        {totalPages != null
          ? `Side ${currentPage} av ${totalPages}`
          : `Side ${currentPage}`}
      </span>

      <button
        className="page-btn"
        onClick={onNext}
        disabled={isLoading || atLast}
        aria-label="Neste side"
      >
        Neste →
      </button>
      <button
        className="page-btn"
        onClick={onLast}
        disabled={isLoading || atLast}
        aria-label="Siste side"
      >
        Siste »
      </button>
    </nav>
  );
}
