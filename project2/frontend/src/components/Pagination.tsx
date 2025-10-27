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
    <nav className="Pagination-control" aria-label="Side-navigasjon for søkeresultater">
      <button
        className="chip"
        onClick={onFirst}
        disabled={isLoading || atFirst}
      >
        « Første
      </button>
      <button className="chip" onClick={onPrev} disabled={isLoading || atFirst}>
        ← Forrige
      </button>

      <span aria-live="polite" style={{ margin: "0.5rem" }}>
        {totalPages != null
          ? `side ${currentPage} av ${totalPages}`
          : `side ${currentPage}`}
      </span>

      <button className="chip" onClick={onNext} disabled={isLoading || atLast}>
        Neste →
      </button>
      <button className="chip" onClick={onLast} disabled={isLoading || atLast}>
        Siste » {totalPages ?? "feil"}
      </button>
    </nav>
  );
}
