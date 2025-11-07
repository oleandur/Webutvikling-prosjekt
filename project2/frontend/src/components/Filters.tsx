import "../styles/global.css";
import "../styles/HomePage.css";
import React from "react";
import { TurType, Vanskelighet, TurSort } from "../hooks/useTurer";
import { useFilterState } from "../hooks/useFilterState";

type FiltersProps = {
  filters: ReturnType<typeof useFilterState>;
  resultsText: string;
  onSearchSubmit: (e: React.FormEvent) => void;
  onFilterSubmit: (e: React.FormEvent) => void;
  onClear: () => void;
};

export default function Filters({
  filters,
  resultsText,
  onSearchSubmit,
  onFilterSubmit,
  onClear,
}: FiltersProps) {
  const {
    q,
    setQ,
    type,
    setType,
    vanskelighet,
    setVanskelighet,
    sort,
    setSort,
  } = filters;

  return (
    <>
      <nav aria-label="Primær">
        <form
          role="search"
          aria-label="Søk etter tur"
          className="searchbar"
          onSubmit={onSearchSubmit}
        >
          <label htmlFor="q" className="sr-only">
            Hvor vil du på tur?
          </label>

          <input
            id="q"
            type="search"
            placeholder="Hvor vil du på tur?"
            className="search-input"
            autoComplete="off"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
          <button
            type="submit"
            className="search-submit"
            aria-label="Søk etter tur"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              width="20"
              height="20"
              aria-hidden="true"
            >
              <circle
                cx="11"
                cy="11"
                r="7"
                strokeWidth="2"
                stroke="currentColor"
                fill="none"
              />
              <path
                d="M20 20l-3.5-3.5"
                strokeWidth="2"
                stroke="currentColor"
                fill="none"
              />
            </svg>
            <span className="sr-only">Søk etter tur</span>
          </button>
        </form>
      </nav>

      <section aria-labelledby="filters-title">
        <h2 id="filters-title">Tilpass søket for turforslag</h2>
        <form onSubmit={onFilterSubmit}>
          <menu className="filters" aria-label="Filtre">
            <li>
              <select
                className="chip"
                aria-label="Velg turtype"
                value={type ?? ""}
                onChange={(e) =>
                  setType((e.target.value || undefined) as TurType | undefined)
                }
              >
                <option value="" aria-label="Alle typer">
                  Alle typer
                </option>
                <option value="FOT" aria-label="Fottur">
                  Fottur
                </option>
                <option value="SKI" aria-label="Skitur">
                  Skitur
                </option>
                <option value="SYKKEL" aria-label="Sykkeltur">
                  Sykkeltur
                </option>
                <option value="BREVANDRING" aria-label="Brevandring">
                  Brevandring
                </option>
              </select>
            </li>
            <li>
              <select
                className="chip"
                aria-label="Velg Vanskelighetsgrad"
                value={vanskelighet ?? ""}
                onChange={(e) =>
                  setVanskelighet(
                    (e.target.value || undefined) as Vanskelighet | undefined
                  )
                }
              >
                <option value="">Alle vanskelighetsgrader</option>
                <option value="LETT">Lett</option>
                <option value="MODERAT">Middels</option>
                <option value="VANSKELIG">Vanskelig</option>
              </select>
            </li>
            <li>
              <select
                className="chip"
                aria-label="Sorter etter"
                value={sort}
                onChange={(e) => setSort(e.target.value as TurSort)}
              >
                <option value="NAVN_ASC">Navn ↑</option>
                <option value="NAVN_DESC">Navn ↓</option>
                <option value="LENGDE_ASC">Lengde ↑</option>
                <option value="LENGDE_DESC">Lengde ↓</option>
                <option value="HOYDE_ASC">Høyde ↑</option>
                <option value="HOYDE_DESC">Høyde ↓</option>
              </select>
            </li>
            <li>
              <button
                type="submit"
                className="chip chip-primary"
                aria-label="Bruk filtre"
              >
                Filtrer{" "}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  width="20"
                  height="20"
                  aria-hidden="true"
                >
                  <circle
                    cx="11"
                    cy="11"
                    r="7"
                    strokeWidth="2"
                    stroke="currentColor"
                    fill="none"
                  />
                  <path
                    d="M20 20l-3.5-3.5"
                    strokeWidth="2"
                    stroke="currentColor"
                    fill="none"
                  />
                </svg>
              </button>
            </li>
            <li>
              {/* <button type="button" className="chip" onClick={onClear}>
                Tøm
              </button> */}
            </li>
          </menu>
        </form>
        <button type="button" className="clear-btn" onClick={onClear}>
          ↺ Tilbakestill
        </button>

        <p className="results-info" role="status" aria-live="polite">
          {resultsText}
        </p>
      </section>
    </>
  );
}
