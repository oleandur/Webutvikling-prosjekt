import type { Trip } from "../components/trips/TripCard";

/**
 * Local favourites (british spelling).
 * Lagres som et map { [id:number]: Trip } i localStorage.
 */

const KEY = "turfinder:favourites:v1";
type FavMap = Record<number, Trip>;

/* ---------- Type guards & safe access ---------- */

function isRecord(x: unknown): x is Record<string, unknown> {
  return typeof x === "object" && x !== null;
}

function getStr(obj: unknown, key: string, fallback = ""): string {
  if (!isRecord(obj)) return fallback;
  const v = obj[key];
  return typeof v === "string" ? v : fallback;
}

function getNum(obj: unknown, key: string): number | null {
  if (!isRecord(obj)) return null;
  const v = obj[key];
  const n = typeof v === "number" ? v : Number(v as unknown);
  return Number.isFinite(n) ? n : null;
}

function getNestedRecord(
  obj: unknown,
  key: string
): Record<string, unknown> | null {
  if (!isRecord(obj)) return null;
  const v = obj[key];
  return isRecord(v) ? v : null;
}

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

function normaliseTrip(t: unknown): Trip | null {
  if (!isRecord(t)) return null;

  // id
  const id = coerceId(t.id);
  if (!id) return null;

  // Bevar så lite som mulig, men nok til TripCard
  const navn = getStr(t, "navn", "");
  const lokasjonRaw = t["lokasjon"];
  const lokasjon = typeof lokasjonRaw === "string" ? lokasjonRaw : "";

  const turtype = getStr(t, "turtype", "fot");

  const lengdeKm = getNum(t, "lengdeKm");
  const tidRaw = t["tid"];
  const tid = typeof tidRaw === "string" ? tidRaw : null;
  const hoydemeter = getNum(t, "hoydemeter");

  // Støtter begge stavingene i data som kommer inn, men normaliserer til TripCard-formatet deres
  const vanskelighetsgrad = ((): Trip["vanskelighetsgrad"] => {
    const vg = getStr(t, "vanskelighetsgrad", "") || getStr(t, "vanske", "");
    if (!vg) return "middels";
    const s = vg.toLowerCase();
    if (s.startsWith("lett")) return "lett";
    if (s.startsWith("middel") || s.startsWith("moderat")) return "middels";
    if (s.startsWith("vans")) return "vanskelig";
    return "middels";
  })();

  // bilder.* kan komme både flatt og nestet
  const bilderGalleriFlat = getStr(t, "bilderGalleri", "");
  const bilderStiFlat = getStr(t, "bilderSti", "");
  const bilderNested = getNestedRecord(t, "bilder");
  const bilderGalleriNested = getStr(bilderNested, "galleri", "");
  const bilderStiNested = getStr(bilderNested, "sti", "");

  // info.* kan eksistere inne i t.info
  const infoNested = getNestedRecord(t, "info");
  const infoLengde =
    typeof lengdeKm === "number"
      ? `${lengdeKm} km`
      : getStr(infoNested, "lengde", "–");

  const infoTid = tid ?? getStr(infoNested, "tid", "–");

  const infoHoydemeter =
    typeof hoydemeter === "number"
      ? `${hoydemeter} hm`
      : getStr(infoNested, "høydemeter", "–");

  const isFavouriteRaw = t["isFavourite"];
  const isFavourite =
    typeof isFavouriteRaw === "boolean" ? isFavouriteRaw : undefined;

  const trip: Trip = {
    id,
    navn,
    lokasjon: lokasjon || "",
    turtype: turtype.toLowerCase(),
    info: {
      lengde: infoLengde,
      tid: infoTid,
      høydemeter: infoHoydemeter,
    },
    vanskelighetsgrad,
    bilder: {
      galleri: String(bilderGalleriFlat || bilderGalleriNested || ""),
      sti: String(bilderStiFlat || bilderStiNested || ""),
    },
    // behold, men ikke kilde til sannhet
    isFavourite,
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
  if (isRecord(value)) {
    for (const [k, v] of Object.entries(value)) {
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
  // CustomEvent is generic in lib.d.ts, but we don't pass a payload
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
