import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import "./styles/global.css";
import { ApolloProvider } from "@apollo/client/react";
import { apolloClient } from "./lib/apolloClient.ts";
import { BrowserRouter} from "react-router-dom";

import AppRoutes from "./components/common/AppRoutes.tsx";

/* const router = createBrowserRouter(
  [
    { path: "/", element: <HomePage />, errorElement: <ErrorPage /> },
    { path: "/user", element: <UserPage />, errorElement: <ErrorPage /> },
    { path: "/auth", element: <AuthPage />, errorElement: <ErrorPage /> },
    { path: "/tur/:id", element: <TripPage />, errorElement: <ErrorPage /> },
    {
      path: "/favoritter",
      element: <FavouritePage />,
      errorElement: <ErrorPage />,
    },
    { path: "/om", element: <AboutPage />, errorElement: <ErrorPage /> },
    { path: "/liste", element: <ListPage />, errorElement: <ErrorPage /> },
    { path: "*", element: <ErrorPage statusCode={404} /> },
  ],
  { basename: "/project2" }
); */

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ApolloProvider client={apolloClient}>
      <BrowserRouter basename="/project2">
        <AppRoutes />
      </BrowserRouter>
    </ApolloProvider>
  </StrictMode>
);
