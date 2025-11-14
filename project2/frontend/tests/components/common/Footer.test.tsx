import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, test, vi } from 'vitest';
import { renderWithProviders } from '../../test-utils';
import Footer from '../../../src/components/common/Footer';

describe('Footer scroll-to-top', () => {
  test('kaller window.scrollTo ved klikk', async () => {
    const user = userEvent.setup();
    const scrollTo = vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
    renderWithProviders(<Footer />);

    const btn = screen.getByRole('button', { name: /til toppen/i });
    await user.click(btn);

    expect(scrollTo).toHaveBeenCalledWith({ top: 0, behavior: 'smooth' });
  });
});