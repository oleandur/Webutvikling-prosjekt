import type { Trip } from "../components/TripCard";

const KEY = "turfinder:favourites:v1";

type FavMap = Record<number, Trip>;

function safeParse(json: string | null): FavMap {
  if (!json) return {};
  try {
    const data = JSON.parse(json);
    if (data && typeof data === "object") return data as FavMap;
  } catch {

  }
  return {};
}

function readAll(): FavMap {
  if (typeof window === "undefined") return {};
  return safeParse(window.localStorage.getItem(KEY));
}

function writeAll(map: FavMap) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(KEY, JSON.stringify(map));
  window.dispatchEvent(new CustomEvent("favourites:changed"));
}

export function getAllFavourites(): Trip[] {
  const map = readAll();
  return Object.values(map);
}

export function isFavourite(id: number): boolean {
  const map = readAll();
  return Boolean(map[id]);
}

export function addFavourite(trip: Trip) {
  const map = readAll();
  map[trip.id] = trip;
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
