import "../styles/global.css";
import "../styles/HomePage.css";
import "../styles/ActivitiesSection.css";
import "../styles/MountainRules.css";

import NavBar from "../components/links/NavBar";
import ActivitiesSection from "../components/common/ActivitiesSection";
import Footer from "../components/links/Footer";
import SearchBar from "../components/filter/SearchBar";
import MountainRules from "../components/common/MountainRules";
import { createSearchParams, useNavigate } from "react-router-dom";
import { useSiteStats } from "../hooks/common/useSiteStats";
import { useResetFilters } from "../hooks/filter/useResetFilters";

const FALLBACK_HERO =
  "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d8/Coastline_of_Raftsundet_at_Digermulen_in_V%C3%A5gan%2C_Nordland%2C_Norway%2C_2022_June.jpg/1280px-Coastline_of_Raftsundet_at_Digermulen_in_V%C3%A5gan%2C_Nordland%2C_Norway%2C_2022_June.webp";

export default function HomePage() {
  const navigate = useNavigate();
  const { stats } = useSiteStats();

  useResetFilters();

  return (
    <>
      <NavBar />
      <main>
        <section className="hero">
          <section
            className="hero-wrap hero-bleed"
            aria-labelledby="hero-title"
            style={{ backgroundImage: `url(${FALLBACK_HERO})` }}
          >
            <span className="hero-overlay" />
            <section className="hero-inner">
              <h1 id="hero-title">Finn din tur</h1>
              <p className="tagline">Finn turer i hele Norge</p>
              <SearchBar />
            </section>
          </section>
        </section>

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
        <section className="mountain-rules section">
          <MountainRules />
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
