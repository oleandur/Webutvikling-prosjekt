import { useMemo } from "react";
import "../styles/global.css";
import NavBar from "../components/NavBar";
import TripCard, { type Trip } from "../components/TripCard";
import Footer from "../components/Footer";
import { useQuery } from "@apollo/client";
import { ME } from "../graphql/auth";

// Bruk samme filnavn-stil du foretrekker (britisk), men selve GraphQL-felt/mutasjoner er amerikansk i backend.
import { GET_MY_FAVOURITE_TRIPS } from "../graphql/favourite"; // eller "../graphql/favourite" hos deg

export default function FavouritePage() {
  const { data: meData, loading: loadingMe } = useQuery(ME, {
    fetchPolicy: "cache-and-network",
  });
  const loggedIn = !!meData?.me;

  const { data, loading, error } = useQuery(GET_MY_FAVOURITE_TRIPS, {
    variables: { first: 50, offset: 0 },
    skip: !loggedIn,
    fetchPolicy: "cache-and-network",
  });

  const trips: Trip[] = useMemo(() => {
    if (!loggedIn) return [];
    return (data?.myFavouriteTrips ?? []).map((t: any) => ({
      id: Number(t.id),
      navn: t.navn,
      lokasjon: t.lokasjon ?? "",
      turtype: (t.turtype ?? "ANNET").toString().toLowerCase(),
      info: {
        lengde: t.lengdeKm != null ? `${t.lengdeKm} km` : "–",
        tid: t.tid ?? "–",
        høydemeter: t.hoydemeter != null ? `${t.hoydemeter} hm` : "–",
      },
      vanskelighetsgrad:
        t.vanskelighetsgrad === "LETT"
          ? "lett"
          : t.vanskelighetsgrad === "MODERAT"
            ? "middels"
            : t.vanskelighetsgrad === "VANSKELIG"
              ? "vanskelig"
              : "middels",
      bilder: {
        galleri: t.bilderGalleri ?? "",
        sti: t.bilderSti ?? "",
      },
      isFavourite: true, // dette er jo min favorittliste
    }));
  }, [data, loggedIn]);

  const count = trips.length;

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
            {loadingMe || (loggedIn && loading)
              ? "Laster favoritter…"
              : !loggedIn
                ? "Du må være innlogget for å se favoritter."
                : error
                  ? "Kunne ikke hente favoritter."
                  : count === 0
                    ? "Ingen favoritter ennå"
                    : `Viser ${count} favoritter`}
          </p>
        </header>

        {!loggedIn ? (
          <section aria-labelledby="login-needed" style={{ marginTop: "1rem" }}>
            <h2 id="login-needed" className="sr-only">
              Krever innlogging
            </h2>
            <article
              style={{
                padding: "1rem",
                border: "1px solid var(--border, #ddd)",
                borderRadius: 12,
                background: "var(--panel, #fafafa)",
              }}
            >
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
          <section aria-labelledby="empty-title" style={{ marginTop: "2rem" }}>
            <h2 id="empty-title" className="sr-only">
              Tom tilstand
            </h2>
            <article
              style={{
                padding: "1rem",
                border: "1px solid var(--border, #ddd)",
                borderRadius: 12,
                background: "var(--panel, #fafafa)",
              }}
            >
              <p>
                Du har ikke lagt til noen favoritter ennå. Merk en tur som
                favoritt (⭐), så dukker den opp her.
              </p>
            </article>
          </section>
        ) : (
          <section aria-labelledby="fav-results" style={{ marginTop: "1rem" }}>
            <h2 id="fav-results" className="sr-only">
              Favorittresultater
            </h2>
            <ul
              className="cards-list"
              aria-label="Liste over favoritt-turer"
              aria-live="polite"
            >
              {trips.map((trip) => (
                <TripCard key={trip.id} trip={trip} />
              ))}
            </ul>
          </section>
        )}
      </main>

      <Footer />
    </>
  );
}
