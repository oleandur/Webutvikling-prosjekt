import { setupServer } from 'msw/node';
import { graphql, HttpResponse } from 'msw';

export const server = setupServer(
  // Navngitt SiteStats (du har den fra før)
  graphql.query('SiteStats', () =>
    HttpResponse.json({ data: { siteStats: { turer: 105, brukere: 14, kilometer: 2324.6 } } })
  ),

  // Navngitt Me
  graphql.query('Me', () =>
    HttpResponse.json({ data: { me: null } })  // mock: ikke innlogget
  ),

  // (valgfritt) resten om du trenger dem i tester
  graphql.mutation('Register', () =>
    HttpResponse.json({ data: { register: { user: { id: 'u1', email: 'a@b.no', displayName: 'A' } } } })
  ),
  graphql.mutation('Login', () =>
    HttpResponse.json({ data: { login: { user: { id: 'u1', email: 'a@b.no', displayName: 'A' } } } })
  ),
  graphql.mutation('Logout', () =>
    HttpResponse.json({ data: { logout: true } })
  ),
);
