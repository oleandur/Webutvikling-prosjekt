import type { Trip } from "../components/trips/TripCard";

/**
 * Local favourites (british spelling).
 * Lagres som et map { [id:number]: Trip } i localStorage.
 */

const KEY = "turfinder:favourites:v1";
type FavMap = Record<number, Trip>;

/* ---------- Utils ---------- */

function safeParse(json: string | null): unknown {
  if (!json) return {};
  try {
    return JSON.parse(json);
  } catch {
    return {};
  }
}

function coerceId(v: unknown): number | null {
  const n = Number(v);
  return Number.isFinite(n) && n > 0 ? n : null;
}

function normaliseTrip(t: any): Trip | null {
  if (!t || typeof t !== "object") return null;
  const id = coerceId((t as any).id);
  if (!id) return null;

  // Bevar så lite som mulig, men nok til TripCard
  const navn = String((t as any).navn ?? "");
  const lokasjon = (t as any).lokasjon ?? "";
  const turtype = String((t as any).turtype ?? "fot");

  const lengdeKm = (t as any).lengdeKm;
  const tid = (t as any).tid ?? null;
  const hoydemeter = (t as any).hoydemeter;

  // Støtter begge stavingene i data som kommer inn, men normaliserer til TripCard-formatet deres
  const vanskelighetsgrad = ((): Trip["vanskelighetsgrad"] => {
    const v = (t as any).vanskelighetsgrad ?? (t as any).vanske;
    if (typeof v !== "string") return "middels";
    const s = v.toLowerCase();
    if (s.startsWith("lett")) return "lett";
    if (s.startsWith("middel") || s.startsWith("moderat")) return "middels";
    if (s.startsWith("vans")) return "vanskelig";
    return "middels";
  })();

  const bilderGalleri =
    (t as any).bilderGalleri ?? (t as any).bilder?.galleri ?? "";
  const bilderSti = (t as any).bilderSti ?? (t as any).bilder?.sti ?? "";

  const trip: Trip = {
    id,
    navn,
    lokasjon: lokasjon || "",
    turtype: turtype.toLowerCase(),
    info: {
      lengde:
        typeof lengdeKm === "number"
          ? `${lengdeKm} km`
          : (t.info?.lengde ?? "–"),
      tid: tid ?? t.info?.tid ?? "–",
      høydemeter:
        typeof hoydemeter === "number"
          ? `${hoydemeter} hm`
          : (t.info?.høydemeter ?? "–"),
    },
    vanskelighetsgrad,
    bilder: {
      galleri: String(bilderGalleri || ""),
      sti: String(bilderSti || ""),
    },
    // Hvis noen har lagret isFavorite/i sFavourite i objektet tidligere, behold det – men det brukes ikke som
    // kilde til sannhet lokalt uansett.
    isFavourite:
      typeof (t as any).isFavourite === "boolean"
        ? (t as any).isFavourite
        : undefined,
  };

  return trip;
}

function migrate(value: unknown): FavMap {
  // Forvent enten map {id: Trip} eller array Trip[]
  const out: FavMap = {};
  if (Array.isArray(value)) {
    for (const raw of value) {
      const t = normaliseTrip(raw);
      if (t) out[t.id] = t;
    }
    return out;
  }
  if (value && typeof value === "object") {
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      const id = coerceId(k);
      const t = normaliseTrip(v);
      if (id && t) out[id] = t;
    }
  }
  return out;
}

/* ---------- Storage core ---------- */

function readAll(): FavMap {
  if (typeof window === "undefined") return {};
  const raw = safeParse(window.localStorage.getItem(KEY));
  return migrate(raw);
}

function writeAll(map: FavMap) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(KEY, JSON.stringify(map));
  window.dispatchEvent(new CustomEvent("favourites:changed"));
}

/* ---------- Public API (british spelling) ---------- */

export function getAllFavourites(): Trip[] {
  const map = readAll();
  return Object.values(map);
}

export function getFavouriteIds(): number[] {
  const map = readAll();
  return Object.keys(map).map((k) => Number(k));
}

export function hasFavourite(id: number): boolean {
  const map = readAll();
  return Boolean(map[id]);
}

// Backwards-compat alias (dere bruker isFavourite i knapp)
export function isFavourite(id: number): boolean {
  return hasFavourite(id);
}

export function addFavourite(trip: Trip) {
  const map = readAll();
  const t = normaliseTrip(trip);
  if (!t) return;
  map[t.id] = t;
  writeAll(map);
}

export function removeFavourite(id: number) {
  const map = readAll();
  if (map[id]) {
    delete map[id];
    writeAll(map);
  }
}

export function clearFavourites() {
  writeAll({});
}

/**
 * Erstatt hele listen (nyttig hvis dere henter fra server og vil ha lokal fallback i sync).
 */
export function setFavourites(trips: Trip[]) {
  const map: FavMap = {};
  for (const tr of trips) {
    const t = normaliseTrip(tr);
    if (t) map[t.id] = t;
  }
  writeAll(map);
}

/**
 * Simple pub/sub for UI som vil oppdatere seg når listen endres,
 * også på tvers av faner.
 */
export function subscribe(cb: () => void) {
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) cb();
  };
  const onCustom = () => cb();

  window.addEventListener("storage", onStorage);
  window.addEventListener("favourites:changed", onCustom);

  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener("favourites:changed", onCustom);
  };
}
