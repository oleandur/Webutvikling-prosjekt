import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import "./index.css";
import "./styles/global.css";

import HomePage from "./pages/HomePage";
import TripPage from "./pages/TripPage";
import ErrorPage from "./pages/ErrorPage";

const router = createBrowserRouter(
  [
    { path: "/", element: <HomePage />, errorElement: <ErrorPage /> },
    { path: "/tur/:id", element: <TripPage />, errorElement: <ErrorPage /> },
    { path: "*", element: <ErrorPage statusCode={404} /> },
  ],
  { basename: "/project2" } // 👈 viktig
);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);