import { useMemo, type ReactNode } from "react";

import { GET_ALL_LOCATIONS } from "../graphql/queries";
import { type LocationGrouped, type LocationTrip } from "./LocationTypes";
import { LocationsContext } from "../hooks/trips/useLocations";
import { useQuery } from "@apollo/client/react";

type AllLocationsData = {
  turer: LocationTrip[] | null;
};

export function LocationsProvider({ children }: { children: ReactNode }) {
  const { data, loading, error } = useQuery<AllLocationsData>(
    GET_ALL_LOCATIONS,
    {
      fetchPolicy: "cache-first",
    }
  );

  const { tripsFilter, locations, locationsMap } = useMemo(() => {
    const trips = data?.turer ?? [];
    const tripsFilter = trips;

    const locationsMap: Record<string, LocationGrouped> = {};
    const locationsSet = new Map<string, string>();

    for (const t of trips) {
      const raw = t.lokasjon?.trim();
      if (!raw) continue;

      const key = raw.toLowerCase();
      const pretty = raw.charAt(0).toUpperCase() + raw.slice(1);

      if (!locationsSet.has(key)) {
        locationsSet.set(key, pretty);
      }

      if (!locationsMap[key]) {
        locationsMap[key] = { pretty, trips: [] };
      }

      if (t.navn && t.vanskelighetsgrad && t.turtype) {
        locationsMap[key].trips.push({
          navn: t.navn,
          vanskelighet: t.vanskelighetsgrad,
          turtype: t.turtype,
        });
      }
    }

    return {
      tripsFilter,
      locations: Array.from(locationsSet.values()),
      locationsMap,
    };
  }, [data]);

  return (
    <LocationsContext.Provider
      value={{ tripsFilter, locations, locationsMap, loading, error }}
    >
      {children}
    </LocationsContext.Provider>
  );
}
