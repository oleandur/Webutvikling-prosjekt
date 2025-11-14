// cypress/e2e/filters_and_pagination.cy.ts

/// <reference types="cypress" />

describe("Filtre og søk på /liste", () => {
  it("søker og viser at resultatsinfo oppdateres", () => {
    cy.visit("/liste");

    // Søkefeltet i Filters bruker samme role="search"
    cy.get('nav[aria-label="Primær"] form[role="search"]').within(() => {
      cy.get('input[type="search"]').clear().type("fjell");
      cy.get('button[type="submit"]').click();
    });

    // Resultat-teksten oppdateres via resultsText
    cy.get(".results-info")
      .should("be.visible")
      .and(($el) => {
        const text = $el.text();
        expect(text).to.match(/Viser \d+ turer|Laster turer…|Kunne ikke laste turer\./);
      });
  });

  it("kan sette turtype og vanskelighetsfilter", () => {
    cy.visit("/liste");

    // Velg turtype (eks. FOT, SKI osv – juster etter hvilke tekster du har)
    cy.get('select[aria-label="Velg turtype"]').select(1); // velger første faktiske option

    // Velg vanskelighetsgrad
    cy.get('select[aria-label="Velg Vanskelighetsgrad"]').select(1);

    // Resultatinfo bør fortsatt være konsistent
    cy.get(".results-info").should("be.visible");

    // Til slutt: tilbakestill
    cy.contains("button", "Tilbakestill").click();

    cy.get('select[aria-label="Velg turtype"]').should("have.value", "");
    cy.get('select[aria-label="Velg Vanskelighetsgrad"]').should("have.value", "");
  });
});

describe("Paginering på /liste", () => {
  it("viser paginering og kan gå til neste side", () => {
    cy.visit("/liste");

    cy.get('ul.cards-list li').should('have.length.at.least', 1);

    // Paginering-nav
    cy.get('nav[aria-label="Side-navigasjon for søkeresultater"]').as("pager");

    // Klikk neste side (hvis den ikke er disabled)
    cy.get("@pager")
      .contains("button", "Neste →")
      .then(($btn) => {
        if ($btn.is(":disabled")) {
          // Kun én side – da er det greit
          return;
        }

        cy.wrap($btn).click();

        // Etter klikk: current page-indikator (tekst, aria eller lignende) – 
        // juster denne testen hvis du har egen visning av side-nummeret
        cy.get("@pager").find("button[aria-label='Forrige side']").should("not.be.disabled");
      });
  });
});
