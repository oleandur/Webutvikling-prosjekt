// cypress/e2e/auth.cy.ts
/// <reference types="cypress" />

const EMAIL = "din-testbruker@eksempel.no";
const PASSWORD = "dittPassord123";

describe("Registrering – validering", () => {
  it("viser feilmelding når passord ikke matcher", () => {
    cy.visit("/auth?mode=register");

    cy.get("#email").type("ny-bruker@eksempel.no");
    cy.get("#displayName").type("Ny Bruker");
    cy.get("#password").type("hemmelig123");
    cy.get("#confirm").type("noe-annet");

    cy.get("form").submit();

    // AuthForm viser formError med role="alert"
    cy.get('[role="alert"]').should("be.visible");
  });
});

describe("Innlogging – navbar endrer seg", () => {
  beforeEach(() => {
    cy.clearCookies();
    cy.clearLocalStorage();
  });

  it("logger inn og viser 'Bruker' i menyen", () => {
    // Før innlogging: 'Logg inn' i hovedmenyen
    cy.visit("/");
    cy.get('nav[aria-label="Hovedmeny"]')
      .contains("Logg inn")
      .should("be.visible");

    // Gå til innlogging
    cy.visit("/auth?mode=login");

    cy.get("#email").type(EMAIL);
    cy.get("#password").type(PASSWORD);
    cy.get("form").submit();

    // Etter innlogging: navbar skal nå vise 'Bruker'
    cy.get('nav[aria-label="Hovedmeny"]', { timeout: 10000 })
      .contains("Bruker")
      .should("be.visible");
  });
});
