import { Link } from "react-router-dom";
import "../../styles/NavBar.css";
import DarkModeButton from "../common/DarkModeButton";
import { useState } from "react";
import Links from "./LinksToOtherPage";

export default function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar" role="banner">
      <section className="navbar_container">
        <h1 className="navbar_brand handwritten">
          <Link to="/?resetFilters=1" aria-label="Gå til forsiden">
            Ut på tur!
          </Link>
        </h1>

        <button
          className={`navbar_toggle ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Åpne eller lukke hovedmeny"
          aria-expanded={menuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <nav
          aria-label="Hovedmeny"
          className={`navbar_nav ${menuOpen ? "open" : ""}`}
        >
          <Links />
        </nav>

        <DarkModeButton />
      </section>
    </header>
  );
}
