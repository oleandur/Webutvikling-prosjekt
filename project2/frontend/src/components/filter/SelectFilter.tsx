type SelectProps = {
  className?: string;
  ariaLabel: string;
  value: string | undefined;
  onChange: (newValue: string | undefined) => void;

  options: string[];
  optionAriaLabels?: string[];
  count: string[];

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
  count,
  sortBase,
  disabled,
  disabledOptions,
}: SelectProps) {
  const sortOptions: { value: string; label: string }[] =
    sortBase && sortBase.length > 0
      ? (() => {
          const niceLabels = sortBase.map((base) => {
            const nice = base.charAt(0) + base.slice(1).toLowerCase();
            return nice;
          });

          const maxLen = Math.max(...niceLabels.map((s) => s.length));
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
        const maxLen = Math.max(...options.map((s) => s.length));
        const nbsp = "\u00A0";
        const pad = (s: string) => s.padEnd(maxLen + 1, nbsp);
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
          <option value="">
            {options.length > 3 ? "Turtype" : "Vanskelighetsgrad"}
          </option>

          {options.map((opt, i) => (
            <option
              key={opt}
              value={opt}
              aria-label={optionAriaLabels?.[i] ?? opt}
              disabled={disabledOptions?.includes(opt)}  
            >
              {pad(opt.charAt(0).toUpperCase() + opt.slice(1).toLowerCase()) + ` (${count[i]})`}
            </option>
          ))}
        </>
      ) : (
        sortOptions.map((sortOpt) => (
          <option key={sortOpt.value} value={sortOpt.value}>
            {sortOpt.label}
          </option>
        ))
      )}
    </select>
  );
}
