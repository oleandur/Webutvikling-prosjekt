type SelectProps = {
  className?: string;
  ariaLabel: string;
  value: string | undefined;
  onChange: (newValue: string | undefined) => void;

  // Vanlige alternativer → eks. ["FOT", "SKI", ...]
  options: string[];
  optionAriaLabels?: string[];

  // Sorteringsversjon
  // eks: ["NAVN", "LENGDE", "HOYDE"]
  sortBase?: string[];

  disabled?: boolean;
  disabledOptions?: string[];
};

export default function SelectFilter({
  className,
  ariaLabel,
  value,
  onChange,
  options,
  optionAriaLabels,
  sortBase,
  disabled,
  disabledOptions,
}: SelectProps) {
  // Hvis sortering, generer ASC/DESC
  const sortOptions =
    sortBase?.flatMap((base) => [
      {
        value: `${base}_ASC`,
        label: `${base.charAt(0)}${base.slice(1).toLowerCase()} ↑`,
      },
      {
        value: `${base}_DESC`,
        label: `${base.charAt(0)}${base.slice(1).toLowerCase()} ↓`,
      },
    ]) ?? [];

  return (
    <select
      className={className}
      aria-label={ariaLabel}
      value={value ?? ""}
      onChange={(e) => onChange(e.target.value || undefined)}
      disabled={disabled}
    >
      {!sortBase ? (
        <>
          {/* Tomt valg */}
          <option value="">
            {options.length > 3 ? "Turtype" : "Vanskelighetsgrad"}
          </option>

          {/* Vanlige alternativer */}
          {options.map((opt, i) => (
            <option
              key={opt}
              value={opt}
              aria-label={optionAriaLabels?.[i] ?? opt}
              disabled={disabledOptions?.includes(opt)}  
            >
              {optionAriaLabels?.[i] ?? opt}
            </option>
          ))}
        </>
      ) : (
        // Sorteringsalternativer
        sortOptions.map((sortOpt) => (
          <option key={sortOpt.value} value={sortOpt.value}>
            {sortOpt.label}
          </option>
        ))
      )}
    </select>
  );
}
