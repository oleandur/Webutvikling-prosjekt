import "../../styles/Footer.css";
import { useState } from "react";
import { scrollToTop } from "../../lib/scrollToTop";
import { ME } from "../../graphql/auth";
import { useQuery } from "@apollo/client";
import { NavLink } from "react-router-dom";


export default function Footer() {
  const { data } = useQuery(ME);
  const year = new Date().getFullYear();
  const [openSection, setOpenSection] = useState<string | null>(null);

  const toggleSection = (section: string) => {
    setOpenSection(openSection === section ? null : section);
  };

  return (
    <footer className="app-footer container" aria-label="Bunnmeny">
      <button className="scroll-top-btn" onClick={scrollToTop}>
        Til toppen
      </button>

      {/* Om siden */}
      <section className="footer-section">
        <button
          className="footer-heading"
          onClick={() => toggleSection("about")}
          aria-expanded={openSection === "about"}
        >
          <h3>Om siden</h3>
          <svg
            className={`chevron ${openSection === "about" ? "open" : ""}`}
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M4 6L8 10L12 6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
        <div
          className={`footer-content ${openSection === "about" ? "open" : ""}`}
        >
          <p>
            Finn din neste tur her!
            <br />
            Utforsk turer av ulike slag i hele Norge. Søk etter stedsnavn eller
            bruk vår filtrering for en flott visning av turer i hele Norge.
          </p>
        </div>
      </section>

      {/* Andre lenker */}
      <section className="footer-section">
        <button
          className="footer-heading"
          onClick={() => toggleSection("links")}
          aria-expanded={openSection === "links"}
        >
          <h3>Andre lenker</h3>
          <svg
            className={`chevron ${openSection === "links" ? "open" : ""}`}
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M4 6L8 10L12 6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
        <div
          className={`footer-content ${openSection === "links" ? "open" : ""}`}
        >
          <ul className="footer-links">
            <li>
              <NavLink to="/" className="footer-link">
                Forside
              </NavLink>
            </li>
            <li>
              <NavLink to="/favoritter" className="footer-link">
                Se Favoritter
              </NavLink>
            </li>
            <li>
              <NavLink to="/om" className="footer-link">
                Om nettsiden
              </NavLink>
            </li>
            <li>
              <NavLink to="/liste" className="footer-link">
                Se turer
              </NavLink>
            </li>
            <li>
              {data?.me ? (
                <NavLink to="/user" className="footer-link">Bruker</NavLink>
              ) : (
                <NavLink to="/auth" className="footer-link">Logg inn</NavLink>
              )}
            </li>
          </ul>
        </div>
      </section>

      <section className="footer-bottom" aria-label="Opphavsrett">
        <small>
          <time dateTime={String(year)}>{year}</time> Ut på tur!
        </small>
      </section>
    </footer>
  );
}
