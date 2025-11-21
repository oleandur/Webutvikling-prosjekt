import { TurType, Vanskelighet } from "../hooks/trips/useTurer";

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
    case "MIDDELS":
      return "middels";
    case "VANSKELIG":
      return "vanskelig";
    default:
      return "middels";
  }
}


export const ALL_TYPES: TurType[] = ["FOT", "SKI", "SYKKEL", "BREVANDRING"];
export const ALL_VANSKE: Vanskelighet[] = ["LETT", "MIDDELS", "VANSKELIG"];

export function getTripType(trip: any): TurType | undefined {
  const raw =
    trip.type ??
    trip.turtype ??
    trip.meta?.type ??
    trip.meta?.turtype ??
    trip.meta?.typeCode;

  if (typeof raw === "string") {
    const upper = raw.toUpperCase();
    if (ALL_TYPES.includes(upper as TurType)) {
      return upper as TurType;
    }

    const norm = raw.trim().toLowerCase();
    if (norm.startsWith("fot")) return "FOT";
    if (norm.startsWith("ski")) return "SKI";
    if (norm.startsWith("sykkel")) return "SYKKEL";
    if (norm.startsWith("brev")) return "BREVANDRING";
  }

  const label = trip.meta?.typeLabel;
  if (typeof label === "string") {
    const norm = label.trim().toLowerCase();
    if (norm.startsWith("fot")) return "FOT";
    if (norm.startsWith("ski")) return "SKI";
    if (norm.startsWith("sykkel")) return "SYKKEL";
    if (norm.startsWith("brev")) return "BREVANDRING";
  }

  return undefined;
}

export function getTripVanske(trip: any): Vanskelighet | undefined {
  const raw =
    trip.vanskelighet ??
    trip.vanskelighetsgrad ??
    trip.meta?.vanskelighetsgrad ??
    trip.meta?.vanske;

  if (typeof raw === "string") {
    const upper = raw.toUpperCase();
    if (ALL_VANSKE.includes(upper as Vanskelighet)) {
      return upper as Vanskelighet;
    }

    const norm = raw.trim().toLowerCase();
    if (norm.startsWith("lett")) return "LETT";
    if (norm.startsWith("middels")) return "MIDDELS";
    if (norm.startsWith("vanskelig")) return "VANSKELIG";
  }

  return undefined;
}