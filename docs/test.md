# Testing

Dette dokumentet beskriver hvordan vi tester prosjektet, hvilke verktøy vi bruker, hvordan testene kjøres, og hvilke deler av applikasjonen som er dekket.

## Innhold

- [Hvorfor vi tester](#hvorfor-vi-tester)
- [Teststrategi](#teststrategi)
- [E2E-testing (Cypress)](#e2e-testing-cypress)
  - [E2E-scenarier](#e2e-scenarier)
  - [Kjøre E2E-tester](#kjøre-e2e-tester)
- [Enhets- og komponenttester (Vitest)](#enhets--og-komponenttester-vitest)
  - [Hva vi tester med Vitest](#hva-vi-tester-med-vitest)
  - [Mocking av GraphQL](#mocking-av-graphql)
  - [Kjøre Vitest-tester](#kjøre-vitest-tester)
- [Begrunnelse for testopplegg](#begrunnelse-for-valg-av-testopplegg)
- [Manuell test](#manuell-test)

---

## Hvorfor vi tester

Målet med testingen vår er å:

- Oppdage feil i koden
- Unngå at gamle feil kommer tilbake når vi endrer kode  
- Sikre at viktige brukerflyter fungerer slik vi forventer

Kort sagt: testene skal gjøre det tryggere og enklere å jobbe med applikasjonen.

---

## Teststrategi

Vi bruker en kombinasjon av:

1. **Komponent- og enhetstester (Vitest)**  
   Tester enkeltkomponenter og mindre biter av logikk i isolasjon.

2. **End-to-end-tester (Cypress)**  
   Tester brukerflyter gjennom hele stacken – fra UI i nettleseren til backend/GraphQL.

Denne "lagdelte" tilnærmingen gjør at vi kan:

- Bruke raske, små tester (Vitest) til å dekke logikk og enkle komponenter  
- Bruke tyngre tester (Cypress) til å sjekke at hele appen fungerer fra brukerens perspektiv  

---

## E2E-testing (Cypress)

Til E2E-testing bruker vi **Cypress** for å simulere ekte brukere i nettleser. Testene kjører mot frontenden og GraphQL-backend slik brukeren faktisk opplever applikasjonen.

Cypress er konfigurert til å bruke prosjektets base-URL (VM), slik at vi kan kjøre testene uten å starte lokal backend.

### E2E-scenarier

Vi har definert flere E2E-tester (eksempler):

- **`auth.cy.ts`**  
  - Tester innlogging  
  - Tester at brukerdata og sider som krever auth fungerer  

- **`filters_and_pagination.cy.ts`**
  - Tester filtrering av turer (for eksempel vanskelighetsgrad, turtype)  
  - Verifiserer at UI og resultatliste oppdateres som forventet
  - Sjekker at man kan gå til neste side

- **Flere scenarier**  
  I tillegg har vi E2E-tester som dekker:
  - Navigasjon mellom forsiden, listesiden og turdetaljside
  - Favoritter og brukersider

Målet med E2E-testene er ikke å teste hver eneste komponent, men å se på de store strøkene ved brukerflyten

### Kjøre E2E-tester

For å kjøre E2E-tester med Cypress:

1. Sørg for at frontend (og backend, hvis nødvendig) kjører, eller at appen er tilgjengelig på riktig URL
2. Gå til **frontend-mappen** i prosjektet.  
3. Kjør:

```bash
npm install
npm run cy:open
```

 Dette åpner cypress-GUI. Velg:

- E2e Testing
- Velg din foretrukkne nettleser.
- velg hvilke testfiler du vil kjøre

## Enhets- og komponenttester (vitest)

 I tillegg til E2E-testene har vi komponent- og enhetstester, som ligger i tests-mappen.

 Disse testene brukes for til å

- verifisere enkeltkomponent oppførsel
- teste at hooks håndterer data riktig

## Mocking av GraphQL

For komponenter som er avhengig av data fra backend og innloggingsstatus, bruker vi:

- **MockedProvider** for å mocke GraphQL kall
  - Testene kan da kjøre komponentene uten faktisk backend.

Mocking gjør at testene kan kjøres isolert, samtidig som de oppfører seg realistisk.

## kjøre Vitest-tester

- For å kjøre testene frontend
  1. Gå til frontend-mappen

  ```Bash
  cd project2/frontend
  ```

  2. kjør:

  ```Bash
  npm test
  ```

- For å kjøre testene backend
  1. Gå til backend-mappen

  ```Bash
  cd project2/backend
  ```

  2. kjør:

  ```Bash
  npm test
  ```

da vil dette:

- kjøre vitest
- vise hvilke tester som passerer eller feiler

## Begrunnelse for testopplegg

Vi valgte å kombinere E2E tester og komponenttester fordi

- **E2E-Tester** gir et helhetlig bilde av applikasjonen
  - Tester interaksjonen mellom frontend og backend.
  - Tester ekte brukerflyt mellom de forskjellige sidene.
- **KomponentTester** gir rask tilbakemelding, og er flinke til å teste
  - Mindre funksjoner
  - Logikk i isolasjon

## Manuell test

Vi har under hele utviklingsprosessen testet funksjonalitet manuelt. I tillegg har vi gjennomført en brukertest med en person med begrenset IT-erfaring.

**Spørsmål 1:** Prøv å opprette en bruker på applikasjonen.
**Forventet oppførsel:** Vi forventet at bruker trykket på "logg inn" knappen for så å trykke på "opprett bruker". Deretter opprette en bruker.
**Output:** Brukeren trykket seg med en gang inn på "logg inn". Men istedenfor å trykke på opprett bruker, skrev testobjektet inn en epost og et passord. Etter dette oppdaget personen "opprett bruker" knappen. Personen trykket så på "opprett bruker" knappen og opprettet en bruker som tiltenkt.

Som resultat av denne brukertesten har vi gjort "opprett bruker" knappen tydeligere.

**Spørsmål 2:** Prøv å lagre "Store ringstind" turen som favoritt.
**Forventet oppførsel:** Vi forventet at brukeren skulle søke på "Store ringstind", velge "Store ringstind", for så å scrolle ned og trykke på favoritt-knappen.
**Output:** Brukeren trykket på "turer", bruker søkte deretter etter "Jotunheimen". Etter dette filtrerte brukeren på skitur og bladde nedover til personen fant "Store ringstind". Deretter trykket personen seg inn på turen og lagret den som favoritt.

**Spørsmål 3:** Prøv å lag en omtale på turen "Besseggen".
**Forventet oppførsel:** Vi forventet at personen skulle søke etter "Besseggen", gå inn på turen, og lage en omtale i omtalefeltet.
**Output:** Personen søkte på "Besseggen", gikk inn på turen, skrev en omtale. Men personen markerte ikke noen stjerner.

Som resultat av denne testen gir vi nå en respons når bruker gir en omtale, enten suksess eller feilmelding.

**Spørsmål 4:** Finn en oversikt over alle dine omtaler.
**Forventet oppførsel:** Vi forventet at personen skulle trykke på bruker, for så å trykke på "mine omtaler".
**Output:** Brukeren gjorde som forventet.
