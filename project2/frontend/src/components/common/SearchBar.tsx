import "../../styles/global.css";
import "../../styles/HomePage.css";
import { createSearchParams, useNavigate } from "react-router-dom";
import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type ChangeEvent,
  type FocusEvent,
} from "react";
import { useLazyQuery } from "@apollo/client";
import { GET_TURER } from "../../graphql/queries";
import type { TurType, Vanskelighet } from "../../hooks/useTurer";

type Props = {
  id?: string;
  placeholder?: string;
  ariaLabel?: string;
  to?: string;
  param?: string;
  className?: string;
  value?: string;

  // Slås på når minst ett filter (turtype/vanskelighetsgrad) er satt
  filterType?: TurType;
  filterVanskelighet?: Vanskelighet;
};

type TurWithLocation = {
  lokasjon?: string | null;
};

type GetTurerData = {
  turer: TurWithLocation[];
};

const MIN_CHARS_FOR_SUGGESTIONS = 2;
const DEBOUNCE_MS = 300;

export default function SearchBar({
  id = "q",
  placeholder = "Hvor vil du på tur?",
  ariaLabel = "Søk etter tur",
  to = "/liste",
  param = "q",
  className = "searchbar hero-search",
  value,
  filterType,
  filterVanskelighet,
}: Props) {
  const navigate = useNavigate();

  const [inputValue, setInputValue] = useState(value ?? "");
  const [showDropdown, setShowDropdown] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [hasRequestedSuggestions, setHasRequestedSuggestions] = useState(false);

  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const suppressNextSuggestionsRef = useRef(false);
  const [fetchTurer, { data, loading }] = useLazyQuery<GetTurerData>(
    GET_TURER,
    {
      fetchPolicy: "cache-first",
    }
  );

  // Hold input i sync med prop (f.eks. q fra URL)
  useEffect(() => {
    setInputValue(value ?? "");
  }, [value]);

  // Når vi får turer tilbake → unike lokasjoner
  useEffect(() => {
    if (!data || !data.turer) {
      setSuggestions([]);
      return;
    }

    const uniqueLocations = Array.from(
      new Set(
        data.turer
          .map((t) => t.lokasjon)
          .filter(
            (loc): loc is string =>
              typeof loc === "string" && loc.trim().length > 0
          )
      )
    );

    setSuggestions(uniqueLocations);
  }, [data]);

  // Debounce for å hente forslag basert på input + filtre
  useEffect(() => {
    

    const query = inputValue.trim();
    if (query.length < MIN_CHARS_FOR_SUGGESTIONS) {
      setShowDropdown(false);
      setHasRequestedSuggestions(false);
      setSuggestions([]);
      return;
    }

    const handle = setTimeout(() => {
    if (suppressNextSuggestionsRef.current) {
      suppressNextSuggestionsRef.current = false;
    return;
    }
    if (!inputRef.current || document.activeElement !== inputRef.current) {
     return;
    }

      fetchTurer({
        variables: {
          sok: query,
          type: filterType ?? null,
          vanskelighet: filterVanskelighet ?? null,
          lokasjon: null,
          first: 50,
          offset: 0,
          sort: null,
        },
      });

      setShowDropdown(true);
      setHasRequestedSuggestions(true);
    }, DEBOUNCE_MS);

    return () => clearTimeout(handle);
  }, [
    inputValue,
    filterType,
    filterVanskelighet,
    fetchTurer,
  ]);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const q = inputValue.trim();
    setShowDropdown(false);
    navigate({
      pathname: to,
      search: q ? `?${createSearchParams({ [param]: q })}` : "",
    });

    setShowDropdown(false);
  }

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    setInputValue(e.target.value);
  }

  function handleFocus(_e: FocusEvent<HTMLInputElement>) {
    if (!filterType && !filterVanskelighet) return;

    const query = inputValue.trim();
    if (query.length < MIN_CHARS_FOR_SUGGESTIONS) return;

    // Vi har allerede hentet tidligere → bare åpne igjen
    if (hasRequestedSuggestions) {
      setShowDropdown(true);
    }
  }

  function handleSuggestionClick(location: string) {

    suppressNextSuggestionsRef.current = true;
    setInputValue(location);
    setShowDropdown(false);

    // Ta vekk fokus, så onFocus ikke trigges midt i navigasjonen
    if (inputRef.current) {
      inputRef.current.blur();
    }

    navigate({
      pathname: to,
      search: `?${createSearchParams({ [param]: location })}`,
    });
  }
  function handleClickOutside(event: MouseEvent) {
    if (
      wrapperRef.current &&
      !wrapperRef.current.contains(event.target as Node)
    ) {
      setShowDropdown(false);
      if (inputRef.current) {
        inputRef.current.blur();
      }
    }
  }

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
  return () => {
    document.removeEventListener("mousedown", handleClickOutside);
  };
  }, []);

  return (
    <div className="searchbar-wrapper" ref={wrapperRef}>
      <form
        role="search"
        aria-label={ariaLabel}
        className={className}
        onSubmit={handleSubmit}
      >
        <label htmlFor={id} className="sr-only">
          Hvor vil du på tur?
        </label>

        <input
          ref={inputRef}
          id={id}
          type="search"
          placeholder={placeholder}
          className="search-input"
          value={inputValue}
          onChange={handleChange}
          onFocus={handleFocus}
          autoComplete="off"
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

      
        {showDropdown &&
        inputValue.trim().length >= MIN_CHARS_FOR_SUGGESTIONS && (
          <div className="search-suggestions">
            {loading ? (
              <div className="search-suggestions-empty">Laster forslag…</div>
            ) : (showDropdown && suggestions.length > 0 )? (
              <ul role="listbox">
                {suggestions.map((loc) => (
                  <li key={loc}>
                    <button
                      type="button"
                      className="search-suggestion-item"
                      onClick={() => handleSuggestionClick(loc)}
                    >
                      {loc}
                    </button>
                  </li>
                ))}
              </ul>
            ) : (showDropdown && hasRequestedSuggestions) ? (
              <div className="search-suggestions-empty">
                Ingen forslag tilgjengelig
              </div>
            ) : null}
          </div>
        )}
    </div>
  );
}
