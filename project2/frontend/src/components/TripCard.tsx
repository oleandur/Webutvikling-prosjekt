import { Link } from "react-router-dom";
import "../styles/TripCard.css";

export type TripInfo = {
  lengde?: string;
  høydemeter?: string;
  tid?: string;
};

export type TripImages = {
  lokasjon?: string;
  sti?: string;
  galleri?: string;
};

export type Trip = {
  id: number;
  navn: string;
  lokasjon?: string;
  turtype: "fot" | "ski" | "sykkel" | "brevandring" | string;
  info?: TripInfo;
  vanskelighetsgrad: "lett" | "middels" | "vanskelig" | string;
  bilder?: TripImages;
};

type TripCardProps = {
  trip: Trip;
};

export default function TripCard({ trip }: 
  TripCardProps) {
  const {
    id,
    navn = "",
    lokasjon = "",
    turtype = "fot",
    info,
    vanskelighetsgrad = "middels",
    bilder,
  } = trip;

  const lengde = info?.lengde ?? "–";
  const tid = info?.tid ?? "–";
  const galleri = bilder?.galleri ?? "";

  const difficultyLabel = capitalize(vanskelighetsgrad);
  const regionLabel = capitalize(lokasjon);
  const activityIcon = getActivityIcon(turtype);
  const difficultyIcon = "⛷️"; // placeholder

  return (
    <li className="cards-list_item">
      <Link
        to={`/tur/${id}`}
        className="turkort_lenke"
        aria-label={`Åpne detaljer for ${navn}`}
      >
        <article className="turkort" aria-labelledby={`trip-${id}-title`}>
          <figure className="turkort_bildecontainer">
            <img
              className="turkort_bilde"
              src={galleri}
              alt={`${navn} – illustrasjonsbilde`}
              loading="lazy"
            />
          </figure>

          <section className="turkort_innhold">
            <p className="turkort_region">{regionLabel}</p>

            <h3 id={`trip-${id}-title`} className="turkort_tittel">
              {navn}
            </h3>

            <ul className="turkort_meta" aria-label="Turinfo">
              <li className="turkort_metaItem" title={difficultyLabel}>
                <span className="turkort_metaIcon" aria-hidden="true">{difficultyIcon}</span>
                <span className="turkort_metaText">
                  {/* {difficultyLabel === "Svært vanskelig" ? "Svært krevende tur" : `${difficultyLabel} tur`} */}
                  {`${difficultyLabel} tur`}
                </span>
              </li>
              <li className="turkort_metaItem" title={`Tid ${tid}`}>
                <span className="turkort_metaIcon" aria-hidden="true">⏱️</span>
                <span className="turkort_metaText">{tid}</span>
              </li>
              <li className="turkort_metaItem" title={`Lengde ${lengde}`}>
                <span className="turkort_metaIcon" aria-hidden="true">📏</span>
                <span className="turkort_metaText">{lengde}</span>
              </li>
              <li className="turkort_metaItem" title={`Turtype: ${turtype}`}>
                <span className="turkort_metaIcon" aria-hidden="true">{activityIcon}</span>
                <span className="turkort_metaText">{labelForActivity(turtype)}</span>
              </li>
            </ul>
          </section>
        </article>
      </Link>
    </li>
  );
}

// Hjelpefunksjoner
function capitalize(s: string) {
  return s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
}
function labelForActivity(t: string) {
  switch (t) {
    case "fot": return "Fottur";
    case "ski": return "Skitur";
    case "sykkel": return "Sykkeltur";
    default: return capitalize(t);
  }
}
function getActivityIcon(t: string) {
  switch (t) {
    case "fot": return "🥾";
    case "ski": return "🎿";
    case "sykkel": return "🚴";
    default: return "🧭";
  }
}
