import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import "./styles/global.css";
import { ApolloProvider } from "@apollo/client/react";
import { apolloClient } from "./lib/apolloClient.ts";
import { BrowserRouter } from "react-router-dom";
import { LocationsProvider } from "./context/LocationsContext";
import AppRoutes from "./components/links/AppRoutes.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ApolloProvider client={apolloClient}>
      <BrowserRouter basename="/project2">
        <LocationsProvider>
          <AppRoutes />
        </LocationsProvider>
      </BrowserRouter>
    </ApolloProvider>
  </StrictMode>
);
