import "../styles/global.css"
import data from "../data/mock"
import TripCard, { type Trip } from "../components/TripCard";
import { useQuery } from "@apollo/client/";
import { useState, useEffect } from "react";
import { GET_TURER } from "../graphql/queries";

type TurType = "FOT" | "SKI" | "SYKKEL" | "ANNET";
type Vanskelighet = "LETT" | "MODERAT" | "VANSKELIG";
type TurSort =
  | "LENGDE_ASC" | "LENGDE_DESC"
  | "TID_ASC"    | "TID_DESC"
  | "HOYDE_ASC"  | "HOYDE_DESC"
  | "NAVN_ASC"   | "NAVN_DESC";
import NavBar from "../components/NavBar"; 

export default function HomePage() {

  const [q, setQ] = useState("");
  const [type, setType] = useState<TurType | undefined>();
  const [vanskelighet, setVanskelighet] = useState<Vanskelighet | undefined>();
  const [lokasjon, setLokasjon] = useState<string | undefined>();
  const [sort, setSort] = useState<TurSort>("NAVN_ASC");
  const [offset, setOffset] = useState(0);
  const pageSize = 20;
  const { data, loading, error, refetch } = useQuery(GET_TURER, {
    variables: {
      sok: q || undefined,
      type,
      vanskelighet,
      lokasjon: lokasjon || undefined,
      first: pageSize,
      offset,
      sort,
    },
    fetchPolicy: "cache-and-network",
  });

  useEffect(() => {
    if (!refetch) {
      return;
    }
    refetch({
      søk: q || undefined,
      type,
      vanskelighet,
      lokasjon: lokasjon || undefined,
      first: pageSize,
      offset,
      sort,
    });
  });

  const trips: Trip[] = (data?.turer ?? []).map((t: any) => ({
  id: Number(t.id),
  navn: t.navn,
  lokasjon: t.lokasjon ?? "",
  // GraphQL gir UPPERCASE enum: FOT/SKI/SYKKEL/ANNET → TripCard vil ha lowercase norsk
  turtype: (t.turtype ?? "ANNET").toString().toLowerCase(), // "fot" | "ski" | "sykkel" | "annet"

  // TripCard forventer nested info med strenger (ikke tall)
  info: {
    lengde: t.lengdeKm != null ? `${t.lengdeKm} km` : "–",
    tid: t.tidMin != null ? formatTid(t.tidMin) : "–",
    // (du har også høydemeter i typen – legg til hvis du bruker det i kortet)
    høydemeter: t.hoydemeter != null ? `${t.hoydemeter} hm` : "–",
  },

  // GraphQL gir LETT/MODERAT/VANSKELIG → TripCard vil ha "lett" | "middels" | "vanskelig" | "svært vanskelig"
  vanskelighetsgrad: mapVanske(t.vanskelighetsgrad),

  // TripCard forventer nested bilder med norske feltnavn
  bilder: {
    galleri: t.bilderGalleri ?? "",
    sti: t.bilderSti ?? "",
    lokasjon: t.bilderLokasjon ?? "",
  },
}));

function formatTid(min: number) {
  if (min < 60) return `${min} min`;
  const h = Math.floor(min / 60);
  const m = min % 60;
  return m ? `${h} t ${m} min` : `${h} t`;
}

function mapVanske(v?: string): "lett" | "middels" | "vanskelig" {
  switch (v) {
    case "LETT": return "lett";
    case "MODERAT": return "middels";
    case "VANSKELIG": return "vanskelig";
    default: return "middels";
  }
}

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setOffset(0);
    refetch({
      sok: q || undefined,
      type,
      vanskelighet,
      lokasjon: lokasjon || undefined,
      first: pageSize,
      offset: 0,
      sort,
    });
  }

  function clearFilters() {
    setQ("");
    setType(undefined);
    setVanskelighet(undefined);
    setLokasjon(undefined);
    setSort("NAVN_ASC");
    setOffset(0);
    refetch({ first: pageSize, offset: 0, sort: "NAVN_ASC" });
  }


  return (
    <>
          <NavBar />
      <header className="container">
        <section aria-labelledby="hero">
          <h2 id="hero">Ut på tur!</h2>
          <p className="tagline">Finn turer i hele Norge</p>

        </section>
      </header>
      <h1 className="sr-only">Turfinder</h1>

        <nav aria-label="Primær">
          <form role="search" aria-label="Søk etter tur" className="searchbar" onSubmit={onSubmit}>
            <label htmlFor="q" className="sr-only">Hvor vil du på tur?</label>

            <input
              id="q"
              type="search"
              placeholder="Hvor vil du på tur?"
              className="search-input"
              autoComplete="off"
              value={q}
              onChange={(e) => setQ(e.target.value)}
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

      <main id="main" className="container">
        

        <section aria-labelledby="filters-title">
          <h3 id="filters-title">Tilpass søket for turforslag</h3>

          {/* Filter-”chips” */}
          <menu className="filters" aria-label="Filtre">
            <li>
              <select className="chip" value={type ?? ""} onChange={(e) => setType((e.target.value || undefined) as TurType | undefined)}>
                <option value="">Alle typer</option>
                <option value="FOT">Fottur</option>
                <option value="SKI">Skitur</option>
                <option value="SYKKEL">Sykkeltur</option>
                <option value="ANNET">Annet</option>
              </select>
            </li>
            <li>
              <select className="chip" value={vanskelighet ?? ""} onChange={(e) => setVanskelighet((e.target.value || undefined) as Vanskelighet | undefined)}>
                <option value="">Alle vanskelighetsgrader</option>
                <option value="LETT">Lett</option>
                <option value="MODERAT">Middels</option>
                <option value="VANSKELIG">Vanskelig</option>
              </select>
            </li>
            <li>
              <input className="chip" placeholder="Lokasjon" value={lokasjon ?? ""} onChange={(e) => setLokasjon(e.target.value || undefined)} />
            </li>
            <li>
              <select className="chip" value={sort} onChange={(e) => setSort(e.target.value as TurSort)}>
                <option value="NAVN_ASC">Navn ↑</option>
                <option value="NAVN_DESC">Navn ↓</option>
                <option value="LENGDE_ASC">Lengde ↑</option>
                <option value="LENGDE_DESC">Lengde ↓</option>
                <option value="TID_ASC">Tid ↑</option>
                <option value="TID_DESC">Tid ↓</option>
                <option value="HOYDE_ASC">Høyde ↑</option>
                <option value="HOYDE_DESC">Høyde ↓</option>
              </select>
            </li>
            <li>
              <button type="button" className="chip" onClick={clearFilters}>Tøm filtre</button>
            </li>
          </menu>

          <p className="results-info" role="status" aria-live="polite">
            {loading ? "Laster turer..." : error ? "Kunne ikke laste turer." : `Viser ${trips.length} turer`}
          </p>
        </section>

        <section aria-labelledby="results">
          <h3 id="results" className="sr-only">Resultater</h3>
          <ul className="cards-list" aria-label="Liste av TurCards" aria-live="polite">
            {/* tom – TurCards kommer her senere */}
            {trips.map((trip) => (
              <TripCard key={trip.id} trip={trip} />
            ))}
          </ul>
        </section>
      </main>

      <footer className="container">
        <small>{new Date().getFullYear()} Ut på tur!</small>
      </footer>
    </>
  );
}
