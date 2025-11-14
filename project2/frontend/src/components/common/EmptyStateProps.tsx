import "../../styles/global.css";

type EmptyStateProps = {
  q?: string;
  hasActiveFilters?: boolean;
  onClearAll: () => void;
  onClearSearch?: () => void;
};

export default function EmptyState({
  q,
  hasActiveFilters = false,
  onClearAll,
  onClearSearch,
}: EmptyStateProps) {
  const hasSearch = Boolean(q && q.trim().length > 0);

  return (
    <section
      aria-labelledby="empty-title"
      className="empty-state"
      style={{
        padding: "2rem",
        borderRadius: "1rem",
        border: "1px solid #e5e7eb",
        textAlign: "center",
        margin: "2rem 0",
      }}
    >
      <h3 id="empty-title" style={{ marginBottom: ".25rem" }}>
        Ingen treff
      </h3>
      <p style={{ marginBottom: "1rem", color: "#6b7280" }}>
        {hasSearch || hasActiveFilters ? (
          <>
            Vi fant ingen turer som matcher{" "}
            {hasSearch && (
              <>
                søket «<strong>{q}</strong>»
                {hasActiveFilters ? " og filtrene dine" : ""}
              </>
            )}
            {!hasSearch && hasActiveFilters && "filtrene dine"}.
          </>
        ) : (
          "Vi har ingen turer å vise akkurat nå."
        )}
      </p>

      {(hasActiveFilters || hasSearch) && (
        <main
          style={{ display: "flex", gap: ".5rem", justifyContent: "center" }}
        >
          {hasSearch && onClearSearch && (
            <button className="clear-btn" onClick={onClearSearch}>
              Fjern søk
            </button>
          )}
          <button className="clear-btn" onClick={onClearAll}>
            Nullstill filtre
          </button>
        </main>
      )}

      <ul
        style={{
          marginTop: "1rem",
          listStyle: "disc",
          display: "inline-block",
          textAlign: "left",
          color: "#6b7280",
        }}
      >
        <li>Kontroller stavemåten</li>
        <li>Fjern ett eller flere filtre</li>
      </ul>
    </section>
  );
}
