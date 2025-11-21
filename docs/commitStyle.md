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
* Rundt 72 tegn per linje
## footer
* Co-Author
* Burde ha en linje per punkt i footer.

## skrive commit
* `git commit -m"header" -m"body" -m"footer"
* `git commit -m" header" -m"para1" -m"para2" -m"footer"` hvis du legger til flere `-m""` vil det fungere som forskjellige avsnitt.

## commitet med uhell?
* Rulle tilbake med ny “revert”-commit (trygt etter push): `git revert <commit-sha>`
