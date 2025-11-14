import { describe, it, expect } from 'vitest';
import { screen } from '@testing-library/react';
import { renderWithProviders } from '../../test-utils';
import LinksToOtherPage from '../../../src/components/common/LinksToOtherPage';
import { server } from '../../testServer';
import { graphql, HttpResponse } from 'msw';

describe('LinksToOtherPage', () => {
  it('viser hovedlenker og "Logg inn" når utlogget', async () => {
    renderWithProviders(<LinksToOtherPage />);

    // Statisk lenkesett
    expect(await screen.findByRole('link', { name: /forside/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /turer/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /favoritter/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /om/i })).toBeInTheDocument();

    // MSW mocker Me -> null som default
    expect(screen.getByRole('link', { name: /logg inn/i })).toBeInTheDocument();
  });

  it('viser "Bruker"-lenke når innlogget', async () => {
    server.use(
      graphql.query('Me', () =>
        HttpResponse.json({ data: { me: { id: 'u1', email: 'a@b.no', displayName: 'A' } } })
      )
    );

    renderWithProviders(<LinksToOtherPage />);

    // Statisk lenkesett
    expect(await screen.findByRole('link', { name: /forside/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /turer/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /favoritter/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /om/i })).toBeInTheDocument();

    // Innlogget variant
    expect(await screen.findByRole('link', { name: /bruker/i })).toBeInTheDocument();
  });
});
