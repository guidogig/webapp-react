import "./App.css";
import { Routes, Route } from "react-router";
import { TournamentsIndex } from "./pages/TournamentsIndex";
import { TournamentDetail } from "./pages/TournamentDetail";
import { Layout } from "./layout/Layout";

export const App = () => (
  <Routes>
    <Route element={<Layout />}>
      <Route index element={<TournamentsIndex />} />
      <Route path="/detail" element={<TournamentDetail />} />
    </Route>
  </Routes>
);
