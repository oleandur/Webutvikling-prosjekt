import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import "./styles/global.css";
import { ApolloProvider } from "@apollo/client/react";
import { apolloClient } from "./lib/apolloClient.ts";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import HomePage from "./pages/HomePage";
import TripPage from "./pages/TripPage";
import ErrorPage from "./pages/ErrorPage";
import AboutPage from "./pages/AboutPage.tsx";
import AuthPage from "./pages/AuthPage.tsx";

import UserPage from "./pages/UserPage.tsx";
import FavouritePage from "./pages/FavouritePage.tsx";
import ListPage from "./pages/ListPage.tsx";

const router = createBrowserRouter(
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
);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ApolloProvider client={apolloClient}>
      <RouterProvider router={router} />
    </ApolloProvider>
  </StrictMode>
);
