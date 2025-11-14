import { defineConfig } from "cypress";

export default defineConfig({
  e2e: {
    baseUrl: "http://it2810-27.idi.ntnu.no/project2/",
    specPattern: "cypress/e2e/**/*.cy.{js,jsx,ts,tsx}",
    supportFile: "cypress/support/e2e.ts",
  },
});
