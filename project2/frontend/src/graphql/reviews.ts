import { gql } from "@apollo/client";

export const REVIEWS_BY_TUR = gql`
  query ReviewsByTur($turId: Int!, $first: Int, $offset: Int) {
    reviewsByTur(turId: $turId, first: $first, offset: $offset) {
      id
      turId
      melding
      rating
      createdAt
      user {
        id
        email
        displayName
      }
    }
    turRating(turId: $turId) {
      turId
      count
      average
    }
  }
`;

export const UPSERT_REVIEW = gql`
  mutation UpsertReview($turId: Int!, $rating: Int!, $melding: String) {
    upsertReview(turId: $turId, rating: $rating, melding: $melding) {
      id
      turId
      melding
      rating
      createdAt
      user {
        id
        email
        displayName
      }
    }
  }
`;
