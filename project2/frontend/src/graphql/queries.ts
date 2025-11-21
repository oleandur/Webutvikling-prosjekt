import { gql } from "@apollo/client";

export const GET_TURER_WITH_COUNT = gql`
  query GetTurerWithCount(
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

    turerCount(
      sok: $sok
      type: $type
      vanskelighet: $vanskelighet
      lokasjon: $lokasjon
    )
  }
`;

export const GET_TURER_FACETS = gql`
  query GetTurerFacets(
    $sok: String
    $type: TurType
    $vanskelighet: Vanskelighet
  ) {
    typeFacet: turer(
      sok: $sok
      vanskelighet: $vanskelighet
      first: 500
      offset: 0
      sort: NAVN_ASC
    ) {
      id
      turtype
      vanskelighetsgrad
      lokasjon
    }

    vanskeFacet: turer(
      sok: $sok
      type: $type
      first: 500
      offset: 0
      sort: NAVN_ASC
    ) {
      id
      turtype
      vanskelighetsgrad
      lokasjon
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




export const GET_ALL_LOCATIONS = gql`
  query GetAllLocations {
    turer {        # ev. trips / allTrips / etc.
      navn
      lokasjon     # tilpass feltnavn
      turtype
      vanskelighetsgrad
      
      
    }
  }
`;export const GET_SITE_STATS = gql`
  query SiteStats {
    siteStats {
      turer
      brukere
      kilometer
    }
  }
`;

export const GET_TRIP_FACETS = gql`
  query GetTripFacets(
    $q: String
    $lokasjon: String
    $type: TurType
    $vanskelighet: Vanskelighet
  ) {
    tripFacets(
      q: $q
      lokasjon: $lokasjon
      type: $type
      vanskelighet: $vanskelighet
    ) {
      typeCounts {
        type
        count
      }
      vanskeCounts {
        vanskelighetsgrad
        count
      }
    }
  }
`;
