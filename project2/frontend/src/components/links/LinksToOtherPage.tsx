import { NavLink } from "react-router-dom";
import { ME } from "../../graphql/auth";
import { useQuery } from "@apollo/client";

type LinksProps = {
  ulClassName?: string;
  linkClassName?: string;
};

export default function LinksToOtherPage({
  ulClassName,
  linkClassName,
}: LinksProps) {
  const { data } = useQuery(ME);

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
        {data?.me ? (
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
