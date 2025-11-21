export type LocationGrouped = {
  pretty: string;
  trips: { navn: string; turtype: string; vanskelighet: string }[];
};

export type LocationTrip = {
  lokasjon?: string | null;
  navn?: string;
  turtype?: string;
  vanskelighetsgrad?: string;
};
