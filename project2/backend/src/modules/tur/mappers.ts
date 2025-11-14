export const toDbTurtype: Record<string, string> = {
  FOT: "fot",
  SKI: "ski",
  SYKKEL: "sykkel",
  ANNET: "annet",
  BREVANDRING: "brevandring",
};

export const fromDbTurtype: Record<string, string> = {
  fot: "FOT",
  ski: "SKI",
  sykkel: "SYKKEL",
  annet: "ANNET",
  brevandring: "BREVANDRING",
};

export const toDbVanske: Record<string, string> = {
  LETT: "lett",
  MODERAT: "moderat",
  VANSKELIG: "vanskelig",
};

export const fromDbVanske: Record<string, string> = {
  lett: "LETT",
  moderat: "MODERAT",
  vanskelig: "VANSKELIG",
};

/* Row → GraphQL */

export const mapRow = (r: any) => ({
  id: r.id,
  navn: r.navn,
  lokasjon: r.lokasjon,
  turtype: fromDbTurtype[r.turtype] ?? "ANNET",
  lengdeKm: r.lengde_km !== null ? Number(r.lengde_km) : null,
  hoydemeter: r.hoydemeter,
  tid: r.tid,
  vanskelighetsgrad: fromDbVanske[r.vanskelighetsgrad] ?? "MODERAT",
  bilderSti: r.bilder_sti,
  bilderGalleri: r.bilder_galleri,
  lat: r.lat,
  lon: r.lon,
});

/* Hjelpere */

export function sortToSql(sort?: string): string {
  switch (sort) {
    case "LENGDE_ASC":
      return "lengde_km ASC NULLS LAST";
    case "LENGDE_DESC":
      return "lengde_km DESC NULLS LAST";
    case "HOYDE_ASC":
      return "hoydemeter ASC NULLS LAST";
    case "HOYDE_DESC":
      return "hoydemeter DESC NULLS LAST";
    case "NAVN_DESC":
      return "navn DESC";
    case "NAVN_ASC":
    default:
      return "navn ASC";
  }
}
