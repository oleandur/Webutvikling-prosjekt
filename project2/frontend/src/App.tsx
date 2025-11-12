import "./App.css";
import "./styles/global.css";

import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import TripPage from "./pages/TripPage";
import FavouritePage from "./pages/FavouritePage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/tur/:id" element={<TripPage />} />
        <Route path="/favoritter" element={<FavouritePage />} />
      </Routes>
    </BrowserRouter>
  );
}
