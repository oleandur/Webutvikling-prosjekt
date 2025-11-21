import { useState, useEffect } from "react";
import { Link, NavLink, useNavigate, useParams } from "react-router-dom";
import "../styles/global.css";
import "../styles/TripPage.css";

import NavBar from "../components/links/NavBar";
import Footer from "../components/links/Footer";
import { useTur } from "../hooks/trips/useTur";
import { activityIcon, activityLabel, capitalize } from "../utils/turUtils";
import ReviewsSection from "../components/reviews/ReviewsSection";
import ErrorBoundary from "../components/ui/ErrorBoundary";
import Map from "../components/trips/Map";
import Facts from "../components/trips/Facts";
import FavouriteButton from "../components/trips/FavouriteButton";

export default function TripPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { trip, loading, error } = useTur(id);
  const [showModel, setShowModel] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  const handleShowPopup = () => setShowPopup(prev => !prev);

  useEffect(() => {
    document.title = trip
      ? `${trip.navn} – Turfinder`
      : "Tur ikke funnet – Turfinder";
  }, [trip]);

  if (loading) {
    return (
      <>
        <NavBar />
        <main id="main" className="container">
          <p>Laster tur…</p>
        </main>
      </>
    );
  }
  if (error) {
    return (
      <>
        <NavBar />
        <ErrorBoundary>
          <main id="main" className="container">
            <h1>Kunne ikke laste turen</h1>
            <p>{String(error.message)}</p>
            <p>
              <button className="knapp" onClick={() => navigate(-1)}>
                ← Tilbake
              </button>
            </p>
          </main>
        </ErrorBoundary>
      </>
    );
  }
  if (!trip) {
    return (
      <>
        <NavBar />
        <main id="main" className="container">
          <nav aria-label="Brødsmuler" className="breadcrumbs">
            <ol>
              <li>
                <Link to="/?resetFilters=1">Forside</Link>
              </li>
              <li aria-current="page">Ukjent tur</li>
            </ol>
          </nav>
          <h1>Fant ikke turen</h1>
          <p>
            Beklager, turen med id <code>{id}</code> finnes ikke.
          </p>
          <p>
            <Link className="link" to="/?resetFilters=1">
              Tilbake til forsiden
            </Link>
          </p>
        </main>
      </>
    );
  }

  const {
    navn,
    lokasjon,
    turtype,
    info: { lengde, tid, høydemeter } = {},
    vanskelighetsgrad,
    bilder: { galleri, sti } = {},
    lat,
    lon,
  } = trip;

  const vanskelighetEtikett = capitalize(vanskelighetsgrad);

  return (
    <>
      <NavBar />
      <main id="main" className="container">
        <section className="turnavn">
          <h1>{navn}</h1>
        </section>

        <section className="hero" aria-label="Hovedbilde">
          <figure className="hero_media">
            <img
              className="hero_img"
              src={galleri || sti}
              alt={`${navn} – illustrasjonsbilde`}
              loading="eager"
            />
            <figcaption className="sr-only">{navn}</figcaption>
          </figure>
        </section>

        <article className="innholdsgrid" aria-labelledby="seksjon-om-turen">
          <section className="hovedinnhold" aria-labelledby="seksjon-om-turen">
            <h2 id="seksjon-om-turen">Om turen</h2>
            <p>
              Dette er en {activityLabel(turtype).toLowerCase()} i{" "}
              {capitalize(lokasjon ?? "")}. Vurder vær og føre før avgang, og ta
              med nødvendig utstyr for sikker ferdsel.
            </p>

            <nav aria-label="Sekundær navigasjon" className="bunnnav">
              <ul className="knapperad">
                <li>
                  <button
                    type="button"
                    className="knapp"
                    onClick={() => navigate(-1)}
                    aria-label="Gå tilbake"
                  >
                    ← Tilbake
                  </button>
                </li>
                <li>
                  <Link to="/liste?resetFilters=1" className="knapp sekundar">
                    Flere turer
                  </Link>
                </li>
                <li>
                  <FavouriteButton trip={trip} onShowPopup={handleShowPopup}/>
                </li>
              </ul>
              <span>
                {showPopup && (
                    <span className="popup" >
                      <p>Du må logge inn for å favoritisere.</p>
                      <NavLink to="/auth">Logg inn</NavLink>
                    </span>
                  )}
              </span>
            </nav>
          </section>

          {/* HØYRE KOLONNE (sticky): Facts + Kart */}
          <aside className="hoyre-kolonne" aria-label="Sidepanel">
            <Facts
              typeLabel={activityLabel(turtype)}
              typeIcon={activityIcon(turtype)}
              vanskelighet={vanskelighetEtikett}
              lengde={lengde}
              tid={tid}
              hoydemeter={høydemeter}
              lokasjon={capitalize(lokasjon ?? "")}
            />

            <aside className="fakta-panel" aria-labelledby="kart-tittel">
              <h2 id="kart-tittel">Kart</h2>
              <Map lat={lat} lon={lon} areaPadding={0.2} height={280} />
            </aside>
          </aside>
          <section className="omtaler-seksjon" aria-label="Omtaler">
            <ReviewsSection turId={trip.id} />

            {navn === "Galdhøpiggen" && (
              <>
                <button
                  type="button"
                  className="knapp"
                  onClick={() => setShowModel(!showModel)}
                  aria-label="Vis 3D-modell"
                >
                  {showModel
                    ? "Skjul 3D-modell"
                    : "Vis 3D-modell (Svekker bærekraften til siden)"}
                </button>

                {showModel && (
                  <iframe
                    title="Galdhøpiggen 3D terrain"
                    width="100%"
                    height="480"
                    src="https://sketchfab.com/models/1806902a9d9240e19eab9641c8e37d01/embed?autospin=0.3&autostart=1"
                  ></iframe>
                )}
              </>
            )}
          </section>
        </article>
      </main>
      <Footer />
    </>
  );
}
