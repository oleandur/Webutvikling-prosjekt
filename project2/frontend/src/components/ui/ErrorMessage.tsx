type Props = {
  title?: string; // overskrift
  error?: unknown; // Error | ApolloError | string
  details?: string; // overstyr tekst
  onRetry?: () => void; // valgfri "Prøv igjen"
  className?: string;
};

function hasMessage(x: unknown): x is { message: string } {
  return (
    typeof x === "object" &&
    x !== null &&
    "message" in x &&
    typeof (x as { message?: unknown }).message === "string"
  );
}

export default function ErrorMessage({
  title = "Noe gikk galt",
  error,
  details,
  onRetry,
  className,
}: Props) {
  const message =
    details ??
    (typeof error === "string"
      ? error
      : hasMessage(error)
        ? error.message
        : "Kunne ikke laste innholdet. Prøv igjen.");

  return (
    <section
      role="alert"
      aria-live="assertive"
      className={className}
      style={{
        border: "1px solid var(--error-border, #f2c3c3)",
        background: "var(--error-bg, #fff6f6)",
        color: "var(--error-fg, #7a1f1f)",
        padding: "1rem",
        borderRadius: 12,
      }}
    >
      <h3 style={{ margin: 0 }}>{title}</h3>
      <p style={{ margin: ".5rem 0 0" }}>{message}</p>
      {onRetry && (
        <p style={{ marginTop: ".75rem" }}>
          <button className="knapp" type="button" onClick={onRetry}>
            Prøv igjen
          </button>
        </p>
      )}
    </section>
  );
}
