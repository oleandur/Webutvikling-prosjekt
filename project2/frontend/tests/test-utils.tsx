import { ApolloClient, InMemoryCache, ApolloProvider, HttpLink } from '@apollo/client';
import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { LocationsProvider } from '../src/context/LocationsContext';

export function renderWithProviders(ui: React.ReactNode) {
  const client = new ApolloClient({
    cache: new InMemoryCache(),
    link: new HttpLink({ uri: '/graphql', fetch: globalThis.fetch }),
  });

  return render(
    <MemoryRouter>
    <ApolloProvider client={client}>
      <LocationsProvider>
      {ui}
      </LocationsProvider>

    </ApolloProvider>
    </MemoryRouter>
  );
}