import "../styles/AboutPage.css";
import "../styles/global.css"
import NavBar from "../components/NavBar";

export default function AboutPage() {
  const year = new Date().getFullYear();

  return (
    <>
      <NavBar />

      <main id="main-content" role="main">
        <article aria-labelledby="about-heading" className="about-article container">
          <header>
            <h1 id="about-heading">Om nettsiden</h1>
            <p className="subtitle">
              En fullstack-applikasjon for å utforske turer i Norge.
            </p>
          </header>

          <p>
            Denne applikasjonen lar deg utforske og finne turer i Norge. Du kan se 
            turforslag med filtrering, detaljer og bilder. 
            Du har mulighet til å logge inn og lagre turer du liker spesielt godt med favorittknappen.
            Disse turene kan ses på favorittsiden.
          </p>
        </article>

        <nav className="section-nav container" aria-label="Innholdsmeny">
          <ul>
            <li><a href="#features">Funksjoner</a></li>
            <li><a href="#how-to">Slik bruker du siden</a></li>
            <li><a href="#tech-arch">Teknologi og arkitektur</a></li>
            <li><a href="#faq">FAQ</a></li>
          </ul>
        </nav>

        <section id="features" aria-labelledby="features-heading" className="container">
          <h2 id="features-heading">Funksjoner</h2>
          <ul className="features-list">
            <li>Søk etter turer etter navn/lokasjon.</li>
            <li>Filtrering på type (fot, ski, sykkel, annet) og vanskelighetsgrad.</li>
            <li>Sortering på navn, lengde, tid og høydemeter.</li>
            <li>Paginering for rask og skalerbar datainnhenting.</li>
            <li>Detaljsider med nøkkelinfo og bilder.</li>
            <li>Responsivt design og fokus på tilgjengelighet.</li>
            <li>Mulighet til å registrere en bruker</li>
            <li>Mulighet til å logge inn som en registrert bruker</li>
            <li>Favoriser turer med favorittknapp.</li>
            <li>Legg til en anmeldelse for en tur</li>
          </ul>
        </section>

        <section id="how-to" aria-labelledby="howto-heading" className="container">
          <h2 id="howto-heading">Slik bruker du siden</h2>
          <ol className="howto-list">
            <li>Bruk søkefeltet øverst for å finne turer ved navn eller sted.</li>
            <li>Begrens treff med filtre for type, vanskelighetsgrad og lokasjon.</li>
            <li>Endre sortering for å se turene i ønsket rekkefølge.</li>
            <li>Klikk på en tur for å se mer detaljert informasjon.</li>
            <li>Logg inn for å kunne favorisere en tur.</li>
            <li>Klikk på favorittknappen for å lagre en tur.</li>
            <li>Gå til favorittsiden for å se alle turer som er favorisert.</li>
          </ol>
        </section>

        <section id="tech-arch" aria-labelledby="tech-arch-heading" className="container">
          <h2 id="tech-arch-heading">Teknologi og arkitektur</h2>

          <h3>Teknologier</h3>
          <ul className="tech-list">
            <li>React + TypeScript</li>
            <li>Apollo Client &amp; Server (<abbr title="Graph Query Language">GraphQL</abbr>)</li>
            <li>Node.js</li>
            <li>PostgreSQL</li>
            <li>Vanlig CSS</li>
          </ul>

          <h3>Arkitektur</h3>
          <p>
            Frontend kommuniserer med backend via GraphQL. Forespørsler hentes effektivt
            med paginering og sortering, og cache håndteres i Apollo Client.
          </p>

          <dl className="definition-list">
            <dt>Frontend</dt>
            <dd>React + TypeScript</dd>
            <dt>Backend</dt>
            <dd>Apollo Server (Graphql)</dd>
            <dt>Database</dt>
            <dd>PostgreSQL</dd>
          </dl>
        </section>

        <section id="faq" aria-labelledby="faq-heading" className="container">
          <h2 id="faq-heading">FAQ</h2>
          <details>
            <summary>Hvor kommer dataene fra?</summary>
            <p>Dataene hentes fra vår egen PostgreSQL-database via et GraphQL-API vi har laget selv.</p>
          </details>
          <details>
            <summary>Hvordan fungerer filtrering og sortering?</summary>
            <p>Filtre og sortering sendes som variabler i GraphQL-spørringen og brukes til effektiv uthenting.</p>
          </details>
          <details>
            <summary>Er siden tilgjengelig på mobil?</summary>
            <p>Ja, hele løsningen er responsiv og fungerer på mobil, nettbrett og desktop.</p>
          </details>
        </section>

        {/* <aside aria-label="Tilgjengelighetstips" className="container">
          <h2>Tilgjengelighet</h2>
          <ul className="tips-list">
            <li>Semantiske landemerker: <code>header</code>, <code>nav</code>, <code>main</code>, <code>footer</code>.</li>
            <li>Beskrivende <code>aria-label</code> på navigasjon.</li>
            <li><code>aria-current="page"</code> for aktiv lenke.</li>
            <li>Bruk <code>aria-labelledby</code> for å knytte overskrifter til seksjoner.</li>
          </ul>
        </aside> */}
      </main>

      <footer role="contentinfo">
        <section className="container">
          <small>
            <time dateTime={String(year)}>{year}</time> Ut på tur!
          </small>
        </section>
      </footer>
    </>
  );
}
