import { gql } from "@apollo/client";

export const GET_TURER = gql`
  query GetTurer(
    $sok: String
    $type: TurType
    $vanskelighet: Vanskelighet
    $lokasjon: String
    $first: Int = 50
    $offset: Int = 0
    $sort: TurSort = NAVN_ASC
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
    }
  }
`;