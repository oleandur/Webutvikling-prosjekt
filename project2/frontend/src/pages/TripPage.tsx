import { useEffect, useMemo } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import "../styles/global.css";
import "../styles/TripPage.css";

import type { Trip } from "../components/TripCard";
import NavBar from "../components/NavBar";
import { useQuery } from "@apollo/client";
import { GET_TUR } from "../graphql/queries";
import { ME } from "../graphql/auth";
import ReviewsSection from "../components/ReviewsSection";
import { mapVanske } from "../utils/turUtils";
import Footer from "../components/Footer";

function cap(s: string): string {
  return s ? s.charAt(0).toUpperCase() + s.slice(1) : "";
}
function activityLabel(t: string): string {
  switch (t) {
    case "fot":
      return "Fottur";
    case "ski":
      return "Skitur";
    case "sykkel":
      return "Sykkeltur";
    default:
      return cap(t);
  }
}
function activityIcon(t: string): string {
  switch (t) {
    case "fot":
      return "🥾";
    case "ski":
      return "🎿";
    case "sykkel":
      return "🚴";
    default:
      return "🧭";
  }
}

// function mapVanske(v?: string): "lett" | "middels" | "vanskelig" {
//   switch (v) {
//     case "LETT": return "lett";
//     case "MODERAT": return "middels";
//     case "VANSKELIG": return "vanskelig";
//     default: return "middels";
//   }
// }

export default function TripPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { data: meData } = useQuery(ME);

  const turId = id ? Number(id) : undefined;
  const { data, loading, error } = useQuery(GET_TUR, {
    variables: { id },
    skip: !id,
    fetchPolicy: "cache-and-network",
  });

  const trip: Trip | undefined = useMemo(() => {
    const t = data?.tur;
    if (!t) return undefined;
    return {
      id: Number(t.id),
      navn: t.navn,
      lokasjon: t.lokasjon ?? "",
      turtype: (t.turtype ?? "ANNET").toString().toLowerCase(),
      info: {
        lengde: t.lengdeKm != null ? `${t.lengdeKm} km` : "–",
        tid: t.tid ?? "–",
        høydemeter: t.hoydemeter != null ? `${t.hoydemeter} hm` : "–",
      },
      vanskelighetsgrad: mapVanske(t.vanskelighetsgrad),
      bilder: {
        galleri: t.bilderGalleri ?? "",
        sti: t.bilderSti ?? "",
      },
    };
  }, [data]);

  useEffect(() => {
    window.scrollTo(0, 0);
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
        <main id="main" className="container">
          <h1>Kunne ikke laste turen</h1>
          <p>{String(error.message)}</p>
          <p>
            <button className="knapp" onClick={() => navigate(-1)}>
              ← Tilbake
            </button>
          </p>
        </main>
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
                <Link to="/">Forside</Link>
              </li>
              <li aria-current="page">Ukjent tur</li>
            </ol>
          </nav>
          <h1>Fant ikke turen</h1>
          <p>
            Beklager, turen med id <code>{id}</code> finnes ikke.
          </p>
          <p>
            <Link className="link" to="/">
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
  } = trip;

  const vanskelighetEtikett = cap(vanskelighetsgrad);

  return (
    <>
      <NavBar />

      <main id="main" className="container">
        <section className="turnavn">
          <h1>{navn}</h1>
        </section>

        {/* Bilde */}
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

        {/* Innholdsgrid */}
        <article className="innholdsgrid" aria-labelledby="seksjon-om-turen">
          <section className="hovedinnhold" aria-labelledby="seksjon-om-turen">
            <h2 id="seksjon-om-turen">Om turen</h2>
            <p>
              Dette er en {activityLabel(turtype).toLowerCase()} i{" "}
              {cap(lokasjon ?? "")}. Vurder vær og føre før avgang, og ta med
              nødvendig utstyr for sikker ferdsel.
            </p>

            <nav aria-label="Sekundær navigasjon" className="bunnnav">
              <ul className="knapperad">
                <li>
                  <button
                    type="button"
                    className="knapp"
                    onClick={() => navigate(-1)}
                    aria-label="Gå tilbake til forrige side"
                  >
                    ← Tilbake
                  </button>
                </li>
                <li>
                  <Link to="/liste" className="knapp sekundar">
                    Flere turer
                  </Link>
                </li>
              </ul>
            </nav>
          </section>

          {/* Sticky fakta-panel */}
          <aside className="fakta-panel" aria-labelledby="fakta-tittel">
            <h2 id="fakta-tittel">Fakta</h2>
            <dl className="fakta-liste">
              <dt>Type</dt>
              <dd>
                {activityIcon(turtype)} {activityLabel(turtype)}
              </dd>

              <dt>Vanskelighet</dt>
              <dd>{vanskelighetEtikett}</dd>

              <dt>Lengde</dt>
              <dd>{lengde}</dd>

              <dt>Tid</dt>
              <dd>
                <time aria-label={`Varighet ${tid}`}>{tid}</time>
              </dd>

              {høydemeter && (
                <>
                  <dt>Høydemeter</dt>
                  <dd>{høydemeter}</dd>
                </>
              )}

              <dt>Område</dt>
              <dd>{cap(lokasjon ?? "")}</dd>
            </dl>
          </aside>
          <ReviewsSection turId={trip.id} />
        </article>
      </main>

      <Footer />
    </>
  );
}
