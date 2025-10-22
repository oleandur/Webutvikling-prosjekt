import { useEffect, useState, useMemo } from "react";
import "../styles/global.css";
import NavBar from "../components/NavBar";
import TripCard, { type Trip } from "../components/TripCard";

import {
  getAllFavourites,
  removeFavourite,
  clearFavourites,
  subscribe,
} from "../lib/favourites";

export default function FavouritePage() {
  const [favs, setFavs] = useState<Trip[]>([]);

  useEffect(() => {
    setFavs(getAllFavourites());
    const unsub = subscribe(() => setFavs(getAllFavourites()));
    return unsub;
  }, []);

  const count = favs.length;
  const hasFavs = count > 0;

  const ariaStatus = useMemo(
    () => (hasFavs ? `Viser ${count} favoritter` : "Ingen favoritter enda"),
    [hasFavs, count]
  );

  return (
    <>
      <NavBar />

      <main id="main" className="container">
        <header className="page-header" style={{ marginTop: "1rem", marginBottom: "1rem" }}>
          <h1>Favoritter</h1>
          <p className="results-info" role="status" aria-live="polite">
            {ariaStatus}
          </p>

          {hasFavs && (
            <menu className="filters" aria-label="Favoritt-kommandoer">
              <li>
                <button
                  type="button"
                  className="chip"
                  onClick={() => {
                    if (confirm("Vil du tømme alle favoritter?")) {
                      clearFavourites();
                      setFavs([]);
                    }
                  }}
                >
                  Tøm alle
                </button>
              </li>
            </menu>
          )}
        </header>

        {!hasFavs ? (
  <section aria-labelledby="empty-title" style={{ marginTop: "2rem" }}>
    <h2 id="empty-title" className="sr-only">Tom tilstand</h2>
    <article
      style={{
        padding: "1rem",
        border: "1px solid var(--border, #ddd)",
        borderRadius: 12,
        background: "var(--panel, #fafafa)",
      }}
    >
      <p>
        Du har ikke lagt til noen favoritter ennå. Åpne en tur og merk den som
        favoritt (⭐), så dukker den opp her.
      </p>
    </article>
  </section>
) : (
  <section aria-labelledby="fav-results" style={{ marginTop: "1rem" }}>
    <h2 id="fav-results" className="sr-only">Favorittresultater</h2>
    <ul
      className="cards-list"
      aria-label="Liste over favoritt-turer"
      aria-live="polite"
    >
      {favs.map((trip) => (
        <TripCard key={trip.id} trip={trip} />
      ))}
    </ul>

    <section style={{ marginTop: "1rem" }}>
      <details>
        <summary>Administrer enkeltvis</summary>
        <ul
          className="filters"
          aria-label="Fjern enkeltfavoritter"
          style={{ marginTop: "0.5rem" }}
        >
          {favs.map((t) => (
            <li key={`rm-${t.id}`}>
              <button
                type="button"
                className="chip"
                onClick={() => {
                  removeFavourite(t.id);
                  setFavs(getAllFavourites());
                }}
                aria-label={`Fjern ${t.navn} fra favoritter`}
                title={`Fjern ${t.navn}`}
              >
                Fjern {t.navn}
              </button>
            </li>
          ))}
        </ul>
      </details>
    </section>
  </section>
)}
      </main>

      <footer className="container">
        <small>{new Date().getFullYear()} Ut på tur!</small>
      </footer>
    </>
  );
}
