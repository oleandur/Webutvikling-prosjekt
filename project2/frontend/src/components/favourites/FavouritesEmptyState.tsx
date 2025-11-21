export default function FavouritesEmptyState() {
  return (
    <section aria-labelledby="empty-title" style={{ marginTop: "2rem" }}>
      <h2 id="empty-title" className="sr-only">
        Tom tilstand
      </h2>
      <article className="empty-title-box"
        style={{
          padding: "1rem",
          border: "1px solid var(--border, #ddd)",
          borderRadius: 12,
          background: "var(--panel, #fafafa)",
        }}
      >
        <p>
          Du har ikke lagt til noen favoritter ennå. Merk en tur som favoritt
          (⭐), så dukker den opp her.
        </p>
      </article>
    </section>
  );
}
