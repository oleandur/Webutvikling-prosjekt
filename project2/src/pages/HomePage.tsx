import "../global.css"
import data from "../data/mock"
import TripCard, { type Trip } from "../components/TripCard";

export default function HomePage() {
  return (
    <>
      <header className="container">
        <h1 className="sr-only">Turfinder</h1>

        <nav aria-label="Primær">
          <form role="search" aria-label="Søk etter tur" className="searchbar">
            <label htmlFor="q" className="sr-only">Hvor vil du på tur?</label>

            <input
              id="q"
              type="search"
              placeholder="Hvor vil du på tur?"
              className="search-input"
              autoComplete="off"
            />
            <button type="submit" className="search-submit" aria-label="Søk">
                
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                    <circle cx="11" cy="11" r="7" strokeWidth="2" stroke="currentColor" fill="none" />
                    <path d="M20 20l-3.5-3.5" strokeWidth="2" stroke="currentColor" fill="none" />
                </svg>
                <span className="sr-only">Søk</span>
            </button>
          </form>
        </nav>
      </header>

      <main id="main" className="container">
        <section aria-labelledby="hero">
          <p className="breadcrumb">Forside</p>
          <h2 id="hero">Utforsk Norge!</h2>
          <p className="tagline">Finn turer og hytter i hele landet</p>

        </section>

        <section aria-labelledby="filters-title">
          <h3 id="filters-title">Tilpass søket for turforslag</h3>

          {/* Filter-”chips” */}
          <menu className="filters" aria-label="Filtre">
            <li><button type="button" className="chip">Type Tur <span aria-hidden>▾</span></button></li>
            <li><button type="button" className="chip">Gradering <span aria-hidden>▾</span></button></li>
            <li><button type="button" className="chip">Varighet <span aria-hidden>▾</span></button></li>
            <li><button type="button" className="chip">Tilgjengelighet <span aria-hidden>▾</span></button></li>
            <li><button type="button" className="chip">Fler Filter <span aria-hidden>▾</span></button></li>
          </menu>

          <p className="clear"><a href="#">Tøm alle filtrene</a></p>
          <p className="results-info">Viser N av X turforslag som passer dine søkekriterier</p>
        </section>

        <section aria-labelledby="results">
          <h3 id="results" className="sr-only">Resultater</h3>
          <ul className="cards-list" aria-label="Liste av TurCards" aria-live="polite">
            {/* tom – TurCards kommer her senere */}
            {data.map((trip: Trip) => (
              <TripCard key={trip.id}  trip={trip} />
            ))}
          </ul>
        </section>
      </main>

      <footer className="container">
        <small>© {new Date().getFullYear()} Turfinder</small>
      </footer>
    </>
  );
}
