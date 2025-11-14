import { screen, within } from '@testing-library/react';

import HomePage from '../../../src/pages/HomePage';
import { renderWithProviders } from '../../test-utils';
import { expect, test } from 'vitest';



test('viser community stats fra GraphQL (mock)', async () => {
  renderWithProviders(<HomePage />);

  // Finn seksjonen med tallene (region med aria-labelledby="community-stats-title")
  const region = await screen.findByRole('region', { name: /Tall fra fellesskapet/i });

  // Tall fra MSW
  expect(within(region).getByText('105+')).toBeInTheDocument();
  expect(within(region).getByText('14+')).toBeInTheDocument();
  expect(within(region).getByText('2 324,6+')).toBeInTheDocument();

  // Etikettnavn – matchet presist
  expect(within(region).getByText(/^turer$/i)).toBeInTheDocument();
  expect(within(region).getByText(/^brukere$/i)).toBeInTheDocument();
  expect(within(region).getByText(/^loggede kilometere$/i)).toBeInTheDocument();
});