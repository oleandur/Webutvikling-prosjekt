// cypress/e2e/pages.cy.ts

/// <reference types="cypress" />

import { EMAIL, PASSWORD } from "../support/e2e";

describe("HomePage (/)", () => {
  it("viser hero og søkefelt", () => {
    cy.visit("/");

    // Brand/navnet på siden
    cy.contains("Ut på tur!").should("be.visible");

    // Hero-tekst
    cy.contains("h1", "Finn din tur").should("be.visible");
    cy.contains("Finn turer i hele Norge").should("be.visible");

    // Søkefeltet fra SearchBar
    cy.get('form[role="search"]').should("exist");
    cy.get('form[role="search"] input[type="search"]').should("be.visible");
  });

  it("søker og navigerer til /liste med ?q=", () => {
    cy.visit("/");

    cy.get('form[role="search"]').within(() => {
      cy.get('input[type="search"]').type("Rondane");
      cy.get('button[type="submit"]').click();
    });

    cy.url().should("match", /\/liste(\?|$)/);
    cy.location("search").should("contain", "q=Rondane");
  });
});

describe("ListPage (/liste)", () => {
  it("viser turliste med filtersnitt", () => {
    cy.visit("/liste");

    // Overskrift hentet fra ListPage
    cy.contains("h1", "Turer").should("be.visible");
    cy.contains("p.subtitle", "Søk og filtrer blant alle våre turer!").should(
      "be.visible"
    );

    // Resultat-tekst (fra resultsText)
    cy.contains(/Viser \d+ turer|Laster turer…|Kunne ikke laste turer\./);

    // Liste med turer når data finnes
    // (forutsetter at backend gir minst én tur)
    cy.get("main#main").within(() => {
      cy.get("ul.cards-list")
        .find("li")
        .its("length")
        .should("be.greaterThan", 0);
    });
  });

  it("navigerer til en turdetalj-side når man klikker på et kort", () => {
    cy.visit("/liste");

    // Forutsetter at TripCard har en <a> til /tur/:id inne i cards-list
    cy.get("ul.cards-list a").first().click();

    cy.url().should("match", /\/tur\/[^/]+$/);
  });
});

describe("TripPage (/tur/:id)", () => {
  it("viser innhold for en gitt tur (via liste → detalj)", () => {
    // Start fra liste og klikk på første tur
    cy.visit("/liste");

    cy.get("ul.cards-list a").first().click();

    // Nå står vi på /tur/:id
    cy.url().should("include", "/tur/");

    // Tittel på turen
    cy.get("section.turnavn h1")
      .should("be.visible")
      .and(($h1) => {
        expect($h1.text().trim().length).to.be.greaterThan(0);
      });

    // Seksjon "Om turen"
    cy.contains("h2", "Om turen").should("be.visible");

    // Knapp "Tilbake" og lenke til flere turer
    cy.contains("button", "Tilbake").should("be.visible");
    cy.contains("a", "Flere turer")
      .should("have.attr", "href")
      .and("include", "/liste");
  });
});

describe("AuthPage (/auth)", () => {
  it("viser innloggingsskjema med e-post og passord", () => {
    cy.visit("/auth");

    cy.get("input#email").should("be.visible");
    cy.get("input#password").should("be.visible");

    // Hjelpetekst under skjemaet
    cy.contains("Passord lagres som sikker hash").should("be.visible");
  });

  it("kan bytte til registreringsmodus med ekstra felter", () => {
    cy.visit("/auth");

    // Bytt til register (tekst og aria-label henger sammen i AuthForm)
    cy.contains("button", "Opprett bruker").click();

    cy.get("input#displayName").should("be.visible");
    cy.get("input#confirm").should("be.visible");
  });
});

describe("FavouritePage (/favoritter)", () => {
  it("viser melding om at man må logge inn (når ikke innlogget)", () => {
    cy.visit("/favoritter");

    cy.contains("h1", "Favoritter").should("be.visible");
    cy.contains("Se dine tur favoritter!").should("be.visible");

    cy.contains("Logg inn for å se dine favoritter fra databasen.").should(
      "be.visible"
    );

    cy.contains("a", "Logg inn").should("be.visible");
  });
});

describe("UserPage (/user)", () => {
  it("viser 'du må være innlogget' når man ikke er innlogget", () => {
    cy.visit("/user");

    cy.contains("h2", "Bruker").should("be.visible");
    cy.contains("Du må være innlogget for å se denne siden.").should(
      "be.visible"
    );

    cy.contains("a", "Logg inn")
      .should("have.attr", "href")
      .and("include", "/auth");
  });
});

describe("UserPage (/user)", () => {
  it("viser anvnet til brukeren når logget inn", () => {
    cy.visit("/auth");

    cy.get("#email").type(EMAIL);
    cy.get("#password").type(PASSWORD);
    cy.get("form").submit();

    cy.get('nav[aria-label="Hovedmeny"]')
      .find('a[href="/project2/user"]')
      .click();

    cy.contains("h2", "E2E Bruker").should("be.visible");
    cy.contains(EMAIL);

    cy.contains("button", "Vis mine omtaler");
  });
});

describe("AboutPage (/om)", () => {
  it("viser innhold om nettsiden", () => {
    cy.visit("/om");

    cy.contains("h1", "Om nettsiden").should("be.visible");
    cy.contains(
      "Denne applikasjonen lar deg utforske og finne turer i Norge."
    ).should("be.visible");

    // Innholdsmeny med ankere
    cy.get("nav.section-nav").within(() => {
      cy.contains("a", "Funksjoner").should("have.attr", "href", "#features");
      cy.contains("a", "Slik bruker du siden").should(
        "have.attr",
        "href",
        "#how-to"
      );
      cy.contains("a", "Teknologi og arkitektur").should(
        "have.attr",
        "href",
        "#tech-arch"
      );
      cy.contains("a", "FAQ").should("have.attr", "href", "#faq");
    });
  });
});

describe("ErrorPage (fallback / 404)", () => {
  it("viser LostDog404 når man går til en ukjent rute", () => {
    cy.visit("/noe-som-ikke-finnes", { failOnStatusCode: false });

    cy.contains("404 – Not Found?").should("be.visible");
    cy.contains(
      "Find the dog. You can only see a small area around you."
    ).should("be.visible");

    // Det skal være et canvas (maze)
    cy.get("canvas").should("exist");
  });
});
