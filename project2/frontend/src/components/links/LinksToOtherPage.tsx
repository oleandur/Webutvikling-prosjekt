import { NavLink } from "react-router-dom";
import { useMe } from "../../hooks/user/useMe";


type LinksProps = {
  ulClassName?: string;
  linkClassName?: string;
};

export default function LinksToOtherPage({
  ulClassName,
  linkClassName,
}: LinksProps) {
  const { me } = useMe()

  return (
    <ul className={ulClassName}>
      <li>
        <NavLink to="/?resetFilters=1" end className={linkClassName}>
          Forside
        </NavLink>
      </li>
      <li>
        <NavLink to="/liste?resetFilters=1" className={linkClassName}>
          Turer
        </NavLink>
      </li>
      <li>
        <NavLink to="/favoritter" className={linkClassName}>
          Favoritter
        </NavLink>
      </li>
      <li>
        <NavLink to="/om" className={linkClassName}>
          Om
        </NavLink>
      </li>
      <li>
        {me ? (
          <NavLink to="/user" className={linkClassName}>
            Bruker
          </NavLink>
        ) : (
          <NavLink to="/auth" className={linkClassName}>
            Logg inn
          </NavLink>
        )}
      </li>
    </ul>
  );
}
