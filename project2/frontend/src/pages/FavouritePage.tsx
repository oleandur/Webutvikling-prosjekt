import { useMemo, useState } from "react";
import "../styles/global.css";
import NavBar from "../components/links/NavBar";
import Footer from "../components/links/Footer";
import { useQuery } from "@apollo/client";
import { ME } from "../graphql/auth";
import { useMyFavourites } from "../hooks/favourites/useMyFavourites";
import FavouriteList from "../components/favourites/FavouriteList";
import FavouritesEmptyState from "../components/favourites/FavouritesEmptyState";
import { NavLink } from "react-router-dom";
import Pagination from "../components/common/Pagination";

const PAGE_SIZE = 12;

export default function FavouritePage() {
  const { data: meData, loading: loadingMe } = useQuery(ME, {
    fetchPolicy: "cache-and-network",
  });
  const loggedIn = !!meData?.me;

  const [page, setPage] = useState(1);

  const { trips, loading, error, count } = useMyFavourites({
    first: PAGE_SIZE,
    offset: (page - 1) * PAGE_SIZE,
  });

  const totalPages =
    count > 0 ? Math.max(1, Math.ceil(count / PAGE_SIZE)) : 1;

  const resultsText = useMemo(() => {
    if (loadingMe || (loggedIn && loading)) return "Laster favoritter…";
    if (!loggedIn) return "Du må være innlogget for å se favoritter.";
    if (error) return "Kunne ikke hente favoritter.";
    if (count === 0) return "Ingen favoritter ennå";
    return `Viser ${trips.length} av ${count} favoritter`;
  }, [loadingMe, loggedIn, loading, error, trips, count]);

  return (
    <>
      <NavBar />
      <main id="main" className="container">
        <header
          className="page-header"
          style={{ marginTop: "1rem", marginBottom: "1rem" }}
        >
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
              <p>Logg inn for å se og lagre dine favoritturer.</p>
              <p>
                <NavLink className="knapp" to="/auth">
                  Logg inn
                </NavLink>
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
          <>
            <FavouriteList trips={trips} />
            <Pagination
              currentPage={page}
              totalPages={totalPages}
              isLoading={loading}
              onFirst={() => setPage(1)}
              onPrev={() => setPage((p) => Math.max(1, p - 1))}
              onNext={() => setPage((p) => Math.min(totalPages, p + 1))}
              onLast={() => setPage(totalPages)}
            />
          </>
        )}
      </main>
      <Footer />
    </>
  );
}
