import {
  useLazyQuery,
  useQuery,
  useMutation,
  useApolloClient,
} from "@apollo/client";
import { Link, useNavigate } from "react-router-dom";
import NavBar from "../components/NavBar";
import { ME, LOGOUT } from "../graphql/auth";
import { MY_REVIEWS } from "../graphql/user";
import "../styles/UserPage.css";
import Footer from "../components/Footer";

export default function UserPage() {
  const navigate = useNavigate();
  const client = useApolloClient();

  const {
    data: meData,
    loading,
    error,
  } = useQuery(ME, { fetchPolicy: "cache-and-network" });

  const [
    loadReviews,
    { data: revData, loading: loadingReviews, called, error: reviewsError },
  ] = useLazyQuery(MY_REVIEWS, {
    variables: { first: 20, offset: 0 },
    fetchPolicy: "cache-and-network",
  });

  const [doLogout, { loading: loggingOut }] = useMutation(LOGOUT, {
    onCompleted: async () => {
      await client.clearStore();
      navigate("/", { replace: true });
    },
    onError: () => {
      alert("Kunne ikke logge ut akkurat nå. Prøv igjen.");
    },
  });

  const user = meData?.me;

  if (loading) {
    return (
      <>
        <NavBar />
        <main className="container">
          <p>Laster brukerdata…</p>
        </main>
      </>
    );
  }

  if (error) {
    return (
      <>
        <NavBar />
        <main className="container">
          <h1>Bruker</h1>
          <p>Kunne ikke hente brukerinfo: {String(error.message)}</p>
        </main>
      </>
    );
  }

  return (
    <>
      <NavBar />

      <main className="container user">
        {!user ? (
          <section aria-labelledby="user-not-logged">
            <h2 id="user-not-logged">Bruker</h2>
            <p>Du må være innlogget for å se denne siden.</p>
            <p>
              <Link className="knapp" to="/auth?mode=login">
                Logg inn
              </Link>
            </p>
          </section>
        ) : (
          <>
            {/* Profilkort */}
            <section className="user_card" aria-labelledby="user-title">
              <header className="user_header">
                <span className="user_avatar" aria-hidden="true">
                  <span className="user_avatarEmoji">👤</span>
                </span>
                <div className="user_identity">
                  <h2 id="user-title" className="user_name">
                    {user.displayName ?? user.email}
                  </h2>
                  <p className="user_email">{user.email}</p>
                </div>
              </header>

              <menu
                className="user_actions"
                type="toolbar"
                aria-label="Brukerhandlinger"
              >
                <li>
                  <button
                    className="knapp"
                    type="button"
                    onClick={() => loadReviews()}
                    aria-pressed={called}
                  >
                    {loadingReviews ? "Henter omtaler…" : "Vis mine omtaler"}
                  </button>
                </li>
                <li>
                  <button
                    className="knapp sekundar"
                    type="button"
                    onClick={() => navigate(-1)}
                  >
                    ← Tilbake
                  </button>
                </li>
                <li className="user_actionsRight">
                  <button
                    className="knapp fare"
                    type="button"
                    onClick={() => doLogout()}
                    disabled={loggingOut}
                    aria-busy={loggingOut}
                  >
                    {loggingOut ? "Logger ut…" : "Logg ut"}
                  </button>
                </li>
              </menu>
            </section>

            {/* Omtaleresultater */}
            {called && (
              <section
                className="user_reviews"
                aria-labelledby="user-reviews-title"
              >
                <h2 id="user-reviews-title">Mine omtaler</h2>

                {loadingReviews && <p>Laster omtaler…</p>}
                {reviewsError && (
                  <p>
                    Kunne ikke hente omtaler: {String(reviewsError.message)}
                  </p>
                )}

                {!loadingReviews &&
                  !reviewsError &&
                  (revData?.myReviews?.length ?? 0) === 0 && (
                    <p>Du har ikke skrevet noen omtaler ennå.</p>
                  )}

                <ul
                  className="reviews_grid"
                  aria-label="Liste over dine omtaler"
                >
                  {(revData?.myReviews ?? []).map((r: any) => (
                    <li key={r.id} className="review_card">
                      <header className="review_cardHeader">
                        <span
                          className="review_stars"
                          aria-label={`Rating ${r.rating} av 5`}
                        >
                          {"★".repeat(r.rating)}
                          {"☆".repeat(5 - r.rating)}
                        </span>
                        <small className="review_date">
                          <time dateTime={r.createdAt}>
                            {new Date(r.createdAt).toLocaleString("nb-NO", {
                              dateStyle: "medium",
                              timeStyle: "short",
                            })}
                          </time>
                        </small>
                      </header>

                      {r.melding && <p className="review_text">{r.melding}</p>}

                      <footer className="review_footer">
                        <Link className="knapp sekundar" to={`/tur/${r.turId}`}>
                          Åpne tur
                        </Link>
                      </footer>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </>
        )}
      </main>
      <Footer />
    </>
  );
}
