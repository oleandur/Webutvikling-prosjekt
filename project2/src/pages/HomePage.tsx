import "../global.css"

/* export default function HomePage() {
    return (
        <>
        <header>
            <h1>TurFinder</h1>
            <nav aria-label="Søk og handlinger">
                <form role="search" aria-label="Søk etter tur">
                    <label htmlFor="search" className="sr-only">Søk etter tur</label>
                    <input id="search" type="search" placeholder="Søk etter tur..." />
                    <button type="button">Filtreringsknapp</button>
                    <button type="button">Sorteringsknapp</button>
                </form>
            </nav>
        </header>

        <main>
            <section aria-labelledby="hero-title">
                <h2 id="hero-title">Finn neste tur</h2>
                <p>
                    Førsteutkast av nettsiden.
                </p>
            </section>
            <section aria-labelled-by="resultater-title">
                <h2 id="resultater-title">Resultater</h2>
                <p> Viser <strong>0</strong> turer (TurCard kommer senre)</p>

                <ul aria-label="Liste av TurCards" aria-live="polite">
                    <li>Liste av cards</li>
                </ul>
            </section>
        </main>

        <footer>
            <small> {new Date().getFullYear()} TurFinder</small>
        </footer>
        </>
    )
} */
// HomePage.tsx – kun semantiske elementer (ingen <div>)

export default function HomePage() {
  return (
    <>
      <header>
        <h1 className="sr-only">Turfinder</h1>

        <nav aria-label="Primær">
          <form role="search" aria-label="Søk etter tur" className="searchbar">
            <label htmlFor="q" className="sr-only">Hvor vil du på tur?</label>

            {/* Visuelt venstre-ikon som sendeknapp */}
            <button type="submit" className="search-submit" aria-label="Søk">
              {/* enkel, tilgjengelig ikon-SVG */}
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <circle cx="11" cy="11" r="7" strokeWidth="2" fill="none" />
                <line x1="16.5" y1="16.5" x2="22" y2="22" strokeWidth="2" />
              </svg>
            </button>

            <input
              id="q"
              type="search"
              placeholder="Hvor vil du på tur?"
              className="search-input"
            />
          </form>
        </nav>
      </header>

      <main id="main">
        <section aria-labelledby="hero">
          <p className="breadcrumb">Forside › Utforsker › Hele Norge</p>
          <h2 id="hero">Utforsk Norge!</h2>
          <p className="tagline">Finn turer og hytter i hele landet</p>

          {/* Kategori-faner (kun visuelle lenker) */}
          <nav aria-label="Kategorier" className="tabs">
            <a href="#" aria-current="page">Turforslag (0)</a>
            <a href="#">Hytter (0)</a>
            <a href="#">Turmål (0)</a>
            <a href="#">DNT-ruter (0)</a>
          </nav>
        </section>

        <section aria-labelledby="filters-title">
          <h3 id="filters-title">Tilpass søket for turforslag</h3>

          {/* Filter-”chips” */}
          <menu className="filters" aria-label="Filtre">
            <li><button type="button">Type Tur <span aria-hidden>▾</span></button></li>
            <li><button type="button">Gradering <span aria-hidden>▾</span></button></li>
            <li><button type="button">Varighet <span aria-hidden>▾</span></button></li>
            <li><button type="button">Tilgjengelighet <span aria-hidden>▾</span></button></li>
            <li><button type="button">Fler Filter <span aria-hidden>▾</span></button></li>
          </menu>

          <p className="clear"><a href="#">Tøm alle filtrene</a></p>
          <p className="results-info">Viser 0 av 0 turforslag som passer dine søkekriterier</p>
        </section>

        <section aria-labelledby="results">
          <h3 id="results" className="sr-only">Resultater</h3>

          {/* RESERVERT PLASS – tom liste for TurCards */}
          <ul className="cards-list" aria-label="Liste av TurCards" aria-live="polite">
            {/* tom – TurCards kommer her senere */}
          </ul>
        </section>
      </main>

      <footer>
        <small>© {new Date().getFullYear()} Turfinder</small>
      </footer>
    </>
  );
}
