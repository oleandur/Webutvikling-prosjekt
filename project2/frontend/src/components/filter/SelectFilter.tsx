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
};

export default function SelectFilter({
  className = "",
  ariaLabel,
  value,
  onChange,
  options,
  optionAriaLabels,
  sortBase,
}: SelectProps) {
  // Hvis sortering, generer ASC/DESC med padding
  const sortOptions: { value: string; label: string }[] =
    sortBase && sortBase.length > 0
      ? (() => {
          // Pene labels: NAVN -> Navn, LENGDE -> Lengde osv.
          const niceLabels = sortBase.map((base) => {
            const nice = base.charAt(0) + base.slice(1).toLowerCase();
            return nice;
          });

          // Lengste tekstlengde
          const maxLen = Math.max(...niceLabels.map((s) => s.length));

          // NBSP = non-breaking space → blir ikke "kollapset" til én space
          const nbsp = "\u00A0";
          const pad = (s: string) => s.padEnd(maxLen + 1, nbsp);

          return sortBase.flatMap((base, i) => {
            const padded = pad(niceLabels[i]);

            return [
              {
                value: `${base}_ASC`,
                label: `${padded}↑`,
              },
              {
                value: `${base}_DESC`,
                label: `${padded}↓`,
              },
            ];
          });
        })()
      : [];

  const isSortSelect = sortOptions.length > 0;

  return (
    <select
      className={className}
      aria-label={ariaLabel}
      value={value ?? ""}
      onChange={(e) => onChange(e.target.value || undefined)}
    >
      {/* Tomt valg */}
      <option value="">
        {isSortSelect
          ? "Sorter etter:"
          : options.length > 3
            ? "Turtype"
            : "Vanskelighetsgrad"}
      </option>

      {/* Vanlige alternativer – brukes bare når dette IKKE er sorterings-select */}
      {!isSortSelect &&
        options.map((opt, i) => (
          <option
            key={opt}
            value={opt}
            aria-label={optionAriaLabels?.[i] ?? opt}
          >
            {optionAriaLabels?.[i] ?? opt}
          </option>
        ))}

      {/* Sorteringsalternativer */}
      {sortOptions.map((sortOpt) => (
        <option key={sortOpt.value} value={sortOpt.value}>
          {sortOpt.label}
        </option>
      ))}
    </select>
  );
}
