export function capitalize(s: string): string {
  return s ? s.charAt(0).toUpperCase() + s.slice(1) : "";
}

export function activityLabel(t: string): string {
  switch (t) {
    case "fot":
      return "Fottur";
    case "ski":
      return "Skitur";
    case "sykkel":
      return "Sykkeltur";
    default:
      return capitalize(t);
  }
}

export function activityIcon(t: string): string {
  switch (t) {
    case "fot":
      return "🥾";
    case "ski":
      return "🎿";
    case "sykkel":
      return "🚴";
    case "brevandring":
      return "🧊";
    case "lett":
      return "🟢";
    case "middels":
      return "🟡";
    case "vanskelig":
      return "🔴";
    default:
      return "🧭";
  }
}

export function mapVanske(v?: string): "lett" | "middels" | "vanskelig" {
  switch (v) {
    case "LETT":
      return "lett";
    case "MODERAT":
      return "middels";
    case "VANSKELIG":
      return "vanskelig";
    default:
      return "middels";
  }
}
