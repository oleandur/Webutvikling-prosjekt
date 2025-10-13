import { useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import "../styles/global.css";
import "../styles/TripPage.css";
import data from "../data/mock";
import type { Trip } from "../components/TripCard";
import NavBar from "../components/NavBar"; 

function cap(s: string): string {
  return s ? s.charAt(0).toUpperCase() + s.slice(1) : "";
}
function activityLabel(t: string): string {
  switch (t) {
    case "fot": return "Fottur";
    case "ski": return "Skitur";
    case "sykkel": return "Sykkeltur";
    default: return cap(t);
  }
}
function activityIcon(t: string): string {
  switch (t) {
    case "fot": return "🥾";
    case "ski": return "🎿";
    case "sykkel": return "🚴";
    default: return "🧭";
  }
}

export default function TripPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const trip: Trip | undefined = data.find((t) => String(t.id) === String(id));

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = trip ? `${trip.navn} – Turfinder` : "Tur ikke funnet – Turfinder";
  }, [trip]);

  if (!trip) {
    return (
      <>
        <NavBar /> {/* 👈 legger til navbar */}
        <main id="main" className="container">
          <nav aria-label="Brødsmuler" className="breadcrumbs">
            <ol>
              <li><Link to="/">Forside</Link></li>
              <li aria-current="page">Ukjent tur</li>
            </ol>
          </nav>
          <h1>Fant ikke turen</h1>
          <p>Beklager, turen med id <code>{id}</code> finnes ikke.</p>
          <p><Link className="link" to="/">Tilbake til forsiden</Link></p>
        </main>
      </>
    );
  }

  const {
    navn,
    lokasjon,
    turtype,
    info: { lengde, tid, høydemeter },
    vanskelighetsgrad,
    bilder: { galleri, lokasjon: lokasjonsbilde, sti },
  } = trip;

  const vanskelighetEtikett =
    vanskelighetsgrad === "svært vanskelig" ? "Svært krevende" : cap(vanskelighetsgrad);

  return (
    <>
      <NavBar />

      <main id="main" className="container">
        {/* Bilde */}
        <section className="hero" aria-label="Hovedbilde">
          <figure className="hero_media">
            <img
              className="hero_img"
              src={galleri || sti || lokasjonsbilde}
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
              Dette er en {activityLabel(turtype).toLowerCase()} i {cap(lokasjon)}.
              Vurder vær og føre før avgang, og ta med nødvendig utstyr for sikker ferdsel.
            </p>

            <section aria-labelledby="handlinger">
              <h3 id="handlinger">Handlinger</h3>
              <menu className="knapperad" aria-label="Hurtigvalg">
                <li>
                  <button
                    type="button"
                    className="knapp"
                    onClick={() => alert("Lagt til i favoritter (demo).")}
                  >
                    ★ Legg til i favoritter
                  </button>
                </li>
                <li>
                  <a className="knapp sekundar" href="#anmeldelse">Skriv anmeldelse</a>
                </li>
              </menu>
            </section>

            <section aria-labelledby="anmeldelse-tittel" className="anmeldelse-blokk">
              <h3 id="anmeldelse-tittel">Anmeldelse</h3>
              <form
                id="anmeldelse"
                aria-describedby="anmeldelse-hint"
                className="anmeldelse-skjema"
                onSubmit={(e) => {
                  e.preventDefault();
                  alert("Takk for tilbakemeldingen! (demo)");
                  (e.currentTarget as HTMLFormElement).reset();
                }}
              >
                <p id="anmeldelse-hint" className="skjema-hint">
                  Vurder turen fra 1–5 og skriv gjerne en kort kommentar.
                </p>

                <fieldset>
                  <legend>Vurdering</legend>
                  <label htmlFor="rating">Stjerner (1–5)</label>
                  <input id="rating" name="rating" type="number" min={1} max={5} required aria-required="true" />
                </fieldset>

                <fieldset>
                  <legend>Kommentar</legend>
                  <label htmlFor="kommentar" className="sr-only">Kommentar</label>
                  <textarea id="kommentar" name="kommentar" rows={5} placeholder="Hva syns du om turen?" />
                </fieldset>

                <p>
                  <button type="submit" className="knapp">Send inn</button>
                </p>
              </form>
            </section>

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
                  <Link to="/" className="knapp sekundar">Flere turer</Link>
                </li>
              </ul>
            </nav>
          </section>

          {/* Sticky fakta-panel */}
          <aside className="fakta-panel" aria-labelledby="fakta-tittel">
            <h2 id="fakta-tittel">Fakta</h2>
            <dl className="fakta-liste">
              <dt>Type</dt>
              <dd>{activityIcon(turtype)} {activityLabel(turtype)}</dd>

              <dt>Vanskelighet</dt>
              <dd>{vanskelighetEtikett}</dd>

              <dt>Lengde</dt>
              <dd>{lengde}</dd>

              <dt>Tid</dt>
              <dd><time aria-label={`Varighet ${tid}`}>{tid}</time></dd>

              {høydemeter && (
                <>
                  <dt>Høydemeter</dt>
                  <dd>{høydemeter}</dd>
                </>
              )}

              <dt>Område</dt>
              <dd>{cap(lokasjon)}</dd>
            </dl>
          </aside>
        </article>
      </main>

      <footer className="container">
        <small>{new Date().getFullYear()} Ut på tur!</small>
      </footer>
    </>
  );
}
