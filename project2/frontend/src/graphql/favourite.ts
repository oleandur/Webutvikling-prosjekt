import { gql } from "@apollo/client";

export const TOGGLE_FAVOURITE = gql`
  mutation ToggleFavourite($turId: Int!) {
    toggleFavourite(turId: $turId)
  }
`;

export const ADD_FAVOURITE = gql`
  mutation AddFavourite($turId: Int!) {
    addFavourite(turId: $turId)
  }
`;

export const REMOVE_FAVOURITE = gql`
  mutation RemoveFavourite($turId: Int!) {
    removeFavourite(turId: $turId)
  }
`;

export const GET_MY_FAVOURITE_TRIPS = gql`
  query MyFavouriteTrips($first: Int, $offset: Int) {
    myFavouriteTrips(first: $first, offset: $offset) {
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
    myFavouriteTripsTotal
  }
`;
