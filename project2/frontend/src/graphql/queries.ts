import { gql } from "@apollo/client";

export const GET_TURER = gql`
  query GetTurer(
    $sok: String
    $type: TurType
    $vanskelighet: Vanskelighet
    $lokasjon: String
    $first: Int
    $offset: Int
    $sort: TurSort
  ) {
    turer(
      sok: $sok
      type: $type
      vanskelighet: $vanskelighet
      lokasjon: $lokasjon
      first: $first
      offset: $offset
      sort: $sort
    ) {
      id
      navn
      lokasjon
      turtype
      lengdeKm
      hoydemeter
      tid
      vanskelighetsgrad
      bilderGalleri
      bilderSti
      isFavourite
      lat
      lon
    }
  }
`;

export const GET_TUR = gql`
  query GetTur($id: ID!) {
    tur(id: $id) {
      id
      navn
      lokasjon
      turtype
      lengdeKm
      hoydemeter
      tid
      vanskelighetsgrad
      bilderGalleri
      bilderSti
      isFavourite
      lat
      lon
    }
  }
`;

export const GET_TURER_COUNT = gql`
  query GetTurerCount(
    $sok: String
    $type: TurType
    $vanskelighet: Vanskelighet
    $lokasjon: String
  ) {
    turerCount(
      sok: $sok
      type: $type
      vanskelighet: $vanskelighet
      lokasjon: $lokasjon
    )
  }
`;

export const GET_SITE_STATS = gql`
  query SiteStats {
    siteStats {
      turer
      brukere
      kilometer
    }
  }
`;


export const GET_ALL_LOCATIONS = gql`
  query GetAllLocations {
    turer {        # ev. trips / allTrips / etc.
      lokasjon     # tilpass feltnavn
    }
  }
`;