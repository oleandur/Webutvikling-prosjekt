import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Footer from '../../../src/components/common/Footer';
import { describe, expect, test, vi } from 'vitest';

describe('Footer scroll-to-top', () => {
  test('kaller window.scrollTo ved klikk', async () => {
    const user = userEvent.setup();
    const scrollTo = vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
    render(<Footer />);

    const btn = screen.getByRole('button', { name: /til toppen/i });
    await user.click(btn);

    expect(scrollTo).toHaveBeenCalledWith({ top: 0, behavior: 'smooth' });
  });
});