# Ut på tur! - Prosjekt 2, gruppe 27

Ut på tur! er en applikasjon som skal hjelpe deg med å finne interessante turer. Ved bruk av denne applikasjonen skal du ha mulighet til å se turforslag, filtrere på ulike kriterier, søke på turer, klikke deg inn og se mer detaljer om turene og kunne lagre en liste med turer som favoritter. 

PS. Easter egg dersom man prøver å åpne sider som ikke eksisterer (f.eks: [project2/finnesikke](http://it2810-27.idi.ntnu.no/project2/finnesikke))

## Innhold:
- [Kjøring av applikasjonen](#kjøring-av-applikasjonen)
- [Utvikling](#Utvikling)
- [Bærekraft](#bærekraft)
- [Prosjektstruktur](#prosjektstruktur)
- [Backend](#backend)
- [oppsett av database](#oppsett-av-database)
- [Arbeidsflyt](#arbeidsflyt)
- [Tester](#tester)
- [Bruk av KI](#bruk-av-ki) 


## Kjøring av applikasjonen:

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

>åpne så prosjektet i http://localhost:5173/project2

>lenke til VM: http://it2810-27.idi.ntnu.no/project2/

## Utvikling
I utarbeidingen av denne applikasjonen har vi hatt mye fokus på brukeropplevelsen. Vi har ønsket å lage en så intuitiv applikasjon som mulig, uten å gå med på kompromier for smarte og bærekraftige løsninger. 

Gjennom hele perioden har vi hatt mye fokus på modualisering av koden. Dette har vi gjort for å forbedre gjenbrukbarhet og vedlikeholdbarhet. Vi har også jobbet mye med diverse tester. Både på backend og frontend. 

Videre har gruppen implementert darkmode og satt dette til default for nye brukere. Dette for å forbedre bærekraftaspektet. Vi har også implementert paginering slik at brukeren kan se alle tilgjengelige turer, og ikke bare de 21 første. Nettsiden er også vesentlig mer responsiv enn tidligere. Nå blir header og footer om til menyer dersom skjermen blir liten nok. 

Av mindre endringer har vi gjort justeringer på filtrering og søk ved å fjerne noen filtreringsmuligheter. Vi har også forbedret CSS-designet for å gi siden et enda bedre visuelt uttrykk. Vi har også fikset opp i diverse "bugs". Alt fra at noen tur-elementer var større enn andre, til at lenkene i footeren sendte deg til feil side. 


## Bærekraft:

Valg knyttet til bærekraft
Vi har hatt fokus på bærekraft gjennom utviklingen av applikasjonen, både når det kommer til bildehåndtering, databruk og designvalg. Bilder spiller en stor rolle for at applikasjonen skal være inbydende og brukbar. Derfor har vi valgt å konvertert dem fra JPG til WebP filer og skalert dem ned ved henting for å redusere filstørrelse og forbedre ytelsen.

For å begrense unødvendig trafikk mot backend bruker vi debouncing i søkefunksjonen og effektiv datainnhenting for å unngå overflødige kall. Vi har også implementert caching av data for å redusere behovet for gjentatte forespørsler til serveren. Dette gjør at brukere får raskere opplevelser ved navigasjon og gjenbesøk, samtidig som det reduserer energibruken til serveren. Ved å gjenbruke tidligere hentede data i stedet for å hente alt på nytt, bidrar vi både til bedre ytelse og lavere karbonavtrykk.

Vi har implementer støtte for både dark- og light mode.

## Prosjektstruktur:

Vi benyttet en struktur som gir oversikt og gjør navigasjon i prosjektet enkelt. Ved hjelp av mapper og undermapper er det enkelt å forstå hvor de ulike filene er plassert.

- Klikk på "Detaljer" for å se mappestrukturen.

<details>

    ├── backend
    │   ├── src
    │   │   ├── __tests__
    │   │   ├── api
    │   │   ├── common
    │   │   └── modules
    ├── frontend
    │   ├── README.md
    │   ├── index.html
    │   ├── public
    │   │   ├── UtPaTu.svg
    │   ├── src
    │   │   ├── App.css
    │   │   ├── App.tsx
    │   │   ├── __tests__
    │   │   │   ├── components
    │   │   │   ├── hooks
    │   │   ├── assets
    │   │   │   └── react.svg
    │   │   ├── components
    │   │   │   ├── ... (component folders)
    │   │   ├── data
    │   │   │   └── mock.tsx        -> KUN for å illustrere
    │   │   ├── graphql
    │   │   │   ├── auth.ts
    │   │   │   ├── favourite.ts
    │   │   │   ├── queries.ts
    │   │   │   ├── reviews.ts
    │   │   │   └── user.ts
    │   │   ├── hooks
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
    │   │   ├── setupTests.ts
    │   │   ├── styles
    │   │   │   ├── AboutPage.css
    │   │   │   ├── ActivitiesSection.css
    │   │   │   ├── AuthPage.css
    │   │   │   ├── Footer.css
    │   │   │   ├── HomePage.css
    │   │   │   ├── NavBar.css
    │   │   │   ├── Pagination.css
    │   │   │   ├── TripCard.css
    │   │   │   ├── TripPage.css
    │   │   │   ├── UserPage.css
    │   │   │   └── global.css
    │   │   ├── testServer.ts
    │   │   └── utils
    │   │       └── turUtils.ts
    │   └── vite.config.ts
    ├── package-lock.json
    └── package.json
</details>

## Backend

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

## Oppsett av database

I databasen har vi disse tabeller
- favourites
- tur
- tur_review
- users

## Arbeidsflyt:

Vi har brukt issues, branching og pull requests for å organisere utviklingen. For standard på commit-meldinger, se [commitStyle.md](./docs/commitStyle.md).

## Tester
For å lese om testene vi har gjort i dette prosjektet se [test.md](./docs/test.md).

## Bruk av KI

I dette prosjektet har vi brukt generativ KI, i form av CHATGPT, som et støtteverktøy i utviklingsprosessen. Målet har ikke vært å få ferdig løsninger levert, men å bruke KI som en sparringspartner for å øke produktivitet, få inspirasjon og lære mer effektivt. 

### Hvordan vi brukte KI:

- **Oppsett og installasjon**: Veiledning i oppstart og få hjelp til prosjektstruktur (Vite, React, TypeScript).  
- **Kodeforslag:** Foreslag til boilerplate og eksempelkomponenter, som vi tilpasset og videreutviklet selv (komponenter).  
- **Feilsøking:** Forklaringer på feilmeldinger og tips til hvordan vi kunne løse dem.
- **Modularisering:** Forklaringer og støtte for hvordan best modularisere store filer til mindre mer håndterbare filer.  
- **Sparringspartner:** Ved større problemer og implementering av funksjonaliteter vi ikke har vært borte i før. Bla. Easter egg på 404 siden.

All bruk av KI er manuelt gjennomgått, tilpasset og kvalitetssikret av oss før det ble tatt inn i prosjektet. Dette sikret at vi forstod hva som ble gjort, og at løsningen var korrekt, tilgjengelig og i tråd med kravene til prosjektet. 

### Læring og refleksjon

Bruken av KI har gitt oss en raskere læringskurve ved at vi kunne stille spørsmål underveis og få forklaringer som var lettere å forstå enn dokumentasjon alene. Bedre forståelse ved å sammenligne egne ideer med KI-forslag fikk vi innsikt i alternative løsninger. Vi opplevde KI som en læringspartner mer enn en snarvei. Verdien verktøyet ga oss var i det store og det hele ikke koden vi fikk ut, men diskusjonen og refleksjonen den trigget i gruppa.  