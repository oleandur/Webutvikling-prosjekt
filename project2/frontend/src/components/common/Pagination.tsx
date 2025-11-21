import "../../styles/Pagination.css";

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

  if (totalPages !== null && totalPages <= 1) {
    return null;
  }

  const showFirstLast = totalPages !== null && totalPages > 2;

  return (
    <nav
      className="pagination"
      aria-label="Side-navigasjon for søkeresultater"
      aria-busy={isLoading || undefined}
    >
      {showFirstLast && (
        <button
          className="page-btn first"
          onClick={onFirst}
          disabled={isLoading || atFirst}
          aria-label="Første side"
        >
          «
        </button>
      )}
      <button
        className="page-btn prev"
        onClick={onPrev}
        disabled={isLoading || atFirst}
        aria-label="Forrige side"
      >
        ←
      </button>

      <span className="page-status" aria-live="polite">
        {totalPages != null
          ? `${currentPage}/${totalPages}`
          : `Side ${currentPage}`}
      </span>

      <button
        className="page-btn next"
        onClick={onNext}
        disabled={isLoading || atLast}
        aria-label="Neste side"
      >
        →
      </button>
      {showFirstLast && (
        <button
          className="page-btn last"
          onClick={onLast}
          disabled={isLoading || atLast}
          aria-label="Siste side"
        >
          »
        </button>
      )}
    </nav>
  );
}
