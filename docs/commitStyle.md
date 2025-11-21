# Hvordan bruke Commit

Basert på: [conventional commits](https://www.conventionalcommits.org/en/v1.0.0/)

## header

* Format: `type(scope): kort beskrivelse`
* Beskriv hva commiten gjør, `legg til, fiks, oppdater`
* Vanlige type: `feat`, `fix`, `refactor`, `docs`, `test`, `style`
* `scope`: valgfritt kan være `auth`, `api`, `ui`
* Burde ikke være mer en 50 tegn.

## body

* Forklar hva og hvorfor
* Rundt 72 tegn per linje

## footer

* Co-Author
* Burde ha en linje per punkt i footer.

## skrive commit

* `git commit -m"header" -m"body" -m"footer"
* `git commit -m" header" -m"para1" -m"para2" -m"footer"` hvis du legger til flere `-m""` vil det fungere som forskjellige avsnitt.

## commitet med uhell?

* Rulle tilbake med ny “revert”-commit (trygt etter push): `git revert <commit-sha>`

### Utviklingsverktøy

Vi har gjennom hele utviklingsprosessen brukt denne commitstilen for å enkelt kunne ha oversikt over implementerte endringer. Dette har gjort det lettere å gå tilbake for å finne ut nøyaktig hvor en feil har skjedd.

#### Branching

Vi har benyttet oss av metoden early-branching. Denne metoden går ut på at man lager nye branches ofte, for så å commite endringer hyppig. Kombinert med at hvert issue har en egen branch, har dette sørget for en systematisk utviklinsprosess. Vi har benyttet oss av en develop branch, som vi hele tiden har pushet ferdige endringer til. Dette har hjulpet oss med å holde main stabil.

#### Pull requests og code review

Gjennom hele utviklingsprosessen har vi brukt pull requests og code review for å kontrollere og kvalitetssikre hverandre sitt arbeid. Dette har hjulpet oss med å unngå pushing til feil branches.
