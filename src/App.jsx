import "./App.css";
import { Routes, Route } from "react-router";
import { TournamentsIndex } from "./pages/TournamentsIndex/TournamentsIndex";
import { TournamentDetail } from "./pages/TournamentDetail/TournamentDetail";
import { Layout } from "./layout/Layout";

export const App = () => (
  <Routes>
    <Route path="/tournaments" element={<Layout />}>
      <Route index element={<TournamentsIndex />} />
      <Route path="/tournaments/:id" element={<TournamentDetail />} />
    </Route>
  </Routes>
);
