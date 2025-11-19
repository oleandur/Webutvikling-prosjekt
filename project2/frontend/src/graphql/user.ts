import { gql } from "@apollo/client";
export const MY_REVIEWS = gql`
  query MyReviews($first: Int, $offset: Int) {
    myReviews(first: $first, offset: $offset) {
      id
      turId
      rating
      melding
      createdAt
      tur {
        id
        navn
      }
    }
    myReviewsTotal
  }
`;
