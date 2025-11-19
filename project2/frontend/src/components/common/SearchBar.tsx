// components/common/SearchBar.tsx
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
import { type TurType, type Vanskelighet } from "../../hooks/useTurer";

type Props = {
  id?: string;
  placeholder?: string;
  ariaLabel?: string;
  to?: string;
  param?: string;
  className?: string;
  value?: string;

  // brukes fortsatt til å bygge URL, men ikke til kall
  filterType?: TurType;
  filterVanskelighet?: Vanskelighet;

  // ferdigberegnede forslag (fra Filters / ListPage)
  suggestions?: string[];
  loadingSuggestions?: boolean;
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
  filterType,
  filterVanskelighet,
  suggestions = [],
  loadingSuggestions = false,
}: Props) {
  const navigate = useNavigate();

  const [inputValue, setInputValue] = useState(value ?? "");
  const [showDropdown, setShowDropdown] = useState(false);
  const [hasRequestedSuggestions, setHasRequestedSuggestions] =
    useState(false);

  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  // Hold input i sync med prop `value` (fra filter-state)
  useEffect(() => {
    setInputValue(value ?? "");
  }, [value]);

  const trimmed = inputValue.trim();
  const query = trimmed.toLowerCase();

  // 🔍 Filtrer forslag lokalt – ingen setState her → ingen render-løkke
  const filteredSuggestions = useMemo(() => {
    if (query.length < MIN_CHARS_FOR_SUGGESTIONS) return [];
    return suggestions.filter((loc) =>
      loc.toLowerCase().includes(query)
    );
  }, [query, suggestions]);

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
    setInputValue(e.target.value);

    const next = e.target.value.trim();
    if (next.length >= MIN_CHARS_FOR_SUGGESTIONS && !hasRequestedSuggestions) {
      setHasRequestedSuggestions(true);
    }
  }

  function handleFocus(_e: FocusEvent<HTMLInputElement>) {
    if (trimmed.length >= MIN_CHARS_FOR_SUGGESTIONS) {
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

  // Kun for å lukke dropdown når man klikker utenfor – trygt, ingen loop
  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const shouldShowDropdown =
    showDropdown &&
    trimmed.length >= MIN_CHARS_FOR_SUGGESTIONS &&
    (loadingSuggestions || filteredSuggestions.length > 0 || hasRequestedSuggestions);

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

      {shouldShowDropdown && (
        <div className="search-suggestions">
          {loadingSuggestions ? (
            <div className="search-suggestions-empty">Laster forslag…</div>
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
            <div className="search-suggestions-empty">
              Ingen forslag tilgjengelig
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
}
