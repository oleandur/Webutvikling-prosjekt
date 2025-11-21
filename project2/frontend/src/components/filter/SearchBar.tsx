import "../../styles/global.css";
import "../../styles/HomePage.css";
import { createSearchParams, useNavigate } from "react-router-dom";
import {
  useEffect,
  useRef,
  useState,
  useMemo,
  type FormEvent,
  type ChangeEvent,
  type FocusEvent,
} from "react";

import { useDebounce } from "../../hooks/filter/useDebounce";
import { useLocations } from "../../hooks/trips/useLocations";

type Props = {
  id?: string;
  placeholder?: string;
  ariaLabel?: string;
  to?: string;
  param?: string;
  className?: string;
  value?: string;
  activeType?: string;
  activeVanskelighet?: string;
};

const MIN_CHARS_FOR_SUGGESTIONS = 2;

export default function SearchBar({
  id = "q",
  placeholder = "Hvor vil du på tur?",
  ariaLabel = "Søk etter tur",
  to = "/liste",
  param = "q",
  className = "searchbar hero-search",
  value,
  activeType,
  activeVanskelighet,
}: Props) {
  const navigate = useNavigate();
  const { locationsMap, loading } = useLocations();

  const [inputValue, setInputValue] = useState(value ?? "");
  const [showDropdown, setShowDropdown] = useState(false);
  const [hasRequestedSuggestions, setHasRequestedSuggestions] = useState(false);

  const wrapperRef = useRef<HTMLElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setInputValue(value ?? "");
  }, [value]);

  const trimmed = inputValue.trim();
  const rawQuery = trimmed.toLowerCase();
  const query = useDebounce(rawQuery, 200);

  const filteredSuggestions = useMemo(() => {
    if (query.length < MIN_CHARS_FOR_SUGGESTIONS) return [];

    return Object.values(locationsMap)
      .filter((entry) => {
        // minst én tur som matcher aktive filtre
        const hasMatchingTrip = entry.trips.some((trip) => {
          if (activeType && trip.turtype !== activeType) return false;
          if (activeVanskelighet && trip.vanskelighet !== activeVanskelighet)
            return false;
          // søk i navn + lokasjon
          const q = query.toLowerCase();
          return (
            entry.pretty.toLowerCase().includes(q) ||
            trip.navn.toLowerCase().includes(q)
          );
        });

        return hasMatchingTrip;
      })
      .map((entry) => entry.pretty);
  }, [query, locationsMap, activeType, activeVanskelighet]);

  useEffect(() => {
    console.log("locationsMap ready", Object.keys(locationsMap).length);
  }, [locationsMap]);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const q = trimmed;

    setShowDropdown(false);
    if (inputRef.current) {
      inputRef.current.blur();
    }

    navigate({
      pathname: to,
      search: q ? `?${createSearchParams({ [param]: q })}` : "",
    });
  }

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    const next = e.target.value;
    setInputValue(next);

    const trimmedNext = next.trim();
    const longEnough = trimmedNext.length >= MIN_CHARS_FOR_SUGGESTIONS;

    if (longEnough) {
      setShowDropdown(true);
      if (!hasRequestedSuggestions) {
        setHasRequestedSuggestions(true);
      }
    } else {
      setShowDropdown(false);
    }
  }
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  function handleFocus(_e: FocusEvent<HTMLInputElement>) {
    if (trimmed.length > MIN_CHARS_FOR_SUGGESTIONS) {
      setShowDropdown(true);
      if (!hasRequestedSuggestions) {
        setHasRequestedSuggestions(true);
      }
    }
  }

  function handleSuggestionClick(location: string) {
    setInputValue(location);
    setShowDropdown(false);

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

  const shouldShowDropdown =
    showDropdown &&
    trimmed.length >= MIN_CHARS_FOR_SUGGESTIONS &&
    (loading || filteredSuggestions.length > 0 || hasRequestedSuggestions);

  return (
    <section className="searchbar-wrapper" ref={wrapperRef}>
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
            {" "}
            <circle
              cx="11"
              cy="11"
              r="7"
              strokeWidth="2"
              stroke="currentColor"
              fill="none"
            />{" "}
            <path
              d="M20 20l-3.5-3.5"
              strokeWidth="2"
              stroke="currentColor"
              fill="none"
            />{" "}
          </svg>{" "}
          <span className="sr-only">Søk</span>
        </button>
      </form>

      {shouldShowDropdown && (
        <section className="search-suggestions">
          {loading ? (
            <p className="search-suggestions-empty">Laster forslag…</p>
          ) : filteredSuggestions.length > 0 ? (
            <ul role="listbox">
              {filteredSuggestions.map((loc) => (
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
          ) : hasRequestedSuggestions ? (
            <p className="search-suggestions-empty">
              Ingen forslag tilgjengelig
            </p>
          ) : null}
        </section>
      )}
    </section>
  );
}
