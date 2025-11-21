# Ut på tur! - Prosjekt 2, gruppe 27

>lenke til VM: <http://it2810-27.idi.ntnu.no/project2/>

Ut på tur! er en applikasjon som skal hjelpe deg med å finne interessante turer. Ved bruk av denne applikasjonen skal du ha mulighet til å se turforslag, filtrere på ulike kriterier, søke på turer, klikke deg inn og se mer detaljer om turene og kunne lagre en liste med turer som favoritter.

PS. Easter egg dersom man prøver å åpne sider som ikke eksisterer (f.eks: [project2/finnesikke](http://it2810-27.idi.ntnu.no/project2/finnesikke))

## Innhold

- [Kjøring av applikasjonen](#kjøring-av-applikasjonen)
- [Funksjonalitet](#funksjonalitet)
- [Teknologi og arkitektur](#teknologi-og-arkitektur)
- [Bærekraft](#bærekraft)
- [Prosjektstruktur](#prosjektstruktur)
- [Backend](#backend-på-vm)
- [Oppsett av database](#oppsett-av-database)
- [Arbeidsflyt](#arbeidsflyt)
- [Tester](#tester)
- [Bruk av KI](#bruk-av-ki)

## Kjøring av applikasjonen

Hvis du ønsker å kjøre applikasjonen lokalt og ikke i VM kan du følge disse stegene.

1. clone repoet lokalt

2. I frontend må du lage en .env fil hvis det ikke er en der allerede. Innholdet skal være dette (frontend/.env):

```env
VITE_GRAPHQL_URL=http://localhost:3001/graphql
```

3. Lag en .env fil direkte i backend som har dette innholdet (backend/.env):

```env
PORT=3001
DATABASE_URL=postgresql://appuser:passord@it2810-27.idi.ntnu.no:5432/turdb
CORS-ORIGIN=http://localhost:5173 //5173 er den vanlige porten vi får, hvis du får noe annet skriv heller den porten.
NODE_ENV=development
```

4. videre følger du disse stegene i en terminal

```env
    cd project2
    cd frontend
    npm install
    npm run dev
```

5. i en ny terminal kjører du disse stegene

```env
    cd project2
    cd backend
    npm install
    npm run dev
```

Merk: Backend må ha tilgang til databasen på VM, og derfor må du være koblet til NTNUs nettverk eller bruke VPN.

>åpne så prosjektet i <http://localhost:5173/project2>

## Funksjonalitet

1. Tursøk og filtrering
   - **Søk:** Når bruker søker på en tur eller lokasjon, får bruker opp relevante lokasjoner som forslag for ditt søk.
   - **Filtrering:** Filtrering tilpasser seg søket, slik at det ikke er mulig å velge en turtype eller vanskelighetsgrad som ikke er tilgjengelig for lokasjonen.
   - **Sortering:** Ved visning av turer kan bruker sortere etter synkende og stigende navn, lengde og antall høydemeter.
   - **Filtrering fra forsiden:** På forsiden kan brukere filtrere på type tur.
3. Paginering
   - **Navigasjon:** Navigasjon finnes på turer og omtaler. Ved flere resultater enn det som får plass på skjermen, vil det komme opp et navigasjonssystem under viste resultater. Dersom det kun er to sider, vil det bare bli synlig en enkel pil begge veier. Hvis det er flere enn to sider, får man muligheten til å hoppe til første og siste side med resulater.
3. Informasjonsside
   - **Turdetaljer:** Dersom en bruker velger en tur, så får bruker opp en side med mer informasjon om turen. I tilegg til et kart med destinasjonspunktet.
4. Vurdering og brukeromtale
   - **Vurdering:** Bruker kan vurdere og dele sine tanker om turen. Vurderingen skjer med 0-5 stjerner, og man kan kun ha en omtale per tur. Kommentarer er valgfritt å legge til. Etter publisert vurdering kan brukeren alltid oppdatere sin egen omtale.
   - **Omtaleliste:** Inne på hver enkelt tur kan alle se omtaler som er lagt inn på den valgte turen, samt publiseringstidspunkt. Det vises også gjennomssnittsvurderingen og antall vurderinger turen har oppnådd.
5. Favorittfunksjonalitet
   - **Favorittknapp:** Dersom en bruker er logget inn, vil favorittknappen vises på hver enkel tur på tursøksiden. Knappen syntes ikke dersom bruker ikke er innlogget. Når bruker velger en tur, kan turen alltid merkes som favoritt inne på tursiden. Dersom denne knappen blir trykket uten at bruker er innlogget, får bruker beskjed om å logge inn for å favorisere.
   - **Favorittside:** Gjennom navigasjonsbaren kan bruker alltid navigere seg til favorittsiden. Favorittsiden viser kun turer dersom bruker er logget inn. Turene som bruker har lagret som sine favoritter vises på
   denne siden.
6. Bruker
   - **Innloggingside:** Bruker har mulighet for å logge inn. Både i navigasjonsbaren og bunnmeny er det en lenke til siden for innlogging.
   - **Brukerside:** Når en bruker er innlogget, vil man kunne navigere seg til brukersiden via navigasjonsbaren og bunnmenyen. Her er det mulig for brukeren å se brukernavn og e-postadresse. I tillegg er det en oversikt over brukerens omtaler. Bruker kan også logge ut eller gå tilbake til forrige side.
7. Responsivt design
   - **Skjermstørrelse:** Dersom en bruker har en mindre skjermstørrelse, vil siden tilpasse seg skjermen. Navigasjonsbaren og bunnmenyen blir gjort om til menyer for å lage en bedre brukeropplevelse. Det blir også vist færre turer inne på tursøksiden avhengig av brukerens skjermstørrelse. Inne på tursiden blir visning av faktaboks, kart og omtaler plassert under hverandre.
8. Mørk-modus
   - **Standard mørkmodus** Siden vil ved første besøk være i mørkmodus. Dette kan enkelt endres ved å trykke på knappen i navigasjonsbaren. Dersom bruker åpner siden på nytt i samme nettleser, vil siden huske ditt forrige valg.
   - **Design** Alt av elementer og skrift skal være lettlesbart både i mørk-modus og i lysmodus.

## Teknologi og arkitektur

#### Frontend

- **React:** Bibliotek for å bygge brukergrensesnitt med gjenbrukbare, komponentbaserte UI-moduler.
- **Vite:** Moderne utviklingsverktøy som gir rask oppstart, hot reload og en effektiv byggeverktøykjede.
- **Typescript:** Utvider JavaScript med statisk typing, som gjør koden mer robust og enklere å vedlikeholde.
- **Apollo Client:** Brukes til å håndtere dataflyt mot GraphQL-API-et, inkludert caching og lokal tilstand. Vi valgte dette biblioteket fordi foreleser anbefalte det.
- **Vitest:** Test-rammeverk for frontend som gjør det raskt og enkelt å skrive enhetstester og kjøre dem tett integrert med utviklingsmiljøet.
- **Cypress:** End-to-end testverktøy som simulerer ekte brukerinteraksjoner i nettleseren for å sikre at frontend-opplevelsen fungerer som forventet.
- **CSS:** Stilark-språket vi bruker til å bestemme utseendet på applikasjonen, som layout, farger, typografi og responsiv oppførsel på tvers av skjermstørrelser.
- **Prettier:** Automatisk kodeformaterer som sørger for konsistent stil på koden (innrykk, linjebryting, anførselstegn osv.), uavhengig av hvem som skriver koden.
- **ESLint:** Verktøy som analyserer JavaScript/TypeScript-koden for å finne potensielle feil, uheldige mønstre og brudd på stilregler, og hjelper oss å holde kodebasen ren og forutsigbar.

#### Backend

- **Node.js:** JavaScript-runtime, brukt til å kjøre backend-logikk på serveren.
- **Apollo Server:** GraphQL-server som integreres med Express og håndterer spørringer, mutasjoner og schema-definisjoner.
- **GraphQL:** Spørringsspråk og runtime for API-er som lar klienter hente akkurat de dataene de trenger, og ikke mer.
- **PostgreSQL:** Relasjonsdatabase som lagrer data strukturert i tabeller, med støtte for SQL, transaksjoner og avanserte spørringer. Vi valgte denne databasetypen fordi det er mye brukt, bra til å handle skalerbar data, og andre studenter anbefalte det.
- **Express:** Lettvekts, men fleksibelt web-rammeverk for Node.js som gjør det enkelt å definere ruter, middleware og REST/GraphQL-endepunkter.
- **Prettier:** Automatisk kodeformaterer som brukes også på backend-kode, slik at stil og formatering er konsekvent i hele prosjektet.

## Bærekraft

### Bruk av komponenter og hooks

For å gjøre vår kode mer gjenbrukbar samt lettere å vedlikeholde, har vi laget mange egne komponenter. Disse er delt opp i egne mapper. Dette gjør at hver fil er mindre, og mer fokusert på få oppgaver. Se [prosjektstruktur](#prosjektstruktur) for eksakt mappestruktur.

### Valg knyttet til bærekraft

Vi har hatt fokus på bærekraft gjennom utviklingen av applikasjonen, både når det kommer til bildehåndtering, databruk og designvalg. Bilder spiller en stor rolle for at applikasjonen skal være innbydende og brukbar. Derfor har vi valgt å konvertert dem fra JPG til WebP filer og skalert dem ned ved henting for å redusere filstørrelse og forbedre ytelsen.

Vi har implementer støtte for både mørk- og lys modus. For å spare energi har vi satt mørk-modus som standard. Mørkmodus sparer energi fordi det koster mindre strøm å vise en mørk skjerm, enn det gjør å vise en lys skjerm.

For å begrense unødvendig trafikk mot backend bruker vi debouncing i søkefunksjonen og effektiv datainnhenting for å unngå overflødige kall. Vi har også implementert caching av data for å redusere behovet for gjentatte forespørsler til serveren. Dette gjør at brukere får raskere opplevelser ved navigasjon og gjenbesøk, samtidig som det reduserer energibruken til serveren. Ved å gjenbruke tidligere hentede data i stedet for å hente alt på nytt, bidrar vi både til bedre ytelse og lavere karbonavtrykk.

## Prosjektstruktur

Vi benyttet en struktur som gir oversikt og gjør navigasjon i prosjektet enkelt. Ved hjelp av mapper og undermapper er det enkelt å forstå hvor de ulike filene er plassert.

- Klikk på "Detaljer" for å se mappestrukturen.

<details>

    ├── backend
    │   ├── src
    │   │   ├── api
    │   │   ├── common
    │   │   └── modules
    │   │       ├── favourite
    │   │       ├── review
    │   │       ├── stats
    │   │       ├── tur
    │   │       └── user
    │   ├── tests
    │   │   ├── graphql.removeFavourite.test.ts
    │   │   ├── graphql.turerCount.test.ts
    │   │   ├── helpers
    │   │   ├── integration
    │   │   ├── setupTests.ts
    │   │   └── unit
    ├── frontend
    │   ├── README.md
    │   ├── cypress
    │   │   ├── e2e
    │   │   └── support
    │   ├── index.html
    │   ├── public
    │   │   └── UtPaTu.svg
    │   ├── src
    │   │   ├── App.css
    │   │   ├── App.tsx
    │   │   ├── components
    │   │   │   ├── ... (component folders)
    │   │   ├── context
    │   │   ├── data
    │   │   │   └── mock.tsx        -> KUN for å illustrere
    │   │   ├── graphql
    │   │   │   ├── auth.ts
    │   │   │   ├── favourite.ts
    │   │   │   ├── queries.ts
    │   │   │   ├── reviews.ts
    │   │   │   └── user.ts
    │   │   ├── hooks
    │   │   │   ├── ... (hook folders)
    │   │   ├── index.css
    │   │   ├── lib
    │   │   │   ├── apolloClient.ts
    │   │   │   ├── favourites.ts
    │   │   │   └── scrollToTop.ts
    │   │   ├── main.tsx
    │   │   ├── pages
    │   │   │   ├── AboutPage.tsx
    │   │   │   ├── AuthPage.tsx
    │   │   │   ├── ErrorPage.tsx
    │   │   │   ├── FavouritePage.tsx
    │   │   │   ├── HomePage.tsx
    │   │   │   ├── ListPage.tsx
    │   │   │   ├── TripPage.tsx
    │   │   │   └── UserPage.tsx
    │   │   ├── styles
    │   │   │   ├── AboutPage.css
    │   │   │   ├── ActivitiesSection.css
    │   │   │   ├── AuthPage.css
    │   │   │   ├── Footer.css
    │   │   │   ├── HomePage.css
    │   │   │   ├── MountainRules.css
    │   │   │   ├── NavBar.css
    │   │   │   ├── Pagination.css
    │   │   │   ├── TripCard.css
    │   │   │   ├── TripPage.css
    │   │   │   ├── UserPage.css
    │   │   │   └── global.css
    │   │   └── utils
    │   │       └── turUtils.ts
    │   ├── tests
    │   │   ├── components
    │   │   │   └──  ... (component tests)
    │   │   ├── hooks
    │   │   │   └──  ... (hook tests)
    │   │   ├── setupTests.ts
    │   │   ├── test-utils.tsx
    │   │   └── testServer.ts
    │   └── vite.config.ts
    └── package.json
</details>

## Backend på VM

Her er hvilke data som blir lagt inn pr. element enn så lenge

```
{
    "id": #Nr,
    "navn": "#Navn",
    "lokasjon": "#Sted",
    "turtype": "#Type",
    "info": {
      "lengde": "#Antall km",
      "høydemeter": "#Antall høydemeter",
      "tid": "#Antall timer/dager"
    },
    "vanskelighetsgrad": "#Lett, Medium, Vanskelig",
    "galleri": "#URL lenke"
    "lat": "#Latitude",
    "lon": "#Longitude"
  }
```

### Oppsett av backend på vm

Logg inn på it2810-27.idi.ntnu.no via ssh med ntnu-brukernavnet. Git clone prosjektet.

```
git clone git@git.ntnu.no:IT2810-H25/T27-Project-2.git
```

```
cd T27-Project-2
```

 Kjør

```
cd project2/backend
```

Deretter kjør

```env
npm run build
```

og til sist kjør

```env
pm2 start dist/api/server.js --name backend
```

### Oppsett av database

I databasen har vi disse tabellene. Hver tabell består av disse kolonnene.

- favourites
  - user_id
  - tur_id
  - added_at
- tur
  - id
  - navn
  - lokasjon
  - turtype
  - lengde_km
  - hoydemeter
  - tid
  - vanskelighetsgrad
  - bilder_galleri
  - sist_oppdatert
  - lat
  - lon
- tur_review
  - id
  - tur_id
  - user_id
  - melding
  - rating
  - created_at
  - updated_at
- users
  - id
  - email
  - display_name
  - password_hash
  - created_at

## Arbeidsflyt

Vi har brukt issues, branching og pull requests for å organisere utviklingen. For standard på commit-meldinger, se [commitStyle.md](./docs/commitStyle.md).

## Tester

For å lese om testene vi har gjort i dette prosjektet se [test.md](./docs/test.md).

## Bruk av KI

I dette prosjektet har vi brukt generativ KI, i form av CHATGPT, som et støtteverktøy i utviklingsprosessen. Målet har ikke vært å få ferdig løsninger levert, men å bruke KI som en sparringspartner for å øke produktivitet, få inspirasjon og lære mer effektivt.

### Hvordan vi brukte KI

- **Oppsett og installasjon**: Veiledning i oppstart og få hjelp til prosjektstruktur (Vite, React, TypeScript).  
- **Kodeforslag:** Foreslag til boilerplate og eksempelkomponenter, som vi tilpasset og videreutviklet selv (komponenter).  
- **Feilsøking:** Forklaringer på feilmeldinger og tips til hvordan vi kunne løse dem.
- **Modularisering:** Forklaringer og støtte for hvordan best modularisere store filer til mindre mer håndterbare filer.  
- **Sparringspartner:** Ved større problemer og implementering av funksjonaliteter vi ikke har vært borte i før. Bla. Easter egg på 404 siden.

All bruk av KI er manuelt gjennomgått, tilpasset og kvalitetssikret av oss før det ble tatt inn i prosjektet. Dette sikret at vi forstod hva som ble gjort, og at løsningen var korrekt, tilgjengelig og i tråd med kravene til prosjektet.

### Læring og refleksjon

Bruken av KI har gitt oss en raskere læringskurve ved at vi kunne stille spørsmål underveis og få forklaringer som var lettere å forstå enn dokumentasjon alene. Bedre forståelse ved å sammenligne egne ideer med KI-forslag fikk vi innsikt i alternative løsninger. Vi opplevde KI som en læringspartner mer enn en snarvei. Verdien verktøyet ga oss var i det store og det hele ikke koden vi fikk ut, men diskusjonen og refleksjonen den trigget i gruppa.  
