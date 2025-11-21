# Review Summary P2: IT2810-H25-T27

*Generated on 2025-11-12*

**Takk for at du leser tilbakemeldingene fra medstudentvurderingene!**
Vi vil gjerne høre din mening om de oppsummerte tilbakemeldingene. Bruk dette [spørreskjemaet](https://nettskjema.no/a/565641). Etter å ha svart på skjemaet har du mulighet til å være med i trekking av 3 gavekort á 200 kroner.

---

## Tilgjengelighet

**Tastaturnavigasjon og fokusstyring**
Det er tydelige utfordringer med tastaturnavigasjon og fokusstyring. Flere kommenterer at det er vanskelig å navigere rundt på sidene med tastaturet, og Felix beskriver en endless loop mellom turkort og favoritter når man tabber. Wade og Max46 peker også på manglende sømløshet ved bruk av tastatur, noe som påvirker tilgjengeligheten direkte. For å forbedre dette bør man sikre konsekvent fokusflyt, fjerne loops, støtte piltastnavigasjon mellom turer, og gjennomføre grundige tester av tastaturnavigasjon i hele applikasjonen. Anbefalingen er å validere at alle interaktive elementer er fokusable og enkelt tilgjengelige i en logisk rekkefølge.

Reviewer(s): [Gray](#tilgjengelighet-gray), [Wade](#tilgjengelighet-wade), [Felix](#tilgjengelighet-felix), [Max46](#tilgjengelighet-max46), [Casey17](#tilgjengelighet-casey17)


----------------------------------------

**ARIA-tilbakemelding og interaktive elementer**
Det bør gjøres forbedringer i ARIA-støtte og hvordan interaktive elementer kommuniserer med brukere av skjermlesere. Gray nevner behov for aria-labels på interaktive elementer, Casey17 peker på manglende tydelig aria-tilbakemelding for aktivitetsknapper og paginering samt bedre skjermleserrespons for slider og stjernevisning, og foreslår en "skip to content"-lenke. Val bemerker at det finnes ARIA-attributter der det burde være, noe som understreker behovet for mer konsekvent ARIA-støtte. Footer-lenker bør også bruke React Router Link for å unngå sideoppfriskning og bevare fokus. Inkludering av disse endringene vil gjøre opplevelsen mer intuitiv for skjermlesere og dynamiske oppdateringer via aria-live. Forslagene bør tas til følge i neste sprint.

Reviewer(s): [Gray](#tilgjengelighet-gray), [Casey17](#tilgjengelighet-casey17), [Val](#tilgjengelighet-val)

---

## Funksjonalitet

**Sletting av kommentarer mangler**
Kommentar-UI gir ikke mulighet til å slette egne kommentarer; det ble nevnt som manglende funksjonalitet spesielt i kommentarfeltet på tur-sider. Dette gjør det vanskelig å fjerne innlegg man senere vil trekke tilbake eller rette opp i feil, og påvirker brukerkontroll og innholdskvalitet. Forbedringen vil kreve en tydelig slett-/slett-ikon eller alternativ (som å slette via innleggsmeny eller brukerprofil), og tydelig bekreftelse for å unngå utilsiktede slettinger. Det er en viktig funksjonalitet å få på plass for å gjøre interaksjonen komplett. 

Reviewer(s): [Max46](#funksjonalitet-max46)

----------------------------------------

**Turforslags-bobler viser ingen turer ved klikk**
Casey17 peker på en utilgjengelighets- eller datamelding når man prøver å åpne turforslag-boblene på startsiden; de viser ingen turer når man trykker på dem. Dette hindrer brukeren i å utforske direkte fra anvisningene og gir et inntrykk av feil i innholdssurfingen selv om resten av siden virker intuitiv. En løsning bør sikre at boblene faktisk lader relevante turer eller gir en klar feilmelding og fallback for tomme tilstander. Dette bør prioriteres for å sikre at landingens førsteinntrykk forblir konsekvent og nyttig. 

Reviewer(s): [Casey17](#funksjonalitet-casey17)

----------------------------------------

**Filtrering mangler sanntidsdynamikk og tydelig aktivering**
Val, Wade, Max30 og Max46 peker på behovet for bedre filtrering og brukergrensesnitt rundt filtrering. De ønsker sanntidsoppdateringer når alternativene endres og at filtreringsknappen gir en tydelig, profesjonell effekt, i stedet for å være forvirrende. Det nevnes også at filtrering noen ganger kan resultere i null treff, og at det bør håndteres tydeligvis. Forbedringer inkluderer dynamiske oppdateringer, forbedret synlighet og begripelighet av filtreringsknappen, samt tydelig tilbakestilling hvis ingen resultater finnes. Denne grensesnitt- og funksjonalitetsforbedringen vil gjøre søk og utforsking betydelig bedre og mer skalerbar. 

Reviewer(s): [Val](#funksjonalitet-val), [Wade](#funksjonalitet-wade), [Max30](#funksjonalitet-max30), [Max46](#funksjonalitet-max46)

----------------------------------------

**Søkefunksjon: Enter-aktivering og navigasjons-tilbakestilling**
Max46 foreslår å gjøre søket funksjonelt også ved å trykke Enter, ikke bare ved å klikke på søkeknappen, og Wade påpeker at søk-tilstanden kan være forvirrende hvis søkestrømmen ikke resettes ved navigasjon. Dette påvirker brukeropplevelsen ved at man må tydeliggjøre hvordan man utløser søk og hva som skjer når man navigerer bort og tilbake. En løsning er å støtte Enter-aktivering og å implementere ryddig tilbakestilling av søkekonteksten ved navigasjon, slik at brukeren alltid starter med en nøytral søkestrøm. 

Reviewer(s): [Max46](#funksjonalitet-max46), [Wade](#funksjonalitet-wade)

----------------------------------------

**Om-siden er unødvendig og burde flyttes**
Felix kommenterer at Om-siden ikke tilfører verdi for brukeren og foreslår at denne typen informasjon heller bør ligge i README-dokumentasjonen for utviklere. Dette vil gjøre produkten mer fokusert for sluttbrukere og lettere å vedlikeholde, og gir utviklere en bedre kilde til teknisk kontekst. En mulig løsning er å fjerne Om-siden fra grensesnittet og flytte innholdet til prosjektets dokumentasjon. 

Reviewer(s): [Felix](#funksjonalitet-felix)

----------------------------------------

**TripPage-knapper skaper forvirring**
Max30 påpeker at på TripPage fungerer både «Flere turer» og «Tilbake» tilnærmelsesvis som om de sender brukeren til samme side, noe som kan skape forvirring og unødvendig navigasjon. Det anbefales å fjerne eller tydeliggjøre en av knappene for å unngå tvetydighet i flyten og gjøre det klart hva hver knapp faktisk gjør. Dette vil forbedre brukeropplevelsen og navigasjonen på detaljsiden for turer. 

Reviewer(s): [Max30](#funksjonalitet-max30)

---

## Design og utforming

**Responsiveness og mobiltilpasning på nettstedet**  
Det fremkommer at responsiviteten og mobiltilpasningen ikke er gjennomgående på hele nettstedet. Flere bidragsytere påpeker at siden ikke tilpasser seg godt til mindre skjermer, og at enkelte elementer skalerer eller posisjonerer seg feil på mobil. Dette fører til en uens brukeropplevelse mellom enheter og i verste fall behov for horisontal scrolling og ui-elementer som ikke passer inn. For å forbedre tilgjengelighet og brukervennlighet anbefales det å fokusere på enhetlig responsiv design, sikre at viktig innhold tilpasser seg skjermbredde, og få forsiden og navigasjonselementene til å fungere like bra som resten av siden. Flere trekk peker i retning av en helhetlig grid-tilnærming og bedre håndtering av mobilvisninger for å unngå sideveis rulling og delvis skjulte elementer. Reviewer(s): [Gray](#design-og-utforming-gray), [Casey17](#design-og-utforming-casey17), [Felix](#design-og-utforming-felix), [Val](#design-og-utforming-val), [Max30](#design-og-utforming-max30)

------------------------------------------------------------

**Forsidebilde: tekst og layout på forsiden blir rotete**  
Casey17 peker på at teksten "Finn din tur" og "Finn turer i hele Norge" forsvinner i forsidebildet, noe som gjør forsiden rotete og lite intuitiv. Dette påvirker førsteinntrykket ved å redusere tydelighet av hva siden tilbyr. Han foreslår en oransje banner som glir inn fra venstre med hvit tekst som potensielt kunne fungert bedre. For å forbedre lesbarheten bør man beholde tydelig tekst over bildet og vurdere banner- eller layoutalternativer som gjør hovedbudskapet mer tydelig. Reviewer(s): [Casey17](#design-og-utforming-casey17)

------------------------------------------------------------

**For intens skygge på favoritt-knappen**  
Casey17 bemerker at skyggeeffekten på favorittknappen er litt for intens og dermed kan virke dominerende eller kunstig. Dette er en ren visuell justering som kan påvirke den subtile følelsen av knappen. Forslag er å dempe skyggen eller justere gjennomsiktigheten slik at den passer bedre inn i resten av designet. Reviewer(s): [Casey17](#design-og-utforming-casey17)

------------------------------------------------------------

**Utydelig rating-visning (slider vs. stjerner)**  
Casey17 peker på en sammenheng mellom en skyvebar ratingkontroll og at resultatet vises som stjerner, noe som kan være forvirrende for brukeren. Dette skaper inkonsekvens mellom interaksjonen og hva som vises som tilbakemelding. For å gjøre det tydelig bør ratinguttrykket enten være konsekvent (enten hele veien med slider eller hele veien med stjerner) eller gi en forklaring på hvordan poeng tildeles. Reviewer(s): [Casey17](#design-og-utforming-casey17)

------------------------------------------------------------

**Bildeformat og lastingskvalitet**  
Gray peker på at noen bilder ikke lastes i riktig format og størrelse, noe som påvirker bildekvaliteten og sidestrukturen på ulike enheter. Dette kan gjøre siden mindre polert og skape layout-problemer ved varierende oppløsning. Løsningen er å sikre riktig bildeformat og størrelse, bruke responsive bilder og optimalisere bildene for raskere og jevnere lasting. Reviewer(s): [Gray](#design-og-utforming-gray)

------------------------------------------------------------

**Inkonsekvent kortstørrelse og tekstoverflow i turoversikten**  
Wade påpeker at grid-kortene har inkonsekvente størrelser; noen kort er større enn andre, og ved nedlasting eller scrolling blir kortene større på en måte som ser rart ut. Dette gir en urolig flyt i visningen og påvirker den visuelle profesjonaliteten. Løsningen er å gjøre kortene mer konsekvente i størrelse og kontrollere tekst wrapping for å unngå overflow, slik at grid-en forblir jevn og lett lesbar. Reviewer(s): [Wade](#design-og-utforming-wade)

------------------------------------------------------------

**Mangel på hover- eller trykk-effekt på knapper**  
Max30 peker på at knappene mangler tydelig hover- eller trykk-tilbakemelding, noe som gjør interaksjonen mindre intuitiv og mindre responsiv. Tilleggsvis tilbakemelding ved interaksjon vil forbedre brukervennligheten og gjøre grensesnittet mer lerelig. Forslag er å legge til tydelige hover- og active-stater for knappene. Reviewer(s): [Max30](#design-og-utforming-max30)

------------------------------------------------------------

**Overskriftsjustering: venstrejusterte titler bør midtstilles**  
Val mener at overskriftene som alltid er til venstre ville sett bedre ut hvis de ble midtstilt, noe som vil bidra til en mer balansert layout. Dette påvirker hovedsakelig designestetikken og lesbarheten på tvers av sider. Anbefalingen er å vurdere sentrering av overskrifter eller andre justeringsalternativer som gir en mer harmonisk visuell flate. Reviewer(s): [Val](#design-og-utforming-val)

------------------------------------------------------------

**Filterknapper trenger ikon for å indikere rulledialog**  
Val peker på at filterknappene kunne hatt ikoner for å vise at de er rulledropdown-menyer, og ikke bare knapper. Dette vil gjøre filtreringsfunksjonen mer intuitiv og lettere å oppfatte ved første øyekast. Forslag er å legge til relevante ikoner ved siden av tekst eller som bakgrunnsindikatorer for dropdown-innhold. Reviewer(s): [Val](#design-og-utforming-val)

------------------------------------------------------------

---

## Bærekraft

**Uklart bærekraftfokus i dokumentasjon og plan for videre arbeid**  
Det overordnede bærekraftsaspektet blir drøftet i prosjektet, men dette kommer ikke tydelig frem i dokumentasjonen. Flere påpeker at README og andre dokumenter mangler en tydelig forklaring av hvilke bærekraftige valg som er gjort og hvorfor, samt hvilke planer som gjelder for videre arbeid. Dette gjør det vanskelig å vurdere hvor bærekraften står i prosjektet og hva som må forbedres neste. Forslagene som kommer fra reviewerene er å legge inn en kort begrunnelse for bærekraftige valg (som bruk av caching, lazy loading og bildehåndtering) og å beskrive konkrete mål og planer for den neste fasen. Samtidig bør man knytte bærekraftsinnsatsen til målbare kriterier og oppdatere dokumentasjonen der.  
Reviewer(s): [Felix](#b-rekraft-felix), [Wade](#b-rekraft-wade), [Val](#b-rekraft-val), [Max30](#b-rekraft-max30)

---

**Effektiv caching og dataflyt – Apollo og GraphQL**  
Dette temaet handler om datalast og caching i applikasjonen. Flere bemerker at GraphQL med paginering og caching reduserer datatrafikk og gir rask respons, men at eksisterende mønster fører til ny forespørsel hver gang bruker blar mellom sider og vender tilbake. Dette påvirker lastetid og ressursbruk, spesielt på tilbake-navigasjon. Forslagene inkluderer å konfigurere Apollo Client riktig med cache policies slik at resultatene caches automatisk, og å vurdere typePolicies for mer finjustert atferd. Det nevnes også at dette bør dokumenteres i README for å synliggjøre bærekraftfordelene av caching.  
Reviewer(s): [Gray](#b-rekraft-gray), [Casey17](#b-rekraft-casey17), [Felix](#b-rekraft-felix), [Max30](#b-rekraft-max30)

---

**Dark mode og bildeoptimalisering for bærekraft**  
Flere bidragsytere foreslår å implementere mørk modus og å forbedre bildebehandlingen for lavere energiforbruk og bedre tilgjengelighet. Gray nevner mørk modus, bildekomprimering og lazy loading som områder å vurdere; Val og Felix støtter mørk modus som energisparing og bedre universell utforming; Max30 peker på behov for å reflektere rundt bildestørrelser og nedlastingsoptimalisering, samt at dark mode og caching kan forbedre. I praksis brukes lazy loading allerede for bilder, men det bør også vurderes å redusere bildefilstørrelser og vurdere komprimering. Dette tiltaket forventes å forbedre brukeropplevelsen og samtidig redusere total energiforbruk på skjermene.  
Reviewer(s): [Gray](#b-rekraft-gray), [Val](#b-rekraft-val), [Felix](#b-rekraft-felix), [Max30](#b-rekraft-max30)

---

**Tilgjengelighet og universell utforming – dokumentasjon mangler**  
Casey17 påpeker at gruppen har tenkt på universell utforming og tilgjengelighet i neste fase, men at løsninger ikke er forklart i dokumentasjonen. Dette gjør det vanskelig å vurdere i hvilken grad tilgjengelighet blir ivaretatt og hvilke konkrete tiltak som planlegges. Anbefalingen er å inkludere konkrete mål, implementeringer og vurderingskriterier for tilgjengelighet i README eller prosjektbeskrivelse. På den måten blir universell utforming en integrert del av videre utvikling, ikke bare et overordnet mål.  
Reviewer(s): [Casey17](#b-rekraft-casey17)

---

## Bruk av kunstig intelligens

**Ansvarlig og dokumentert bruk av KI**
Denne delen av tilbakemeldingen viser at bruken av kunstig intelligens oppfattes som ansvarlig og tydelig dokumentert, og som en sparringspartner heller enn en kilde til ferdige løsninger. Flere refererer til at KI har blitt brukt til oppsett, feilsøking, prosjektstruktur og modularisering, med gjennomgang og kvalitetssikring av all generert kode. Dette anses å ha styrket både forståelse og kodekvalitet, og det fremheves som en viktig læringserfaring i prosjektet. Det fremgår også at bruken ikke har skapt teknisk gjeld, og at refleksjonen rundt KI-bruken har vært fokusert på innsikt og kompetanseutvikling. Fortsatt bruk av denne tilnærmingen, kombinert med fortløpende dokumentasjon og bevissthet om KI som verktøy, blir anbefalt for å unngå at KI blir en snarvei.

Reviewer(s): [Gray](#bruk-av-kunstig-intelligens-gray), [Casey17](#bruk-av-kunstig-intelligens-casey17), [Max46](#bruk-av-kunstig-intelligens-max46), [Felix](#bruk-av-kunstig-intelligens-felix), [Val](#bruk-av-kunstig-intelligens-val), [Wade](#bruk-av-kunstig-intelligens-wade), [Max30](#bruk-av-kunstig-intelligens-max30)

------------------------------

**Mulige forbedringer av KI-bruken (testdata og responsivitet)**
Noen få kommentarer peker på konkrete områder hvor KI kunne være nyttig i større grad, blant annet til å generere testdata og skrive enhetstester for kritiske komponenter. Det nevnes at KI også kunne brukes til å bidra til testdekning og repetisjonspreget arbeid, noe som kan spare tid og heve kvaliteten. I tillegg foreslås det å utforske bruk av KI for å forbedre sidens responsivitet på mindre enheter, noe som kunne bidra til bedre brukeropplevelse på tvers av enheter. Disse forslagene beskrives som potensielle tillegg til den eksisterende, forsvarlige bruken av KI, og kan implementeres uten å gå på bekostning av kodekvalitet og manuell gjennomgang.

Reviewer(s): [Felix](#bruk-av-kunstig-intelligens-felix), [Val](#bruk-av-kunstig-intelligens-val)

---

## Tekniske valg

**Cache-håndtering og utnyttelse av Apollo Client-cache**  
Det blir påpekt behovet for bedre utnyttelse av Apollo Client-cache og en mer konsekvent cache-strategi. Felix påpeker at frontend-bruken av Apollo Client ikke utnytter cache-funksjonaliteten fullt ut, noe som kan føre til mindre effektiv datainnhenting. Wade nevner spesifikt en potensiell bug i useTurer-relatert memoisering og caching som kan gjøre søkedata vedvarer selv om søkefeltet er tomt når siden lastes på nytt. Dette påvirker brukeropplevelsen ved potensielt unødvendige API-kall og inkonsistente data. En anbefaling er å gjennomgå cache-strategien, sikre riktig cache-invalidering ved filtrering og oppdateringer, og teste scenarioer som reset av søk eller sideoppfriskning for å unngå uventet oppførsel.  

Reviewer(s): [Felix](#tekniske-valg-felix), [Wade](#tekniske-valg-wade)

--------------------------------

**Tilgjengelighet og skjema-/komponenthåndtering**  
Felix peker på at gruppen ikke bruker et tredjeparts komponentbibliotek, noe som kan gjøre tilgjengelighet og konsistens i UI vanskelig å sikre. Han foreslår også å vurdere et forms-bibliotek som react-hook-form for bedre validering og feilhåndtering. Dette gjelder spesielt i skjemaer og andre interaktive elementer i frontend, hvor manglende verktøy kan påvirke brukervennlighet og feilhåndtering. Forbedringen anbefales å vurdere å legge til et komponentbibliotek (for konsekvent ARIA-støtte og utforming) og/eller integrere et forms-bibliotek for bedre validering og feilrapportering.  

Reviewer(s): [Felix](#tekniske-valg-felix)

--------------------------------

**Stil og dokumentasjon trenger forbedring**  
Max30 peker på behovet for å vurdere CSS-struktur og prosjektets dokumentasjon. Han foreslår å bruke CSS-moduler eller Tailwind for bedre skalering og redusere risiko for navnekonflikter. Han påpeker også at README bør inneholde en kort oversikt over frontend- og backend-teknologier som brukes, noe som vil gjøre det lettere å sette opp og forstå prosjektet. Dette påvirker vedlikeholdbarhet og onboarding av nye bidragsytere, og tiltakene vil gjøre koden enklere å forstå og endre.  

Reviewer(s): [Max30](#tekniske-valg-max30)

--------------------------------

**Feilhåndtering og optimalisering av dynamisk filtrering**  
Gray anbefaler å forbedre feilhåndtering, implementere lazy loading og bedre optimalisering for dynamisk filtrering. Dette gjelder spesielt i deler av grensesnittet der data hentes og filtreres i sanntid, og manglende feilhåndtering kan svekke robustheten og brukeropplevelsen. Forslagene inkluderer å innføre tydelige feilmeldinger, lastesituasjoner og lazy loading for tunge datasett, samt å optimalisere filtreringslogikk for å redusere antall serverkall ved endringer i filtrering.  

Reviewer(s): [Gray](#tekniske-valg-gray)

--------------------------------

**Footer-ruting og små avhengighetsjusteringer**  
Casey17 nevner små forbedringspunkter knyttet til avhengigheter og routing i footer. Dette er en mindre, men relevant detalj som kan påvirke navigasjonslogikk og konsistens i brukeropplevelsen. Tiltakene innebærer å gjennomgå og oppdatere footer-relatert routing og avhengigheter for å sikre stabil og forutsigbar navigasjon.  

Reviewer(s): [Casey17](#tekniske-valg-casey17)

--------------------------------

---

## Kodekvalitet

**Splitting backend-resolvers og domainbasert oppdeling av SQL-spørringer**
Resolvers.ts i backenden er veldig lang og uoversiktlig, og samler flere ulike domenefunksjonaliteter. Dette gjør det vanskelig å lese, vedlikeholde og teste koden, spesielt når prosjektet vokser. Felix foreslår derfor å dele opp i flere filer basert på domenefunksjonalitet og å flytte SQL-spørringene ut av resolverne til egne filer eller moduler slik at hver fil har klart ansvar. Dette vil gjøre ansvarsområder tydeligere og forbedre gjenbruk og testbarhet. Implementasjonstips inkluderer å opprette separate filer eller mapper for domenene og å eksportere tydelige spørringsfunksjoner i egne moduler.

Reviewer(s): [Felix](#kodekvalitet-felix)


---
**Fjern ubrukt/utkommentert kode og rydde søkeskjemaet samt stylingkonsistens**
Casey17 og Felix peker på behov for å fjerne utkommentert kode og fjerne dupliserte mønstre i søkeskjemaet, samt generelt rydde frontend-koden. Dette påvirker lesbarhet og vedlikehold av frontend-koden, da kommentert kode og duplisering kan føre til forvirring og feil. Forslagene inkluderer å slette ubrukt kode, og bruke git-logg for eventuell gjenoppretting hvis noe må hentes senere. I tillegg foreslås det å vurdere CSS Modules eller et felles theming-oppsett for å unngå stilkonflikter og uventet styling. Dette vil bidra til en mer konsekvent og stabil frontend.

Reviewer(s): [Casey17](#kodekvalitet-casey17), [Felix](#kodekvalitet-felix)


---
**Del opp Filters.tsx i mindre komponenter**
Max30 peker på at Filters.tsx er for omfattende og bør deles opp i mindre komponenter som SearchBar, FilterSelect og FilterActions for bedre oversikt og enklere testing. Dette vil gjøre koden lettere å lese og vedlikeholde, samt muliggjøre bedre gjenbruk. Det anbefales en trinnvis refaktorering og å vurdere å legge til tester for de nye mindre komponentene. En slik oppdeling vil også gjøre det lettere å feilsøke og forbedre søkefunksjonaliteten i fremtiden.

Reviewer(s): [Max30](#kodekvalitet-max30)


---
**Innføre Prettier for konsekvent formatering**
Max30 foreslår å legge til Prettier for automatisk og konsekvent formatering, noe som vil bidra til en enhetlig stil i koden og redusere små formateringsproblemer ved commit. Dette kan tas i bruk sammen med eksisterende ESLint-konfigurasjon for å styrke kodekvaliteten og gjøre utviklingsflyten mer forutsigbar. På sikt vil dette bidra til enklere vedlikehold og bedre lesbarhet på tvers av prosjektet.

Reviewer(s): [Max30](#kodekvalitet-max30)


---
**Manglende teknisk dokumentasjon i README**
Max30 bemerker at README-en mangler teknisk dokumentasjon om prosjektstruktur og brukte biblioteker. Dette gjør det vanskelig for nye utviklere å sette seg inn i prosjektet og å vite hvilke verktøy og bibliotek som brukes. Løsningen er å legge til en teknisk seksjon i README som beskriver prosjektstruktur, bygg-/kjøreprosesser, og hvilke biblioteker som brukes. Det kan også være nyttig å inkludere environment-variabler og konfigurasjonsinstruksjoner.

Reviewer(s): [Max30](#kodekvalitet-max30)


---
**Manglende types-mappe i frontend**
Wade peker på at det ikke finnes en egen types-mappe; TripCard og andre komponenter har store mengder typer i filene, noe som gjør dem mindre leselige. Dette reduserer gjenbruk og vedlikeholdbarhet av typer. Tiltaket foreslås å opprette en egen types-mappe og flytte relevante typer ut av komponentfilene, slik at komponentene blir kortere og mer fokusert på funksjonelle propstyping.

Reviewer(s): [Wade](#kodekvalitet-wade)

---


# Original Feedback

## Tilgjengelighet

<a id="tilgjengelighet-gray"></a>
**Reviewer Gray:**

> Gruppen nevner at de ønsker å forbedre tilgjengeligheten videre, men det virker allerede tenkt på struktur og navigasjon via footer og logiske sider. For å løfte dette bør de teste appen med tastaturnavigasjon, sjekke kontrastkrav, og bruke aria-labels på interaktive elementer. Selv om de ikke skårer fullt på Accessibility på google lighthouse test så viser dere likevel god forståelse og planer for å møte WCAG-krav.

<a id="tilgjengelighet-casey17"></a>
**Reviewer Casey17:**

> Merk: Kommentar om responsivitet litt tidligere
> 
> Tilgjengeligheten i prosjektet fremstår gjennomtenkt og viser tydelig forståelse for universell utforming. Navigasjonen er bra merket med semantiske elementer og aria-attributter, og tastaturnavigasjon er ivaretatt gjennom fokusstiler og sr-only-klasser. Søke- og filterfunksjonene har gode strukturer med roller, labels og aria-live for dynamisk oppdatering, og komponenter som turkort, favorittknapp og omtaleseksjon viser bevissthet rundt meningsfulle etiketter og semantikk. Helhetsinntrykket er at gruppen har lagt vekt på tilgjengelighet både i struktur og interaksjon.
> 
> Det finnes likevel noen små forbedringspunkter. aktivitetsknapper og paginering mangler tydelig aria-tilbakemelding og tastaturstøtte, slider- og stjernevisningen kunne gitt bedre skjermleserrespons, og en “skip to content”-lenke ville styrket navigasjonen ytterligere. Footer-lenkene bør også bruke React Router Link for å unngå sideoppfriskning og bevare fokusflyt. Selv om jeg ikke brukte testverktøy som Lighthouse eller aXe, tyder implementasjonen på at gruppen har hatt tilgjengelighet i tankene og med noen mindre justeringer kan løsningen bli svært robust også for brukere med hjelpeverktøy.

<a id="tilgjengelighet-max46"></a>
**Reviewer Max46:**

> Å navigere med rundt på sidene med kun tastaturet var litt vanskelig. noe man kunne implementert at man kan bla gjennom turer med piltaster kanskje?
> 
> resultatene fra google lighthouse sa at accessability og SEO har litt forbedringspotensialt. men at og performance og best practices hadde litt å gå på. 
> 
> best practices git en litt falsk tilbakemelding siden den kravene den stiller ikke helt møter løsningene vi bruker i dette faget. så vi kan se litt bort i fra denne.
> 
> performance hadde en LCP på 9,4 noe som er veldig høyt, og som burde etter lighthouse sine standarer ligge på sub 2,5.  akkurat hvordan dette kombineres med ressursene vi har tilgjengelige i dette prosjektet er jeg litt usikker på.

<a id="tilgjengelighet-felix"></a>
**Reviewer Felix:**

> Dere er flinke til å bruke aria-attributter på HTML-tags, og dere bruker semantisk HTML med god bruk av nav, main, section, article og så videre. Dette er veldig bra for skjermleserbrukere. Et betydelig problem jeg oppdaget er at tastaturnavigasjon ikke fungerer optimalt, for eksempel når man prøver å tabbe gjennom turer på nettsiden ender man opp i en endless loop \(hopper frem og tilbake mellom turkort og favoritter\).

<a id="tilgjengelighet-val"></a>
**Reviewer Val:**

> Google lighthouse gir applikasjonen 100 på tilgjengelighet. Dette blant annet fordi man kan navigere med tastatur, det er god kontrast mellom tekst og bakgrunn, samtidig som siden har en logisk struktur.
> 
> Interaktive elementer indikerer hensikten deres i stor grad slik at brukerne vet hvilke funksjoner som finnes og hvordan de fungerer. Som tidligere nevnt kunne filterknappene hatt ikoner for rullegardinmenyen.
> 
> Det er brukt semantisk HTML i komponentene, som <header>, <nav>, <main> og <footer>, som gjør det enklere for skjermlesere å navigere siden.
> 
> Fargevalget er enkelt, men effektivt og sørger for at brukere ikke får problemer med å se diverse elementer.
> 
> Det finnes også ARIA attributter der det burde være det.

<a id="tilgjengelighet-wade"></a>
**Reviewer Wade:**

> Gruppen har løst tilgjengelighet svært godt. Det går lett an å zoome inn på siden, og siden skalerer også bra på mindre skjermer. Dette er Lighthouse enig også, siden den ga en 100 i score for siden. Den gir en Best Practices score på 59, men klager mest på mangel på HTTPS så det kan ignoreres. SEO score er på 90, men performance er på 67. Dette er fordi store bilde filer blir sendt og blir cachet for for lite tid, som er lurt å se på.
> 
> Det går ikke an å navigere siden med tastatur, kun for å skrolle opp og ned. I HTML-en er det brukt et par <div>-er, for eksempel i UserPage eller i HomePage, ideelt sett burde disse erstattes med noe annet \(f.eks section\). For det meste ser HTML-en bra ut ellers.

<a id="tilgjengelighet-max30"></a>
**Reviewer Max30:**

> Lighthouse gav en score på 100 på Accessibility. 
> De viser svært god forståelse for universell utforming gjennom konsekvent bruk av semantiske HTML-elementer som <section>, <article>, <header>, <main> og <p> i staden for unødvendige <div>-elementer. De bruker også  ARIA-attributt som aria-label, aria-labelledby og role på korrekt måte for å gi skjermlesere presis informasjon om innholdet. Element som oppdaterer innhald dynamisk \(t.d. statusmeldingar ved lasting\) bruker aria-live="polite", noko som er ein viktig detalj for tilgjengelegheit. 
> 
> Ingen forslag til forbedringspotensial her.

---

## Funksjonalitet

<a id="funksjonalitet-gray"></a>
**Reviewer Gray:**

> Appen har flere gode interaktive funksjoner som søk, filtrering, paginering og favorittliste for innloggede brukere. Brukerflyten virker intuitiv, og det er fint at de har lagt inn detaljerte tur-sider og anmeldelser. Navigasjonen via footer fungerer som et tydelig og tilgjengelig kontrollpunkt. Funksjonene virker stabile og brukervennlige.

<a id="funksjonalitet-casey17"></a>
**Reviewer Casey17:**

> Wow! En utrolig kul og brukervennlig nettside.
> Alle funksjonene er veldig intuitive, det er ingen overraskelse over hva som vises på en page etter et klikk på knappen som tar deg dit. Hero-søk og aktivitetskort på landing page leder brukeren raskt mot innholdet, og helhetlig føles applikasjonen veldig legit ut. 
> 
> \(Plusspoeng for å ha en "om" side som forklarer funksjonaliteten til applikasjonen. Dette er noe jeg kommer til å ta inspirasjon fra i min gruppes applikasjon.\)
> 
> De interaktive elementene funker godt, men "turforslag"-boblene viser ingen turer når man trykker på dem. Jeg er sikker på at gruppen er klar over dette fra før, men det kan være greit å nevne.
> 
> Favoritter er godt gjennomført, og login med hashing er imponerende. Omtaler har dere tatt hensyn til, og dere har snittscore, semantiske lister, og skjema.
> 
> 
> Alt i alt, en nokså funksjonell nettside allerede! Kult.
> 

<a id="funksjonalitet-max46"></a>
**Reviewer Max46:**

> funksjonaliteten er veeeeeldig bra. det eneste jeg har er litt pirk, kanskje vet dere det allerede, men jeg sier det uansett. det står på nettsiden deres, når man skriver en kommentar til en tur at man kan slette kommentaren sin, samt oppdatere den. jeg fikk til å skrive kommentar, oppdatere den, men ikke slette den. om det er noe dere ikke har blitt ferdig med Enda så er det null stress. men om det er slik at jeg ikke har funnet ut hvordan kan det være lurt å gjøre seg opp en tanke om det er jeg som var dårlig til å lete eller om slette-muligheten var litt gjemt.
> 
> synes det er litt rart at man blir møtt med valget om hvilken type tur man skal på for så at man etter å ha tatt valget ender med de samme turforslagene uansett. 
> 
> uten om disse to tingene så synes jeg at nettsiden var sjukt rå og med sjukt gode løsninger.
> 
> merket at det er mulig å filtrere seg i null resultater. hadde kanskje vært nice også å implementere at det er mulig å søke ved å trykke på enter itillegg til søkeknappen.

<a id="funksjonalitet-felix"></a>
**Reviewer Felix:**

> Dere har laget en løsning der man kan bla, søke og filtrere på turer. Det jeg synes er spesielt bra løst er søk, filtrering og sortering som er veldig responsiv i frontenden, og resultatene deles inn i flere sider slik at all informasjonen ikke blir fetchet og presentert på en gang. Dette gjør at løsningen skalerer veldig bra med store datamengder. Det eneste jeg ville pirket på er "Om"-siden, som er litt unødvendig. Det er ikke så relevant for en bruker å vite hvilke teknologier dere har brukt for å utvikle løsningen \(dette bør heller ligge i README-en og være for utviklere\).

<a id="funksjonalitet-val"></a>
**Reviewer Val:**

> De interaktive elementene er brukervennlig, med interaktive elementer som navigasjonsmenyen og søkefeltet. 
> 
> Navigasjonsmenyen følger etablerte konvensjoner fra profesjonelle applikasjoner, med klar markering av hvilken fane brukeren er innpå. Samtidig er navnene logiske, som også gjør oversikten brukervennlig.
> 
> Søkefeltet er godt plassert fordi det er enkelt å finne og fremmer formålet med nettsiden, som er å finne turmuligheter.
> 
> Løsningene deres virker skalerbare og har mulighet for videre utvikling, for eksempel ved å legge til flere filtre eller autofullfør i søkefeltet.
> 
> Filterknappen er vanskelig å forstå, så kunne gjerne tenkt mer på mer typiske profesjonelle løsninger her.

<a id="funksjonalitet-wade"></a>
**Reviewer Wade:**

> Gruppens nettside har flere elementer som er tydelig inspirert av profesjonelle løsninger. Søke­feltet er godt plassert og lett å finne, og filtreringsknappene er enkle å forstå og bruke. Kortene for turer er også godt løst ettersom at de har tydelig bilde, favorittknapp, og nøkkelinformasjon samlet på ett sted. Dette gjør det lett å skanne innhold, noe profesjonelle apper ofte prioriterer. Det er også veldig kult at man kan lage sin egen bruker for å legge igjen kommentarer og ratinger, samt favorittisere turer.
> 
> Når det gjelder forbedringspotensial for siden kunne filtrene vært enda mer dynamiske, for eksempel med live oppdatering når man endrer valg, slik man forventer i mer avanserte apper. Noe jeg synes var rart var at ting man tidligere hadde søkt etter ble værende selv om man navigerte til hovedsiden eller andre steder og deretter kom tilbake. Søkefeltet ville da være tomt, men kun resultater av forrige søk ville dukke opp, som er forvirrende. Å trykke på "tilbakestill" fikser dette problemet, men er lurt å fikse for neste levering. 
> 
> Alt i alt er løsningen veldig brukervennlig og skalerbar siden det er lett å legge til flere turer.

<a id="funksjonalitet-max30"></a>
**Reviewer Max30:**

> Applikasjonen har gjennomtenkte og godt fungerende interaktive elementer som gir en positiv brukeropplevelse. 
> 
> Det som er bra: 
> - Søkefunksjonen fungerer raskt og presist, og brukeren får tydelige resultater basert på søkeord. 
> - Muligheten til å klikke seg inn på turer for å se detaljer fungerer fint og oppleves intuitivt.
> - Alle knapper fungerer som forventet. 
> - Det er tydelige feilmeldinger som vises dersom man ikke fyller kravene i innloggingsskjemaet \(ugyldig e-postadresse, for kort passord eller passord som ikke stemmer overens\).
> - Innlogging, utlogging og oppretting av bruker fungerer uten problemer.
> - Favoritt- og vurderingsfunksjonene er gode eksempler på vellykket interaktivitet – det er lett å forstå hvordan de brukes, og systemet gir tydelig visuell tilbakemelding. 
> - Navigasjonen er intuitiv med ryddig navbar og footer, som gjør det lett å bevege seg mellom sider.
> - Pagination-løsningen bidrar til god ytelse og viser at løsningen er skalerbar, også ved mange resultater.
> 
> Forbedringspotensiale
> - Filtreringsfunksjonen bør gjøres mer dynamisk, slik det er planlagt. Eventuelt kan “Filtrer”-knappen gjøres mer tydelig, slik at brukeren forstår at man må trykke på den for at filtreringen skal aktiveres.
> - På TripPage sender knappene “Flere turer” og “Tilbake” brukeren til samme side, og én av dem kan derfor fjernes for å unngå forvirring.

---

## Design og utforming

<a id="design-og-utforming-gray"></a>
**Reviewer Gray:**

> Designet fremstår rent og oversiktlig, med god bruk av farger, bilder og kontraster som passer temaet “Ut på tur!”. Marger og spacing ser balansert ut, og strukturen mellom kort, søkefelt og filter gjør siden lett å lese. Typografien er konsekvent og lesbar. Små forbedringer kunne være å justere layout på mindre skjermer og sikre at alle bilder laster i riktig format og størrelse.

<a id="design-og-utforming-casey17"></a>
**Reviewer Casey17:**

> Første inntrykk var at applikasjonen var veldig estetisk og profesjonell, men ved litt mer gransking fant jeg noen svakheter.
> 
> Designet er ikke responsivt, som tilbakemeldingsbeksrivelsen sier er det ikke noe eksplisitt krav om responsivt design, men dersom dere ønsker å øke tilgjengeligheten til applikasjonen, så er dette absolitt noe å fokusere mer på.
> 
> "Finn din tur", og "Finn turer i hele norge" forsvinner i forsidebildet, og ender egentlig bare opp med å se litt rotete og malplasert ut. Et oransje \(som matcher temafargen\) banner som kommer inn på pagen fra venstre side, med den hvite teksten over hadde kanskje funket bedre?
> 
> Skygge-effekten på favoritt knappen er litt for intens.
> 
> Sammenhengen mellom en skyvebar for rating av en tur, men at resultatet er stjerner kan oppleves misvisende.
> 
> Ellers, en veldig gjennomført og bra applikasjon! Designet er veldig bra sammensatt, og hatten av for dere som har gjort det på egenhånd fremfor å bruke f.eks. tailwindcss!

<a id="design-og-utforming-max46"></a>
**Reviewer Max46:**

> wow, må virkelig si meg imponert av denne oppgaven. Synes at designet er veldig nice med behagelige "tur-aktige" farger. siden er veldig lett å å orientere seg på som gjør den veldig enkel å bruke. når det kommer til valg av utformin vil jeg si at det ser gangste bra ut og at det ikke var noe jeg la merke til som jeg ville ha endret på. 

<a id="design-og-utforming-felix"></a>
**Reviewer Felix:**

> Nettsiden har et veldig fint design. Rett fra forsiden skjønner brukeren med en gang hva nettsiden går ut på, og søkefeltet og filtreringsmulighetene er veldig synlige. Dere har valgt en fin fargepalett som dere bruker konsekvent over hele nettsiden, og nettsiden er også veldig luftig med god bruk av padding og margins. Når det kommer til responsivt design håndterer dere forskjellige skjermstørrelser ganske bra. For veldig smale mobilskjermer går noen elementer utenfor skjermen slik at man må skrolle horisontalt \(særlig på forsiden\), men ellers funker det veldig godt.

<a id="design-og-utforming-val"></a>
**Reviewer Val:**

> Bakgrunnsbilde av natur skaper en stemning som bygger på temaet, elementene har bra med whitespace mellom seg et er et fargetema som blir brukt konsekvent gjennom siden.
> 
> Fonten er lett leselig, men overskriftene som alltid er til venstre ville sett bedre ut på midten. Filterknappene kunne gjerne hatt ikoner for å vise at de er rullegardinmenyer, ikke bare knapper. 
> 
> Siden er responsiv til en viss grad, men dersom man åpner i et mindre vindu må man scrolle sidelengs. Samtidig sliter siden på mobil med at navbaren ikke holder seg på bunn og elementer ikke skalerer etter størrelsen. 

<a id="design-og-utforming-wade"></a>
**Reviewer Wade:**

> Visuelt sett har siden et veldig ryddig og moderne uttrykk. Fargebruken er mild og naturinspirert som passer godt til temaet. Jeg er veldig fan av det store header bilde med søk i midten, det gir brukeren muligheten til å gå rett på saken til å søke på turer. Måten de forskjellige tur typene \(som ski og fot turer\) er listet opp med bilder ser også veldig bra ut. Grid layouten på tur oversikten på søk og favoritt funker veldig bra. Størrelsen på boksene er derimot inkonsistente, noen er til tider større enn de andre, dette ser man spesielt godt på favoritter siden \(testa selv med Galdhøpiggen og Stavtjørn - Bjerkreimheiane, antar at det er tekst overflow som forårsaker det\). Skroller man også litt ned tur-siden blant alle de første turene som kommer opp ser man at alle tur-kortene plutselig blir større, som ser litt rart ut.
> 
> Når det gjelder fleksibel layout, ser løsningen ut til å håndtere skalering greit. Gridene flytter seg delvis naturlig \(bortsett fra tilfeldig endring av størrelse på kortene\), og ingenting overlapper. På mobil skaleres siden bra også. Alt i alt er siden en ren og visuelt god løsning, ganske i tråd med profesjonelle websider, med bare noen små områder som kan forbedres for enda bedre flyt og tilgjengelighet.

<a id="design-og-utforming-max30"></a>
**Reviewer Max30:**

> Nettsiden fremstår som ryddig, strukturert og visuelt balansert. Oppsettet er oversiktlig, med tydelig hierarki mellom hovedinnhold, navigasjon og footer. Bruken av store bilder og naturinspirerte farger passer svært godt til temaet “tur og friluft. 
> Knappene er tydelige og har passe størrelse, noe som gjør dem enkle å bruke både på PC og mobil. 
> 
> Det er god responsivitet på alle sider utenom forsiden. Forsiden bør få samme grad av responsivitet som de andre sidene, da enkelte elementer \(som søkefelt og navbar\) ikke skalerer riktig på mobil.
> 
> Det kunne vært lagt til en litt tydeligere hover- eller trykk-effekt på knappene for mer visuell respons.

---

## Bærekraft

<a id="b-rekraft-gray"></a>
**Reviewer Gray:**

> Prosjektet viser bevissthet rundt bærekraft gjennom fokus på ytelse og modularisering som reduserer lastetid og kompleksitet. Bruken av paginering og optimalisering av søk bidrar til redusert datatrafikk. Videre kunne gruppen vurdere mørk-modus, bildekomprimering og lazy loading av bilder for å redusere energibruk ytterligere.

<a id="b-rekraft-casey17"></a>
**Reviewer Casey17:**

> Gruppen har generelt valgt løsninger som fremstår bevisste og bærekraftige både teknisk og designmessig. Data overføres effektivt gjennom GraphQL med paginering og cache-bruk, noe som reduserer unødvendig datatrafikk og sikrer rask respons uten overbelastning av nettverket. Bilder og medieinnhold håndteres på en måte som tyder på forståelse for ytelse og lastetid – blant annet ved at bildereferanser lagres som stier eller URL-er i databasen fremfor å være direkte innebygd, noe som gir bedre skalerbarhet og lavere ressursbruk. Font- og fargevalg er moderate og funksjonelle, uten tunge visuelle elementer som svekker lesbarhet eller tilgjengelighet, og det tyder på et fokus på brukeropplevelse og universell utforming fremfor ren estetikk.
> 
> Arkitekturen i prosjektet støtter gjenbruk og modularitet, som igjen bidrar til bærekraftig videreutvikling – både fordi det reduserer duplisering av kode og fordi det gjør det enklere å optimalisere eller bytte ut enkeltkomponenter uten omfattende endringer. Gruppen viser også bevissthet rundt videre bærekraftig utvikling ved å nevne planlagt arbeid med tilgjengelighet og ressursoptimalisering i neste fase.

<a id="b-rekraft-max46"></a>
**Reviewer Max46:**

> bærekraft er ikke nevnt i readme-filen men gruppen har valgt noen baærekraftige løsninger som: 
> -at søkefeltet ikke søker for hver bokstav. 
> -at filtrering ikke automatisk resulterer i nytt søk, men at det nye søket først skjer når brukeren trykker på søk.
> - det ser ut som at dere har brukt 2 forskjellige fonter som er bra. 
> - dere har lite/ingen unødvendige effekter som sluker CPU. og der er bilder og Strings som for det meste hentes inn. 
> - laster inn data når man scroller stendenfor alt på en gang.
> 

<a id="b-rekraft-felix"></a>
**Reviewer Felix:**

> Det er ikke spesifisert i dokumentasjonen hva gruppa har gjort for bærekraften til nettsiden. En konkret ting dere kan forbedre er å effektivisere blaing gjennom sider. Akkurat nå vil det sendes en ny request for hver gang man blar gjennom sidene, selv om man blar tilbake til en side man allerede har vært på. Dere bruker Apollo Client, og hvis dere konfigurerer den riktig med riktige cache-policies bør den cache resultatene automatisk slik at den ikke sender unødvendig mange requests. Dette vil både forbedre brukeropplevelsen \(raskere lasting\) i tillegg til å føre til bedre bærekraft. Dere kan også vurdere å legge til en dark mode, ettersom mørke farger generelt er mer bærekraftig ved å redusere strømforbruket på skjermer.

<a id="b-rekraft-val"></a>
**Reviewer Val:**

> Gruppen har ikke forklart løsninger med tanke på bærekraft, men nevnt at de skal fokusere på det videre.
> 
> Likevel, kan vi se at dere har valgt flere gode og effektive løsninger hvor dere har tenkt på bærekraft. For eksempel er alle bildene png, som er et meget bærekraftig valg for prosjektet. 
> 
> Samtidig bruker de GraphQL istedenfor REST-kall, som bidrar til mer bærekraftig datahåndtering. 
> 
> Det kan være en god idé å legge til en "dark mode" funksjon eller gi siden en mørkere bakgrunn med tanke på at det gir mindre lys, som bruker mindre strøm.
> 
> Appens struktur, som jeg har diskutert tidligere, støtter også en bærekraftig utviklingsprosess ved å redusere behov for duplisering og refaktorering.

<a id="b-rekraft-wade"></a>
**Reviewer Wade:**

> Readme-en sier lite direkte om bærekraft, men løsningene de beskriver peker i en fornuftig retning. Siden de bruker GraphQL som i seg selv er effektivt fordi kun nødvendige data hentes. De nevner ikke tunge tredjepartsbibliotek, video eller spesielle fonter, noe som vanligvis gir lavere databruk og bedre ytelse. Bildene kan likevel være et punkt å vurdere videre, siden store hero-bilder og mange galleri bilder kan påvirke både lastetid og energi­bruk, dette ble heller ikke kommentert i readme-en. Totalt sett viser gruppen noen effektive valg gjennom teknologi og struktur, men en mer bevisst refleksjon rundt komprimering, bildestørrelser og generelt ressursbruk kunne gjort bærekraft aspektet tydeligere.

<a id="b-rekraft-max30"></a>
**Reviewer Max30:**

> Det som fungerer bra:
> - Gruppen viser tydelig bevissthet rundt bærekraft ved å skrive i dokumentasjonen at de ønsker å videreutvikle dette området.
> - Bruken av loading="lazy" på bilder reduserer datalast og energiforbruk ved at innhold kun lastes inn når det faktisk vises på skjermen.
> - De bruker useLazyQuery i både useTurer og UserPage, slik at data kun hentes når brukeren faktisk ber om det \(f.eks. når man viser turer eller omtaler\).
> - Caching håndteres automatisk gjennom Apollo Client og fetchPolicy: "cache-and-network", som balanserer rask visning av lagrede data og oppdatert informasjon fra serveren.
> - Bilder brukes på en moderat måte, og nettsiden inneholder ingen tunge elementer som videoer eller animasjoner som kunne påvirket ytelse eller lastetid.
> - Koden er modulær og gjenbrukbar, noe som gjør det enklere å vedlikeholde og videreutvikle uten unødvendig ressursbruk.
> 
> Forbedringspotensial:
> - Ligthhouse anbefaler å redusere bildefilstørrelser og optimalisere nedlasting for å forbedre opplevd lastetid og redusere ressursbruk.
> - Prosjektet kunne hatt en kort refleksjon om bærekraftige valg i README-filen, for eksempel hvorfor de bruker lazy loading og hvordan det påvirker ytelsen positivt.
> - Implementere dark mode, som reduserer energiforbruk på OLED-skjermer og gir bedre universell utforming.
> - Utforske meir avanserte cachingstrategier, som typePolicies i Apollo Client, for å redusere unødvendige kall mot server og gjøre applikasjonen enda mer ressursbesparende.

---

## Bruk av kunstig intelligens

<a id="bruk-av-kunstig-intelligens-gray"></a>
**Reviewer Gray:**

> Bruken av ChatGPT er godt forklart og reflektert. Gruppen har brukt KI som veileder til feilsøking, prosjektstruktur og modularisering, og har gjort egne vurderinger før implementasjon.

<a id="bruk-av-kunstig-intelligens-casey17"></a>
**Reviewer Casey17:**

> Gruppen har brukt generativ KI på en ryddig og reflektert måte, og dette er godt dokumentert i rapporten. De beskriver konkret hvordan KI, spesielt ChatGPT, ble brukt som et støtteverktøy for oppsett, feilsøking, strukturering og inspirasjon og ikke som en kilde til ferdige løsninger. Det fremgår tydelig at de har hatt en bevisst tilnærming, der KI har fungert som en “sparringspartner” heller enn som en snarvei, og at all generert kode har blitt gjennomgått, tilpasset og kvalitetssikret før bruk. Refleksjonen rundt læring og forståelse viser at gruppen har brukt KI forsvarlig, med vekt på innsikt fremfor effektiv produksjon.

<a id="bruk-av-kunstig-intelligens-max46"></a>
**Reviewer Max46:**

> Gruppen jar brukt KI på en veldig fornuftig måte, ved å kun bruke KI til å gi forslag og hjelp med feilmeldinger. Basert på resultatet så langt så ser jeg ikke noen store grunner til å mer KI skulle vært nødvendig å implementere mer. basert på koden i komponentene så så koden fin og oversiktlig ut. Vil si at bruken av KI er godt dokumentert.

<a id="bruk-av-kunstig-intelligens-felix"></a>
**Reviewer Felix:**

> Gruppen har dokumentert bruken av ChatGPT på en god og reflektert måte. Det er positivt at dere har brukt KI som et støtteverktøy og sparringspartner fremfor å kopiere ferdige løsninger direkte.  Et potensielt forbedringspunkt kunne vært å bruke KI til å generere testdata for turdatabasen, eller til å skrive enhetstester for kritiske komponenter. Dette er ting KI kan være spesielt nyttig for å spare tid på repetitivt arbeid.

<a id="bruk-av-kunstig-intelligens-val"></a>
**Reviewer Val:**

> Gruppen har dokumentert godt for bruk av generativ KI i prosjektet ved å tydelig forklare hvordan dere har brukt dette til veiledning i oppsett, strukturering, feilsøking og som sparringspartner i designvalg og modularisering.
> 
> Dokumentasjonen forklarer også hvordan de har brukt KI som et læringsverktøy mer enn en snarvei, noe som viser ansvarlig bruk av KI.
> 
> Det kunne vært en idé å bruke KI som et hjelpemiddel for å forbedre sidens responsivitet på mindre enheter.

<a id="bruk-av-kunstig-intelligens-wade"></a>
**Reviewer Wade:**

> Gruppen har brukt og dokumentert godt bruken av KI. Ideelt sett bruker man KI som er verktøy for å hjelpe deg under prosjektet til å for eksempel feilsøke eller generere kode som man deretter burde gå gjennom godt slik at ikke dårlig kode skrives og teknisk gjeld dannes. Dette har gruppen nevnt selv at de har gjort som er veldig bra, og de burde fortsette med denne fornuftige bruken av KI framover.

<a id="bruk-av-kunstig-intelligens-max30"></a>
**Reviewer Max30:**

> Gruppen har godt dokumentert bruken av AI. Inntrykket er at de har hatt en reflektert og bevisst bruk av generativ KI, der ChatGPT har blitt brukt som et støtteverktøy, ikke for å levere ferdige løsngar.
> 
> De har brukt KI til oppstart og prosjektstruktur \(Vite, React, TypeScript\), noe som viser at verktøyet har bidratt til å effektivisere utviklingsprosesse.
> 
> KI har òg blitt brukt til å forstå feilmeldinger og få forslag til løsningar, samt forbedre modularisering av kode, som er et tegn på at gruppa har brukt verktøyet til å øke kvalitet og struktur i prosjektet.

---

## Tekniske valg

<a id="tekniske-valg-gray"></a>
**Reviewer Gray:**

> Stacken med React, TypeScript, Apollo/GraphQL og PostgreSQL er moderne og godt valgt. Paginering, innlogging og modularisering viser solid forståelse for både frontend- og backend-arkitektur. Bruken av hooks og tydelig mappestruktur tyder på god teknisk innsikt. For videre forbedring kan dere vurdere feilhåndtering, lazy loading og bedre optimalisering for dynamisk filtrering. Totalt sett fremstår løsningen som teknisk robust og skalerbar.

<a id="tekniske-valg-casey17"></a>
**Reviewer Casey17:**

> Gruppen viser solide og bevisste tekniske valg som vitner om god forståelse av React og Apollo. Bruken av klient-cache, optimistic updates og lokal fallback gjør løsningen robust og effektiv, mens datainnhenting via egne hooks viser ryddig struktur og tydelig separasjon av ansvar. State-håndtering gjennom URL-parametre og lagring i sessionStorage gir et modent grep om synkronisering mellom UI og ruter. Arkitekturen fremstår gjennomtenkt med god bruk av React Router og modulær komponentoppbygging. Det finnes små forbedringspunkter knyttet til avhengigheter og routing i footer, men helhetsinntrykket er profesjonelt med en teknisk struktur som nærmer seg produksjonsnivå.

<a id="tekniske-valg-max46"></a>
**Reviewer Max46:**

> Prosjektet viser god forståelse for strukturering av kode med tydelig separasjon mellom komponenter, hooks, og datahåndtering. Det gir god vedlikeholdbarhet og modularitet. gruppen har valgt moderne og relevante tredjepartsbibliotek som Apollo Client for GraphQL og React Router for navigasjon. Dette er hensiktsmessige valg som viser forståelse for standardverktøy i et React økosystem. de har implementert state-håndtering på en effektiv måte med bruk av egne hooks og apollo cache. Dette reduserer unødvendige API-kall og gjør applikasjonen mer responsiv og bærekraftig.

<a id="tekniske-valg-felix"></a>
**Reviewer Felix:**

> Dere har brukt Apollo Server for backenden, noe som er et solid valg for GraphQL-implementasjon.  Dere bruker ikke et tredjepartsbibiliotek for komponenter, noe som jeg ville ha gjort ettersom det sikrer at tilgjengelighetskrav blir ivaretatt. Jeg vil likevel anbefale å vurdere et bibliotek for håndtering av forms, for eksempel react-hook-form, som gjør validering validering av felter og error håndtering mye vanskeligere. Bruken av Apollo Client i frontenden er også et godt valg, men det ser ut til at dere ikke fullt ut utnytter cache-funksjonaliteten \(se mer under bærekraft\).

<a id="tekniske-valg-val"></a>
**Reviewer Val:**

> Prosjektet er bygget i React med TypeScript, som gir typesikkerhet og god vedlikeholdbarhet. Det bruker Apollo Client til kommunikasjon med en GraphQL-backend, som viser en gjennomtenkt arkitektur, der datahåndtering og spørringer håndteres effektivt.
> 
> Prosjektet har caching og state-håndtering gjennom Apollo. Dette reduserer unødvendige kall til databasen og øker hastigheten på oppdateringer i brukergrensesnittet. Det brukes egne hooks med useFilterState og useTurer, som gjør det ryddig og gjenbrukbart.
> 
> De har en modulbasert struktur og backend i Node.js med GraphQL koblet mot PostgreSQL-database. Dette er skalerbart og robust. Det er også god bruk av tredjepartsbibliotek.

<a id="tekniske-valg-wade"></a>
**Reviewer Wade:**

> Gruppen har laget en PostgreSQL database med alt innholdet selv, og det nevnes ikke om noe bruk av andre bibliotek for komponenter som for eksempel material ui. Gruppen bruker veldig godt react komponenter som useEffect, state og memo, men det kan hende det er bruken av memo/cachingen i useTurer som forårsaker buggen nevn tidligere hvor søkte turer bevares selv om søkefeltet er tomt og siden er lastet på nytt. Jeg mener gruppen har tatt mange gode valg, spesielt siden de har splittet opp mange api kall inn i en egen hooks folder.

<a id="tekniske-valg-max30"></a>
**Reviewer Max30:**

> Det som fungerer bra:
> - Bruker React med moderne hooks som useState, useEffect og useMemo for å håndtere state og optimalisere rendering.
> - Benytter Apollo Client sammen med useQuery, useLazyQuery og useMutation for effektiv databehandling og kommunikasjon med GraphQL.
> - God struktur og oversiktlig oppdeling mellom logikk og visning.
> - Bruken av vanlig CSS gir enkle og ryddige stilark som er lette å vedlikeholde.
> 
> Forbedringspotensial: 
> - Prosjektet kunne vurdert bruk av CSS-moduler eller et rammeverk som Tailwind for bedre skalering og mindre risiko for navnekonflikter.
> - README-filen burde inneholdt en kort oversikt over teknologiene som er brukt på frontend og backend. 
> 

---

## Kodekvalitet

<a id="kodekvalitet-gray"></a>
**Reviewer Gray:**

> Koden virker godt organisert, med oversiktlig mappeinndeling og konsistent navngiving. Det er tydelig separasjon mellom komponenter, hooks, graphql-filer og sider, noe som gjør prosjektet lett å forstå og utvide. Bruken av modularisering for å øke gjenbrukbarhet er et stort pluss.

<a id="kodekvalitet-casey17"></a>
**Reviewer Casey17:**

> Her er jeg selv ingen ekspert, så jeg og Copilot har gått over koden deres og sett at prosjektet har en ryddig og logisk struktur som følger etablerte React-prinsipper. Mappene og filene er godt organisert med tydelig skille mellom komponenter, sider, hooks og stilark, noe som gjør koden lett å navigere og forstå. Gjenbruk av felleskomponenter som NavBar og Footer viser god modulær tenkning, og hooksene er strukturert på en måte som fremmer lesbarhet og ansvarlig state-håndtering. Navngivningen er konsekvent og gir et profesjonelt preg, men noen små ryddetiltak som å fjerne utkommentert kode og dupliserte mønstre i søkeskjemaet kunne enda mer forbedret kvaliteten. Også på stilnivå kunne kapslingen styrkes ved å bruke CSS Modules eller et felles theming-oppsett for å unngå uønskede stilkonflikter. Alt i alt gir koden et solid inntrykk av struktur og modenhet, med bare mindre justeringer som skal til for å løfte det til et enda mer vedlikeholdsvennlig nivå.

<a id="kodekvalitet-max46"></a>
**Reviewer Max46:**

> mappestruktur er tatt med i readme-filen som gjør det lettere for meg å hoppe inn i prosjektet. dere har også klart å holde prosjektmappa relativt ryddig med tanke på at alle filer er plassert logisk i mappa og med god navngiving. mappestrukturen følger også best practice for react prosjekter

<a id="kodekvalitet-felix"></a>
**Reviewer Felix:**

> Frontenden er godt organisert og delt inn i mange hensiktsmessige mapper sånn som components, hooks og pages. Dette viser god forståelse av React-konvensjoner. Ikke kommenter ut kode som dere ikke bruker lengre og slett det heller. Hvis dere ønsker å gjenopprette det dere jernet kan dere gå gjennom git-loggen. Dette holder kodebasen ryddigere og mer vedlikeholdbar.
> 
> Resolvers.ts-filen i backenden er veldig lang og uoversiktlig, og jeg ville delt den opp i flere filer basert på domenefunksjonalitet. SQL-spørringene kunne også vært i egne filer og funksjoner som man kan bruke i resolvers-filen. På den måten skiller man mer på "responsibility" og følger Single Responsibility Principle bedre fra clean code.

<a id="kodekvalitet-val"></a>
**Reviewer Val:**

> Prosjektet er delt opp i en frontend og backend mappe. Frontend er velorganisert i mapper, som gjør det lett å finne de riktige filene og gjenbruke funksjonalitet.
> 
> Backend kunne gjerne også vært sortert i mapper, men med tanke på at det er mye ferre filer enn i frontend er det forståelig slik filstrukturen er nå.
> 
> Navngivning følger for det meste gode konvensjoner som PascalCase for komponenter og camelCase for hooks og hjelpefunksjoner.
> 
> Det er god bruk av komponenter, så fortsett å gjøre de små og entydige, og samtidig bruk sterke TypeScript typer for props/states.

<a id="kodekvalitet-wade"></a>
**Reviewer Wade:**

> Kodebasen ser generelt veldig bra ut og er godt organisert. Gruppen har egne mapper for hooks, utils, styles \(css\) og komponenter. Det jeg ikke ser er en egen "types" mappe for type-filer. I TripCard er det for eksempel en god del typer som kunne blitt gjort om til egne filer slik at selve komponenten kunne bli mindre og mer leselig. Ellers er det som regel brukt props typer for spesifikke komponenter hvor det da går fint. Mange av page filene er relativt korte takket være god bruk av komponenter som tyder på at gruppen har gjort en god jobb med modularisering av prosjektet.

<a id="kodekvalitet-max30"></a>
**Reviewer Max30:**

> Det som er bra: 
> - Prosjektet er godt organisert med tydelig oppdeling mellom frontend og backend, noe som gir en ryddig struktur og gjør det enkelt å navigere i koden.
> - I frontend er filene plassert logisk i mapper som components, hooks, graphql og styles, i tråd med beste praksis for React-prosjekter.
> - Komponentene er funksjonelle, oversiktlige og godt skrevet, med tydelig bruk av props og React-hooks \(useState, useEffect, useMemo\).
> - Gjenbrukbare komponenter som Filters, TripCard og Pagination viser god forståelse for modularitet.
> -Koden har konsistent og lesbar navngivning på variabler og funksjoner, og bruker engelske navn som gir klar mening.
> -Backend-oppsettet med dotenv, pg og Apollo viser forståelse for sikkerhet og riktig bruk av miljøvariabler.
> - Gruppen bruker ESLint med et moderne og riktig oppsett for React og TypeScript, noe som viser god forståelse for kodekvalitet og beste praksis.
> 
> Forbedringspotensial:
> - Enkelte komponenter, som Filters.tsx, kunne med fordel vært delt opp i mindre komponenter \(for eksempel SearchBar, FilterSelect, FilterActions\) for bedre oversikt og enklere testing.
> - Dere kan legge til Prettier for automatisk og konsekvent formatering av koden.
> - README-filen mangler teknisk dokumentasjon om prosjektstruktur og brukte biblioteker. Dette bør legges til for å gjøre prosjektet enklere å forstå for nye utviklere.

---


---

**Takk for at du leste tilbakemeldingene!**
Husk å fylle ut [https://nettskjema.no/a/565641]!
