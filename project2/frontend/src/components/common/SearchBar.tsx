import "../../styles/global.css";
import "../../styles/HomePage.css";
import { createSearchParams, useNavigate } from "react-router-dom";
import { useEffect, useRef } from "react";

type Props = {
  id?: string;
  placeholder?: string;
  ariaLabel?: string;
  to?: string;
  param?: string;
  className?: string;
  value?: string;
};

export default function SearchBar({
  id = "q",
  placeholder = "Hvor vil du på tur?",
  ariaLabel = "Søk etter tur",
  to = "/liste",
  param = "q",
  className = "searchbar hero-search",
  value,
}: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  // Synk prop → inputfeltet når value endrer seg (fra URL eller forelder)
  useEffect(() => {
    if (inputRef.current !== null && value !== undefined) {
      inputRef.current.value = value;
    }
  }, [value]);

  return (
    <form
      role="search"
      aria-label={ariaLabel}
      className={className}
      onSubmit={(e) => {
        e.preventDefault();
        const q = (inputRef.current?.value ?? "").trim();
        navigate({
          pathname: to,
          search: q ? `?${createSearchParams({ [param]: q })}` : "",
        });
      }}
    >
      <label htmlFor={id} className="sr-only">
        Hvor vil du på tur?
      </label>
      <input
        id={id}
        ref={inputRef}
        type="search"
        placeholder={placeholder}
        className="search-input"
      />
      <button type="submit" className="search-submit" aria-label="Søk">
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
  );
}
