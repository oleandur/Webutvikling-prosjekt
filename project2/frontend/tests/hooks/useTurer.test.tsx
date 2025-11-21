import { describe, it, expect, vi } from 'vitest';
import React from 'react';
import { renderHook, act, waitFor } from '@testing-library/react';
import {
  ApolloClient,
  InMemoryCache,
  HttpLink,
} from '@apollo/client';
import { graphql, HttpResponse } from 'msw';
import { server } from '../testServer';
import { useTurer, UseTurerOptions, type FiltersState } from '../../src/hooks/trips/useTurer.ts';
import { ApolloProvider } from '@apollo/client/react';

vi.mock('../../src/utils/turUtils', () => ({
  mapVanske: (v: string) => v.toLowerCase(),
}));
// felles ApolloProvider-wrapper
function makeClient() {
  return new ApolloClient({
    cache: new InMemoryCache(),
    link: new HttpLink({ uri: '/graphql', fetch }),
  });
}

function renderUseTurer(initialFilters: FiltersState, initialOptions?: UseTurerOptions) {
  const client = makeClient();
  const wrapper = ({ children }: { children: React.ReactNode }) => (
    <ApolloProvider client={client}>{children}</ApolloProvider>
  );

  return renderHook(
    (props: { filters: FiltersState; options?: UseTurerOptions }) =>
      useTurer(props.filters, props.options),
    {
      wrapper,
      initialProps: {
        filters: initialFilters,
        options: initialOptions,
      },
    }
  );
}

// ———————————————————————————————————————————————
// TESTER
// ———————————————————————————————————————————————
describe('useTurer hook', () => {
  const baseFilters: FiltersState = {
    q: '',
    type: undefined,
    vanskelighet: undefined,
    sort: 'NAVN_ASC',
  };

  it('henter og mapper turer riktig, og beregner totalPages', async () => {
    const { result } = renderUseTurer(baseFilters, { PAGE_SIZE: 20 });
    await waitFor(() => expect(result.current.loading).toBe(false));

    expect(result.current.trips).toHaveLength(1);
    const t = result.current.trips[0];
    expect(t).toMatchObject({
      id: 1,
      navn: 'Rundtur A',
      turtype: 'fot',
      info: { lengde: '5.2 km', tid: '1t 30m', høydemeter: '200 hm' },
      vanskelighetsgrad: 'lett', // oppdatert forventning
      bilder: { galleri: 'a.jpg,b.jpg', sti: '/img/a' },
      isFavourite: true,
    });

    expect(result.current.totalPages).toBe(3); // 42 / 20 = 3
    expect(result.current.page).toBe(1);
  });

  it('goNext stopper på siste side når totalPages er kjent', async () => {
    const { result } = renderUseTurer(baseFilters, { PAGE_SIZE: 20 });
    await waitFor(() => expect(result.current.loading).toBe(false));

    act(() => result.current.setPage(3));
    expect(result.current.page).toBe(3);

    act(() => result.current.goNext());
    expect(result.current.page).toBe(3); // clampet
  });

  it('reseter side til 1 når filtre endres', async () => {
    const { result } = renderUseTurer(baseFilters, { PAGE_SIZE: 20 });
    await waitFor(() => expect(result.current.loading).toBe(false));

    act(() => result.current.setPage(2));
    expect(result.current.page).toBe(2);

    act(() => result.current.setApplied({ ...baseFilters, q: 'skog' }));
    expect(result.current.page).toBe(1);
  });

  it('reberegner side korrekt når PAGE_SIZE endres', async () => {
    // overstyr testserver for count=100
    server.use(
  graphql.query('GetTurerWithCount', () =>
    HttpResponse.json({
      data: {
        turer: [],
        turerCount: 100,
      },
    })
  )
);

    const { result, rerender } = renderUseTurer(baseFilters, { PAGE_SIZE: 20 });

    // Vent til hooken har både lastet og satt totalCount
    await waitFor(() => {
      expect(result.current.loading).toBe(false);
      expect(result.current.totalPages).toBe(5); // 100/20 = 5
    });

    // Sett page til 3 (index 40)
    act(() => result.current.setPage(3));
    expect(result.current.page).toBe(3);

    // Endre PAGE_SIZE -> 10
    rerender({ filters: baseFilters, options: { PAGE_SIZE: 10 } });

    // Vent på useEffect
    await waitFor(() => expect(result.current.page).toBe(3));

    // Endre PAGE_SIZE -> 60
    rerender({ filters: baseFilters, options: { PAGE_SIZE: 60 } });

    await waitFor(() => expect(result.current.page).toBe(2));
  });

  it('setter loading=true mens spørringene kjører', async () => {
    // kunstig delay
    server.use(
      graphql.query('GetTurer', async () => {
        await new Promise((r) => setTimeout(r, 80));
        return HttpResponse.json({ data: { turer: [] } });
      }),
      graphql.query('GetTurerCount', () =>
        HttpResponse.json({ data: { turerCount: 5 } })
      )
    );

    const { result } = renderUseTurer(baseFilters, { PAGE_SIZE: 20 });

    expect(result.current.loading).toBe(true);
    await waitFor(() => expect(result.current.loading).toBe(false));
  });

  it('håndterer feil fra Apollo', async () => {
    // mock error-respons
    server.use(
  graphql.query('GetTurerWithCount', () =>
    HttpResponse.json({
      errors: [{ message: 'Feil' }],
    })
  )
);

    const { result } = renderUseTurer(baseFilters);
    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.error).toBeDefined();
  });
});
