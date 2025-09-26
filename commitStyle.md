# Hvordan bruke Commit:
Basert på: [conventional commits](https://www.conventionalcommits.org/en/v1.0.0/)
## header
* Format: `type(scope): kort beskrivelse`
* Beskriv hva commiten gjør, `legg til, fiks, oppdater`
* Vanlige type: `feat`, `fix`, `refactor`, `docs`, `test`, `style`
* `scope`: valgfritt kan være `auth`, `api`, `ui`
* Burde ikke være mer en 50 tegn.
## body
* Forklar hva og hvorfor
* Beskriv kontekst, begrensninger og sideeffekter
* Rundt 72 tegn per linje
## footer
* Author og Co-Author
* Metadata
    * `closes #123` lukker issue #123
* Burde ha en linje per punkt i footer.

## skrive commit
* `git commit -m"header" -m"body" -m"footer"
* `git commit -m" header" -m"para1" -m"para2" -m"footer"` hvis du legger til flere `-m""` vil det fungere som forskjellige avsnitt.
* Ikke avslutt med et punktum

## commited med uhell?
* Rulle tilbake med nye “revert”-commit (trygt etter push): `git revert <commit-sha>`
