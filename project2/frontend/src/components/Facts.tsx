type FactsProps = {
  typeLabel: string;
  typeIcon?: string;
  vanskelighet: string;
  lengde?: string;
  tid?: string;
  hoydemeter?: string;
  lokasjon?: string;
  className?: string;
  title?: string;
};

export default function Facts({
  typeLabel,
  typeIcon = "🧭",
  vanskelighet,
  lengde = "–",
  tid = "–",
  hoydemeter,
  lokasjon = "",
  className = "fakta-panel",
  title = "Fakta",
}: FactsProps) {
  return (
    <aside className={className} aria-labelledby="fakta-tittel">
      <h2 id="fakta-tittel">{title}</h2>
      <dl className="fakta-liste">
        <dt>Type</dt>
        <dd>
          {typeIcon} {typeLabel}
        </dd>

        <dt>Vanskelighet</dt>
        <dd>{vanskelighet}</dd>

        <dt>Lengde</dt>
        <dd>{lengde}</dd>

        <dt>Tid</dt>
        <dd>
          <time aria-label={`Varighet ${tid}`}>{tid}</time>
        </dd>

        {hoydemeter && (
          <>
            <dt>Høydemeter</dt>
            <dd>{hoydemeter}</dd>
          </>
        )}

        <dt>Område</dt>
        <dd>{lokasjon}</dd>
      </dl>
    </aside>
  );
}
