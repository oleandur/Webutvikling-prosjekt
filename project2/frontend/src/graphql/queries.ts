import { gql } from "@apollo/client";

// ... behold eksisterende GET_TURER, GET_TUR, GET_TURER_COUNT, GET_SITE_STATS, GET_ALL_LOCATIONS

// 1) Kombinert liste + count for useTurer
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

// 2) Kombinert facet-query for Filters (type + vanskelighet)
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


export const GET_SITE_STATS = gql`
  query SiteStats {
    siteStats {
      turer
      brukere
      kilometer
    }
  }
`;