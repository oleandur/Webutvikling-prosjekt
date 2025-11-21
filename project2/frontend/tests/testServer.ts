import { setupServer } from 'msw/node';
import { graphql, HttpResponse } from 'msw';

export const server = setupServer(
  // Navngitt SiteStats (du har den fra før)
  graphql.query('SiteStats', () =>
    HttpResponse.json({ data: { siteStats: { turer: 105, brukere: 14, kilometer: 2324.6 } } })
  ),

  // Navngitt Me
  graphql.query('Me', () =>
    HttpResponse.json({ data: { me: null} })  // mock: ikke innlogget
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

  // Default trips listing for hooks/components relying on GetTurer / GetTurerCount
  graphql.query('GetTurer', () =>
    HttpResponse.json({
      data: {
        turer: [
          {
            id: 1,
            navn: 'Rundtur A',
            lokasjon: 'Oslo',
            turtype: 'FOT',
            lengdeKm: 5.2,
            hoydemeter: 200,
            tid: '1t 30m',
            vanskelighetsgrad: 'LETT',
            bilderGalleri: 'a.jpg,b.jpg',
            bilderSti: '/img/a',
            isFavourite: true,
            lat: 0,
            lon: 0,
          },
        ],
      },
    })
  ),
  graphql.query('GetTurerCount', () =>
    HttpResponse.json({ data: { turerCount: 42 } })
  ),
  graphql.query('GetTurerWithCount', () =>
    HttpResponse.json({ 
      data: {
        turer: [
          {
            id: 1,
            navn: 'Rundtur A',
            lokasjon: 'Oslo',
            turtype: 'FOT',
            lengdeKm: 5.2,
            hoydemeter: 200,
            tid: '1t 30m',
            vanskelighetsgrad: 'LETT',
            bilderGalleri: 'a.jpg,b.jpg',
            bilderSti: '/img/a',
            isFavourite: true,
            lat: 0,
            lon: 0,
            __typename: "Tur",
          },
        ],
        turerCount: 42,
    } })
  ),
  graphql.query("GetAllLocations", () => {
    HttpResponse.json({
      data: {
        turer: [
          {
            navn: "Topptur",
            lokasjon: "Bergen",
            turtype: "FOT",
            vanskelighetsgrad: "LETT",
            __typename: "Tur",
          }
        ]
      }
    }
  )
  }
),

  graphql.query("ReviewsByTur", () => {
    HttpResponse.json({
      data: {
        reviewsByTur: [],
        turRating: {
          turId: 1,
          count: 0,
          average: 0,
          __typename: "TurRating",
        }
      }
    }
  )
}
  )
);
