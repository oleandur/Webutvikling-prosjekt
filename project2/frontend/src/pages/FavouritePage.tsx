// pages/FavouritePage.tsx  (oppdatert til hook + presentere)
import { useMemo } from "react";
import "../styles/global.css";
import NavBar from "../components/common/NavBar";
import Footer from "../components/common/Footer";
import { useQuery } from "@apollo/client";
import { ME } from "../graphql/auth";
import { useMyFavourites } from "../hooks/useMyFavourites";
import FavouriteList from "../components/favourites/FavouriteList";
import FavouritesEmptyState from "../components/favourites/FavouritesEmptyState";

export default function FavouritePage() {
  const { data: meData, loading: loadingMe } = useQuery(ME, {
    fetchPolicy: "cache-and-network",
  });
  const loggedIn = !!meData?.me;

  const { trips, loading, error, count } = useMyFavourites({
    first: 50,
    offset: 0,
  });
  const resultsText = useMemo(() => {
    if (loadingMe || (loggedIn && loading)) return "Laster favoritter…";
    if (!loggedIn) return "Du må være innlogget for å se favoritter.";
    if (error) return "Kunne ikke hente favoritter.";
    if (count === 0) return "Ingen favoritter ennå";
    return `Viser ${count} favoritter`;
  }, [loadingMe, loggedIn, loading, error, count]);

  return (
    <>
      <NavBar />
      <main id="main" className="container">
        <header
          className="page-header"
          style={{ marginTop: "1rem", marginBottom: "1rem" }}
        >
          <h1 className="section__title">Favoritter</h1>
          <p className="subtitle">Se dine tur favoritter!</p>
          <p className="results-info" role="status" aria-live="polite">
            {resultsText}
          </p>
        </header>

        {!loggedIn ? (
          <section aria-labelledby="login-needed" style={{ marginTop: "1rem" }}>
            <h2 id="login-needed" className="sr-only">
              Krever innlogging
            </h2>
            <article className="article-login-needed">
              <p>Logg inn for å se dine favoritter fra databasen.</p>
              <p>
                <a className="knapp" href="/project2/auth">
                  Logg inn
                </a>
              </p>
            </article>
          </section>
        ) : error ? (
          <section style={{ marginTop: "1rem" }}>
            <p style={{ color: "#b00020" }}>{String(error.message)}</p>
          </section>
        ) : count === 0 && !loading ? (
          <FavouritesEmptyState />
        ) : (
          <FavouriteList trips={trips} />
        )}
      </main>
      <Footer />
    </>
  );
}
