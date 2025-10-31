import "../styles/global.css";
import "../styles/HomePage.css"; // gjenbruker grids, search, chips osv.

import TripCard, { type Trip } from "../components/TripCard";
import Pagination from "../components/Pagination";
import NavBar from "../components/NavBar";
import { useLazyQuery } from "@apollo/client/";
import { useEffect, useMemo, useState } from "react";
import { GET_TURER, GET_TURER_COUNT } from "../graphql/queries";
import { useSearchParams } from "react-router-dom";

type TurType = "FOT" | "SKI" | "SYKKEL" | "BREVANDRING";
type Vanskelighet = "LETT" | "MODERAT" | "VANSKELIG";
type TurSort =
  | "LENGDE_ASC" | "LENGDE_DESC"
  | "TID_ASC"    | "TID_DESC"
  | "HOYDE_ASC"  | "HOYDE_DESC"
  | "NAVN_ASC"   | "NAVN_DESC";

const STORAGE_KEY = "turfinder:filters";

export default function ListPage() {
    const [searchParams] = useSearchParams();
    const saved = (() => {
        if (typeof window === "undefined") return {};
        try { return JSON.parse(sessionStorage.getItem(STORAGE_KEY) || "{}"); }
        catch { return {}; }
    })();

    const initialFromUrl = useMemo(() => {
        const q = searchParams.get("q") ?? undefined;
        const type = searchParams.get("type")?.toUpperCase() as | "FOT" | "SKI" | "SYKKEL" | "BREVANDRING" | undefined;
        return { q: q ?? saved.q ?? "", type: type ?? saved.type };
    
    }, [searchParams]);
    
    const [q, setQ] = useState(saved.q ?? "");
    const [type, setType] = useState<TurType | undefined>(saved.type);
    const [vanskelighet, setVanskelighet] = useState<Vanskelighet | undefined>(saved.vanskelighet);
    const [lokasjon, setLokasjon] = useState<string | undefined>(saved.lokasjon);
    const [sort, setSort] = useState<TurSort>(saved.sort ?? "NAVN_ASC");
    const [applied, setApplied] = useState({
        q: saved.q ?? "",
        type: saved.type,
        vanskelighet: saved.vanskelighet,
        lokasjon: saved.lokasjon,
        sort: (saved.sort ?? "NAVN_ASC") as TurSort,
    });

    useEffect(() => {
        const qUrl = searchParams.get("q") ?? "";
        const typeUrl = (searchParams.get("type")?.toUpperCase() ?? "") as TurType | "";
        setQ(qUrl);
        setType((typeUrl || undefined) as TurType | undefined);
        setApplied((prev) => ({
        ...prev,
        q: qUrl,
        type: (typeUrl || undefined) as TurType | undefined,
        }));
    }, [searchParams]);

    const [page, setPage] = useState(1);
    const [totalCount, setTotalCount] = useState<number | null>(null);
    const pageSize = 20;

    const [loadTurer, { data, loading, error }] = useLazyQuery(GET_TURER, { fetchPolicy: "cache-and-network" });
    const [loadCount, { data: countData, loading: loadingCount }] = useLazyQuery(GET_TURER_COUNT, { fetchPolicy: "cache-first" });

    useEffect(() => {
        const toSave = { q, type, vanskelighet, lokasjon, sort };
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
    }, [q, type, vanskelighet, lokasjon, sort]);

    useEffect(() => { if (countData?.turerCount != null) setTotalCount(countData.turerCount); }, [countData]);

    useEffect(() => {
        const safePage = Math.max(1, page);
        const offset = (safePage - 1) * pageSize;

        loadTurer({
        variables: {
            sok: applied.q || undefined,
            type: applied.type,
            vanskelighet: applied.vanskelighet,
            lokasjon: applied.lokasjon || undefined,
            first: pageSize,
            offset,
            sort: applied.sort,
        },
        });
        loadCount({
        variables: {
            sok: applied.q || undefined,
            type: applied.type,
            vanskelighet: applied.vanskelighet,
            lokasjon: applied.lokasjon || undefined,
        },
        });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [page, applied]);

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
        setPage(1);
        setApplied({ q, type, vanskelighet, lokasjon, sort });
    }
    function clearFilters() {
        setQ(""); setType(undefined); setVanskelighet(undefined); setLokasjon(undefined); setSort("NAVN_ASC");
        setPage(1);
        const reset = { q: "", type: undefined, vanskelighet: undefined, lokasjon: undefined, sort: "NAVN_ASC" as TurSort };
        setApplied(reset);
        sessionStorage.removeItem(STORAGE_KEY);
    }

    const totalPages = useMemo(
        () => (totalCount != null ? Math.max(1, Math.ceil(totalCount / pageSize)) : null),
        [totalCount]
    );
    const goNext = () => setPage((p) => (totalPages ? Math.min(totalPages, p + 1) : p + 1));

    const trips: Trip[] = (data?.turer ?? []).map((t: any) => ({
        id: Number(t.id),
        navn: t.navn,
        lokasjon: t.lokasjon ?? "",
        turtype: (t.turtype ?? "ANNET").toString().toLowerCase(),
        info: {
        lengde: t.lengdeKm != null ? `${t.lengdeKm} km` : "–",
        tid: t.tid != null ? t.tid : "–",
        høydemeter: t.hoydemeter != null ? `${t.hoydemeter} hm` : "–",
        },
        vanskelighetsgrad: mapVanske(t.vanskelighetsgrad),
        bilder: { galleri: t.bilderGalleri ?? "", sti: t.bilderSti ?? "" },
        isFavourite: Boolean(t.isFavourite),
    }));

    return (
        <>
        <NavBar />

        <main id="main" className="container">
            <h1 className="section__title" style={{marginTop: "1rem"}}>Turer</h1>
            <p className="subtitle">
              Søk og filtrer blant alle våre turer!
            </p>

            {/* Søk + filtre */}
            <form role="search" aria-label="Søk etter tur" className="searchbar" onSubmit={onSubmit}>
            <label htmlFor="q" className="sr-only">Hvor vil du på tur?</label>
            <input id="q" type="search" placeholder="Hvor vil du på tur?" className="search-input"
                    autoComplete="off" value={q} onChange={(e)=>setQ(e.target.value)} />
            <button type="submit" className="search-submit" aria-label="Søk">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                <circle cx="11" cy="11" r="7" strokeWidth="2" stroke="currentColor" fill="none"/>
                <path d="M20 20l-3.5-3.5" strokeWidth="2" stroke="currentColor" fill="none"/>
                </svg>
                <span className="sr-only">Søk</span>
            </button>
            </form>

            <menu className="filters" aria-label="Filtre">
            <li>
                <select className="chip" value={type ?? ""} onChange={(e)=>setType((e.target.value || undefined) as TurType | undefined)}>
                <option value="">Alle typer</option>
                <option value="FOT">Fottur</option>
                <option value="SKI">Skitur</option>
                <option value="SYKKEL">Sykkeltur</option>
                <option value="BREVANDRING">Brevandring</option>
                </select>
            </li>
            <li>
                <select className="chip" value={vanskelighet ?? ""} onChange={(e)=>setVanskelighet((e.target.value || undefined) as Vanskelighet | undefined)}>
                <option value="">Alle vanskelighetsgrader</option>
                <option value="LETT">Lett</option>
                <option value="MODERAT">Middels</option>
                <option value="VANSKELIG">Vanskelig</option>
                </select>
            </li>
            <li>
                <input className="chip" placeholder="Lokasjon" value={lokasjon ?? ""} onChange={(e)=>setLokasjon(e.target.value || undefined)} />
            </li>
            <li>
                <select className="chip" value={sort} onChange={(e)=>setSort(e.target.value as TurSort)}>
                <option value="NAVN_ASC">Navn ↑</option>
                <option value="NAVN_DESC">Navn ↓</option>
                <option value="LENGDE_ASC">Lengde ↑</option>
                <option value="LENGDE_DESC">Lengde ↓</option>
                <option value="HOYDE_ASC">Høyde ↑</option>
                <option value="HOYDE_DESC">Høyde ↓</option>
                </select>
            </li>
            <li><button type="button" className="chip" onClick={clearFilters}>Tøm filtre</button></li>
            </menu>

            <p className="results-info" role="status" aria-live="polite">
            {loading ? "Laster turer..." : error ? "Kunne ikke laste turer." : `Viser ${(data?.turer ?? []).length} turer`}
            </p>

            {/* Resultater */}
            <ul className="cards-list" aria-label="Liste av TurCards" aria-live="polite">
            {trips.map((trip) => <TripCard key={trip.id} trip={trip} />)}
            </ul>

            <Pagination
            currentPage={page}
            totalPages={totalPages}
            isLoading={loading || loadingCount}
            onFirst={()=>setPage(1)}
            onPrev={()=>setPage((p)=>Math.max(1,p-1))}
            onNext={goNext}
            onLast={()=>{ if (totalPages) setPage(totalPages); }}
            />
        </main>

        <footer className="container">
            <small>{new Date().getFullYear()} Ut på tur!</small>
        </footer>
        </>
    );
}
