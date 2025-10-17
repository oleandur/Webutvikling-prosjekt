# Ut på tur! - Prosjekt 2, gruppe 27

Ut på tur! er en applikasjon som skal hjelpe deg med å finne interessante turer. Ved bruk av denne applikasjonen skal du ha mulighet til å se turforslag, filtrere på ulike kriterier, søke på turer, klikke deg inn og se mer detaljer om turene og kunne lagre en liste med turer man ønsker å gå. 

## Innhold:
- [Kjøring av applikasjonen](#kjøring-av-applikasjonen)
- [Utvikling](#Utvikling)
- [Fremtidig utvikling](#fremtidig-utvikling)
- [Prosjektstruktur](#prosjektstruktur)
- [Backend](#backend)
- [Arbeidsflyt](#arbeidsflyt)
- [Bruk av KI](#bruk-av-ki) 


## Kjøring av applikasjonen:

clone repoet lokalt

    cd project2
    cd frontend
    npm install
    npm run dev
    

>åpne så prosjektet i http://localhost:5173/project2

>lenke til VM: http://it2810-27.idi.ntnu.no/project2/

## Utvikling

I denne innlevering har vi implementert database med interaksjoner, lagt til TripPage, og utvidet datasettet.
Vi har fått lagt til funksjonalitet til knappene som endrer hvilke datasett som skal bli vist, for eksempel så kan brukeren nå filtrere turene basert på vanskelighetsgrad, elelr så kan brukeren søke på spesefikk lokasjon f.eks "jotunheimen". Det store søkefeltet fungerer også ved at den viser turer som passer til teksten i søkefeltet. 
Brukeren kan nå trykke på turene for å komme til en side som gir mer informasjon om turen. ved å trykke på "Ut på tur!" i headeren eller "flere turer" knappen vil brukeren havne på starten av hovedsiden, hvis brukern trykker på "<- Tilbake" knappen vil brukeren havne på samme sted brukern hadde vært på hovedsiden

Videre har vi endret bildene, før så hadde vi lastet opp bilder som applikasjonen brukte nå har vi heller valgt å bruke URL'er for å få tak i bildene, alle bildene som blir nå brukt er hentet fra wikimedia. 

## Fremtidig utvikling

Mot de neste innleveringene kommer vi til å legge til og endre litt av funksjonalitetn til applikasjonen. Vi kommer til å legge til "Favoritter" og "Om" siden som enten viser hvilke turer du har favorittisert eller litt ekstra informasjon om applikasjonen. Videre skal vi implementere en form for brukergenerert data som skal bli lagret, f.eks. Anmeldelser for tur eller en rating. Koden og enkelte egenskaper skal også forandres slik at applikasjonen blir mer bærekraftig. Tester kommer til å bli implementert slik at vi vet at både komponenter og applikasjonen i sin heltet virker som den skal. Lokasjon feltet i filter skal vi endre for å forbedre funksjonaliteten.

## Prosjektstruktur:

Vi benyttet en struktur som gir oversikt og gjør navigasjon i prosjektet enkelt. Ved hjelp av mapper og undermapper er det enkelt å forstå hvor de ulike filene er plassert.

```
backend/
    src/
        db.ts
        index.ts
        schema.ts
frontend/
    public/
        bilder/
                lokasjon/
                    geilo.png
                    jotunheimen.png
                sett1/
                    besseggen.png
                    besseggenLokasjon.png
                sett2/
                    galdhøpiggen.png
                    galdhøpiggenLokasjon.png
                sett3/
                    hakkeset.png
                    hakksetLokasjon.png
                Sett4/
                    storebjørnLokasjon.png
    src/
        components/
            NavBar.tsx
            TripCard.tsx
        data/
            datamock.json
            mock.tsx
        graphql/
            queries.ts
        lib/
            apolleClients.ts
        pages/
            ErrorPage.tsx
            HomePage.tsx
            TripPage.tsx
        styles/
            global.css
            Navbar.css
            TripCard.css
            TripPage.tsx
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
      "tid": "#Antall timer"
    },
    "vanskelighetsgrad": "#Lett, medium, vanskelig eller ekstra vanskelig",
    "bilder": {
      "sti": "#Hvor bildet er lagret",
      "galleri": "#URL lenke"
    }
  }
```

## Database:

Logg inn: psql -U appuser -d turdb -h 127.0.0.1 -W
Legge til nye turer:
```
INSERT INTO tur (
  id, navn, lokasjon, turtype, lengde_km, hoydemeter, tid,
  vanskelighetsgrad, bilder_sti, bilder_galleri
)
VALUES (
    id,
    navn,
    lokasjon,
    turtype,
    lengde_km,
    hoydemeter,
    tid,
    vanskelighetsgrad,
    bilder_sti,
    bilder_galleri
)
```

## Arbeidsflyt:

Vi har brukt issues, branching og pull requests for å organisere utviklingen. For standard på commit-meldinger, se [commitStyle.md](./commitStyle.md).


## Bruk av KI

I dette prosjektet har vi brukt generativ KI, i form av CHATGPT, som et støtteverktøy i utviklingsprosessen. Målet har ikke vært å få ferdig løsninger levert, men å bruke KI som en sparringspartner for å øke produktivitet, få inspirasjon og lære mer effektivt. 

### Hvordan vi brukte KI:

- **Oppsett og installasjon**: Veiledning i oppstart og få hjelp til prosjektstruktur (Vite, React, TypeScript).  
- **Kodeforslag:** Foreslag til boilerplate og eksempelkomponenter, som vi tilpasset og videreutviklet selv (komponenter).  
- **Feilsøking:** Forklaringer på feilmeldinger og tips til hvordan vi kunne løse dem.
- **Datasett:** brukte KI for å generere ~100 datasett til databasen. 

All bruk av KI er manuelt gjennomgått, tilpasset og kvalitetssikret av oss før det ble tatt inn i prosjektet. Dette sikret at vi forstod hva som ble gjort, og at løsningen var korrekt, tilgjengelig og i tråd med kravene til prosjektet. 

### Læring og refleksjon

Bruken av KI har gitt oss en raskere læringskurve ved at vi kunne stille spørsmål underveis og få forklaringer som var lettere å forstå enn dokumentasjon alene. Bedre forståelse ved å sammenligne egne ideer med KI-forslag fikk vi innsikt i alternative løsninger. Vi opplevde KI som en læringspartner mer enn en snarvei. Verdien verktøyet ga oss var i det store og det hele ikke koden vi fikk ut, men diskusjonen og refleksjonen den trigget i gruppa. 
