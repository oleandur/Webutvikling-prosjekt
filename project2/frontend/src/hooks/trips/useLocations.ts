import { createContext, useContext } from "react";
import { type LocationGrouped, type LocationTrip } from "../../context/LocationTypes";

type LocationsContextValue = {
  tripsFilter: LocationTrip[];
  locations: string[];
  locationsMap: Record<string, LocationGrouped>;
  loading: boolean;
  error: Error | undefined;
};

export const LocationsContext = createContext<
  LocationsContextValue | undefined
>(undefined);

export function useLocations() {
  const ctx = useContext(LocationsContext);
  if (!ctx) {
    throw new Error("useLocations must be used inside a LocationsProvider");
  }
  return ctx;
}
