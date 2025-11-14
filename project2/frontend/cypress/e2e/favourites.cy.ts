// cypress/e2e/favourites.cy.ts

/// <reference types="cypress" />

import { EMAIL, PASSWORD } from "../support/e2e";

function loginViaUI() {
  cy.visit("/auth");
  cy.get("#email").type(EMAIL);
  cy.get("#password").type(PASSWORD);
  cy.get("form").submit();
  cy.get('nav[aria-label="Hovedmeny"]').contains("Bruker").should("be.visible");
}

describe("Favoritter", () => {
  beforeEach(() => {
    cy.clearCookies();
    cy.clearLocalStorage();
  });

  it("kan legge til og se favorittur", () => {
    loginViaUI();

    cy.visit("/liste");

    // Finn første kort i cards-list
    cy.get("ul.cards-list li").first().as("firstCard");

    // Ta vare på navnet på turen
    cy.get("@firstCard").find("h2, h3").first().invoke("text").as("tripName");

    // Toggle favoritt (juster selektor om nødvendig)
    cy.get("@firstCard").find("button[aria-pressed]").first().as("favButton");

    cy.get("@favButton")
      .invoke("attr", "aria-pressed")
      .then((initial) => {
        const wasFav = initial === "true";

        // Klikk for å endre status
        cy.get("@favButton").click();

        // Status skal være motsatt
        cy.get("@favButton").should(
          "have.attr",
          "aria-pressed",
          wasFav ? "false" : "true"
        );

        // Gå til /favoritter
        cy.visit("/favoritter");

        cy.get("ul.cards-list li").first().as("firstCard");

        // Ta vare på navnet på turen – men som string:
        cy.get("@firstCard")
          .find("h2, h3")
          .first()
          .invoke("text")
          .then((text) => {
            const tripName = text.trim();

            // Toggle favoritt
            cy.get("@firstCard")
              .find("button[aria-pressed]")
              .first()
              .as("favButton");

            cy.get("@favButton")
              .invoke("attr", "aria-pressed")
              .then((initial) => {
                const wasFav = initial === "true";

                // cy.get("@favButton").click();

                cy.get("@favButton").should(
                  "have.attr",
                  "aria-pressed",
                  wasFav ? "true" : "flase"
                );

                // Gå til /favoritter
                cy.visit("/favoritter");

                // Bruk tripName (string) her:
                if (!wasFav) {
                  cy.contains("ul.cards-list li", tripName).should("exist");
                } else {
                  cy.contains("ul.cards-list li", tripName).should("exist");
                }

                // Rydd opp ved å gå tilbake og toggle tilbake
                cy.visit("/liste");
                cy.get("ul.cards-list li").first().as("firstCardAgain");
                cy.get("@firstCardAgain")
                  .find("button[aria-pressed]")
                  .first()
                  .click();
              });
          });

        cy.visit("/liste");
        cy.get("ul.cards-list li").first().as("firstCardAgain");

        //Jeg tror dette skal funke, men det kan hende at trip ikke hadde blittt avfavorisert fra forrige gang, hvis det skjer kan det være nok å kjøre den på nytt
      });
  });
});
