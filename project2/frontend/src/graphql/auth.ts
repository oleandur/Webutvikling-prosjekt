import { gql } from "@apollo/client";

export const REGISTER = gql`
  mutation Register($input: RegisterInput!) {
    register(input: $input) {
      user {
        id
        email
        displayName
      }
    }
  }
`;

export const LOGIN = gql`
  mutation Login($email: String!, $password: String!) {
    login(email: $email, password: $password) {
      user {
        id
        email
        displayName
      }
    }
  }
`;

export const LOGOUT = gql`
  mutation {
    logout
  }
`;

export const ME = gql`
  query Me {
    me {
      id
      email
      displayName
    }
  }
`;
