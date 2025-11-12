import { Link, NavLink } from "react-router-dom";
import "../../styles/NavBar.css";
import { ME } from "../../graphql/auth";
import { useQuery } from "@apollo/client";
import DarkModeButton from "../DarkModeButton";
import { useState } from "react";

export default function NavBar() {
  const { data } = useQuery(ME);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar" role="banner">
      <section className="navbar_container">
        <h1 className="navbar_brand">
          <Link to="/" aria-label="Gå til forsiden">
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
          <ul>
            <li>
              <NavLink to="/" end>
                Forside
              </NavLink>
            </li>
            <li>
              <NavLink to="/liste">Turer</NavLink>
            </li>
            <li>
              <NavLink to="/favoritter">Favoritter</NavLink>
            </li>
            <li>
              <NavLink to="/om">Om</NavLink>
            </li>
            <li>
              {data?.me ? (
                <NavLink to="/user">Bruker</NavLink>
              ) : (
                <NavLink to="/auth">Logg inn</NavLink>
              )}
            </li>
          </ul>
        </nav>

        <DarkModeButton />
      </section>
    </header>
  );
}
