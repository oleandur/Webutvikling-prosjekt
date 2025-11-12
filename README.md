# Ut på tur! - Prosjekt 2, gruppe 27

Ut på tur! er en applikasjon som skal hjelpe deg med å finne interessante turer. Ved bruk av denne applikasjonen skal du ha mulighet til å se turforslag, filtrere på ulike kriterier, søke på turer, klikke deg inn og se mer detaljer om turene og kunne lagre en liste med turer man ønsker å gå. 

## Innhold:
- [Kjøring av applikasjonen](#kjøring-av-applikasjonen)
- [Utvikling](#Utvikling)
- [Fremtidig utvikling](#fremtidig-utvikling)
- [Prosjektstruktur](#prosjektstruktur)
- [Backend](#backend)
- [oppsett av database](#oppsett-av-database)
- [Arbeidsflyt](#arbeidsflyt)
- [Bruk av KI](#bruk-av-ki) 


## Kjøring av applikasjonen:

Hvis du ønsker å kjøre applikasjonen lokalt og ikke i VM kan du følge disse stegene. 

clone repoet lokalt

I forntend hvis det ikke er en allerede må du lage en .env fil innholdet skal være dette (frontend/.env):
```env
VITE_GRAPHQL_URL=http://localhost:3001/graphql
```
Lag en .env direkte i backend som har dette innholdet (backend/.env):
```env
PORT=3001
DATABASE_URL=postgresql://appuser:passord@it2810-27.idi.ntnu.no:5432/turdb
CORS-ORIGIN=http://localhost:5173
NODE_ENV=development`
```
videre følger du disse stegene i en terminal

    cd project2
    cd frontend
    npm install
    npm run dev

i en ny terminal kjører du disse stegene

    cd backend
    npm install
    npm run dev

Merk: Backend må ha tilgang til databasen på VM, og derfor må du være koblet til NTNUs nettverk eller bruke VPN.

>åpne så prosjektet i http://localhost:5173/project2

>lenke til VM: http://it2810-27.idi.ntnu.no/project2/

## Utvikling
I denne innleveringen har vi laget en ny forside, og satt den gamle forsiden opp som en egen tur-side. Vi har implementert brukere og innlogging, som gjør at innloggede brukere kan favorisere turer og skrive anmeldelser. I tillegg har vi modulalisert deler av koden for å forbedre gjenbrukbarhet og vedlikeholdbarhet.

Videre har gruppen laget en footer som brukeren kan navigere gjennom nettsiden med. Vi har også implementert paginering slik at brukeren kan se alle tilgjengelige turer, og ikke bare de 20 første. Vi har laget en "Om"-side, samt en favorittside for innloggede brukere, hvor de kan se sine favoritter. Om-siden viser viktig informasjon om prosjektet.

Av mindre endringer har vi gjort justeringer på filtrering og søk ved å fjerne noen filtreringsmuligheter. Vi har også forbedret CSS-designet for å gi siden et enda bedre visuelt uttrykk.

## Fremtidig utvikling

Til neste innlevering ønsker gruppen å jobbe videre med dynamisk filtrering, som kan redusere sjansen for “døde søk”.
Jobbe videre med tilgjengelighet og bærekraftighet på nettsiden.
Tester kommer til å bli implementert slik at vi vet at både komponenter og applikasjonen i sin heltet virker som den skal.

## Prosjektstruktur:

Vi benyttet en struktur som gir oversikt og gjør navigasjon i prosjektet enkelt. Ved hjelp av mapper og undermapper er det enkelt å forstå hvor de ulike filene er plassert.

```
backend/
    src/
        db.ts
        index.ts
        resolvers.ts
        schema.ts
frontend/
    src/
        components/
            ActivitiesSection.tsx
            FavouriteButton.tsx
            Filters.tsx
            Footer.tsx
            NavBar.tsx
            Pagination.tsx
            ReviewsSection.tsx
            TripCard.tsx
        data/
            datamock.json  -> Kun for å illustrere
            mock.tsx       -> Kun for å illustrere
        graphql/
            auth.ts
            favourite.ts
            queries.ts
            reviews.ts
            user.ts
        hooks/
            useFilterState.ts
            useTurer.ts
        lib/
            apolloClients.ts
            favourites.ts
        pages/
            AboutPage.tsx
            AuthPage.tsx
            ErrorPage.tsx
            FavouritePage.tsx
            HomePage.tsx
            ListPage.tsx
            TripPage.tsx
            UserPage.tsx
        styles/
            AboutPage.css
            ActivitiesSection.css
            AuthPage.css
            Footer.css
            global.css
            HomePage.css
            Navbar.css
            Pagination.css
            TripCard.css
            TripPage.css
            UserPage.css
        utils/
            turUtils.ts
```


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
    "bilder": {
      "sti": "#Hvor bildet er lagret",
      "galleri": "#URL lenke"
    }
  }
```

## oppsett av database

I databasen har vi disse tabeller
- Favoritter
- Tur
- TurReview
- bruker

## Arbeidsflyt:

Vi har brukt issues, branching og pull requests for å organisere utviklingen. For standard på commit-meldinger, se [commitStyle.md](./commitStyle.md).


## Bruk av KI

I dette prosjektet har vi brukt generativ KI, i form av CHATGPT, som et støtteverktøy i utviklingsprosessen. Målet har ikke vært å få ferdig løsninger levert, men å bruke KI som en sparringspartner for å øke produktivitet, få inspirasjon og lære mer effektivt. 

### Hvordan vi brukte KI:

- **Oppsett og installasjon**: Veiledning i oppstart og få hjelp til prosjektstruktur (Vite, React, TypeScript).  
- **Kodeforslag:** Foreslag til boilerplate og eksempelkomponenter, som vi tilpasset og videreutviklet selv (komponenter).  
- **Feilsøking:** Forklaringer på feilmeldinger og tips til hvordan vi kunne løse dem.
- **modularisering:** Forklaringer og støtte for hvordan best modularisere store filer til mindre mer håndterbare filer.  

All bruk av KI er manuelt gjennomgått, tilpasset og kvalitetssikret av oss før det ble tatt inn i prosjektet. Dette sikret at vi forstod hva som ble gjort, og at løsningen var korrekt, tilgjengelig og i tråd med kravene til prosjektet. 

### Læring og refleksjon

Bruken av KI har gitt oss en raskere læringskurve ved at vi kunne stille spørsmål underveis og få forklaringer som var lettere å forstå enn dokumentasjon alene. Bedre forståelse ved å sammenligne egne ideer med KI-forslag fikk vi innsikt i alternative løsninger. Vi opplevde KI som en læringspartner mer enn en snarvei. Verdien verktøyet ga oss var i det store og det hele ikke koden vi fikk ut, men diskusjonen og refleksjonen den trigget i gruppa.  