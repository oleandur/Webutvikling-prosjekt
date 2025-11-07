import "../styles/global.css";
import "../styles/HomePage.css";
import "../styles/ActivitiesSection.css";

import NavBar from "../components/NavBar";
import ActivitiesSection from "../components/ActivitiesSection";
import Footer from "../components/Footer";
import { useRef } from "react";
import { useNavigate, createSearchParams } from "react-router-dom";

import { GET_SITE_STATS } from "../graphql/queries";
import { useQuery } from "@apollo/client";

const FALLBACK_HERO =
  "https://images.unsplash.com/photo-1470770903676-69b98201ea1c?q=80&w=2400&auto=format&fit=crop";

export default function HomePage() {
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);
  const { data } = useQuery(GET_SITE_STATS);
  const stats = data?.siteStats ?? { turer: 0, brukere: 0, kilometer: 0 };

  return (
    <>
      <NavBar />

      <main>
        {/* HERO */}
        <section className="hero container">
          <section
            className="hero-wrap hero-bleed"
            aria-labelledby="hero-title"
            style={{ backgroundImage: `url(${FALLBACK_HERO})` }}
          >
            <div className="hero-overlay" />
            <div className="hero-inner">
              <h1 id="hero-title">Finn din tur</h1>
              <p className="tagline">Finn turer i hele Norge</p>

              <form
                role="search"
                aria-label="Søk etter tur"
                className="searchbar hero-search"
                onSubmit={(e) => {
                  e.preventDefault();
                  const q = (inputRef.current?.value ?? "").trim();
                  navigate({
                    pathname: "/liste",
                    search: q ? `?${createSearchParams({ q })}` : "",
                  });
                }}
              >
                <label htmlFor="q" className="sr-only">
                  Hvor vil du på tur?
                </label>
                <input
                  id="q"
                  ref={inputRef}
                  type="search"
                  placeholder="Hvor vil du på tur?"
                  className="search-input"
                />
                <button
                  type="submit"
                  className="search-submit"
                  aria-label="Søk"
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
                  <span className="sr-only">Søk</span>
                </button>
              </form>
            </div>
          </section>
        </section>

        {/* ACTIVITIES */}
        <section className="container section">
          <h2 className="section-title">Hva er din neste tur?</h2>
          <ActivitiesSection
            activities={[
              { key: "FOT", label: "Fottur" },
              { key: "SYKKEL", label: "Sykkeltur" },
              { key: "SKI", label: "Skitur" },
              { key: "BREVANDRING", label: "Brevandring" },
            ]}
            onSelect={(key) => {
              navigate({
                pathname: "/liste",
                search: `?${createSearchParams({ type: String(key) })}`,
              });
            }}
          />
        </section>

        <section
          className="community-stats section"
          aria-labelledby="community-stats-title"
        >
          <h2 id="community-stats-title" className="section-title">
            Tall fra fellesskapet
          </h2>

          <section className="community-stats-grid">
            <article className="community-stat">
              <h3 className="community-stat-number">
                {stats.turer.toLocaleString("no-NO")}+
              </h3>
              <p className="community-stat-label">turer</p>
              <p className="community-stat-text">
                Utforsk vakre turer over hele landet
              </p>
            </article>

            <article className="community-stat">
              <h3 className="community-stat-number">
                {stats.brukere.toLocaleString("no-NO")}+
              </h3>
              <p className="community-stat-label">brukere</p>
              <p className="community-stat-text">
                Del din turopplevelse og les andre sine erfaringer
              </p>
            </article>

            <article className="community-stat">
              <h3 className="community-stat-number">
                {stats.kilometer.toLocaleString("no-NO")}+
              </h3>
              <p className="community-stat-label">loggede kilometere</p>
              <p className="community-stat-text">
                Naviger deg rundt og oppdag nye turer
              </p>
            </article>
          </section>
        </section>
      </main>

      <Footer />
    </>
  );
}
