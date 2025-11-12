import { Link, NavLink } from "react-router-dom";
import "../../styles/NavBar.css";
import { ME } from "../../graphql/auth";
import { useQuery } from "@apollo/client";
import DarkModeButton from "../DarkModeButton";

export default function NavBar() {
  const { data } = useQuery(ME);
  return (
    <header className="navbar" role="banner">
      <section className="navbar_container">
        <h1 className="navbar_brand">
          <Link to="/" aria-label="Gå til forsiden">
            Ut på tur!
          </Link>
        </h1>

        <nav aria-label="Hovedmeny" className="navbar_nav">
          <ul>
            <li>
              <NavLink
                to="/"
                end
                className={({ isActive }) => (isActive ? "active" : undefined)}
              >
                Forside
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/liste"
                className={({ isActive }) => (isActive ? "active" : undefined)}
              >
                Turer
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/favoritter"
                className={({ isActive }) => (isActive ? "active" : undefined)}
              >
                Favoritter
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/om"
                className={({ isActive }) => (isActive ? "active" : undefined)}
              >
                Om
              </NavLink>
            </li>
            <li>
              {data?.me ? (
                <NavLink
                  to="/user"
                  className={({ isActive }) =>
                    isActive ? "active" : undefined
                  }
                >
                  Bruker
                </NavLink>
              ) : (
                <NavLink
                  to="/auth"
                  className={({ isActive }) =>
                    isActive ? "active" : undefined
                  }
                >
                  Logg inn
                </NavLink>
              )}
            </li>
          </ul>
        </nav>
        <DarkModeButton />
      </section>
    </header>
  );
}
