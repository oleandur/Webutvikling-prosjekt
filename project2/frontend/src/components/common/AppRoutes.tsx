import { useLocation, Routes, Route } from "react-router-dom";
import { AnimatePresence } from "framer-motion";

import HomePage from "../../pages/HomePage";
import TripPage from "../../pages/TripPage";
import ErrorPage from "../../pages/ErrorPage";
import AboutPage from "../../pages/AboutPage";
import AuthPage from "../../pages/AuthPage";
import UserPage from "../../pages/UserPage";
import FavouritePage from "../../pages/FavouritePage";
import ListPage from "../../pages/ListPage";

export default function AppRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<HomePage />} />
        <Route path="/user" element={<UserPage />} />
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/tur/:id" element={<TripPage />} />
        <Route path="/favoritter" element={<FavouritePage />} />
        <Route path="/om" element={<AboutPage />} />
        <Route path="/liste" element={<ListPage />} />
        <Route path="*" element={<ErrorPage statusCode={404} />} />
      </Routes>
    </AnimatePresence>
  );
}