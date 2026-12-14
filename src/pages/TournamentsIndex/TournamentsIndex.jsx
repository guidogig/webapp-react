import "./TournamentsIndex.css";
import { useEffect, useState } from "react";
import axios from "axios";
import { TournamentCard } from "./TournamentCard.jsx";

export const TournamentsIndex = () => {
  const [tournaments, setTournaments] = useState([]);
  useEffect(() => {
    console.log("tournaments index effect");
    axios
      .get("/mtgapi/tournaments/")
      .then(res => setTournaments(res.data))
      .catch(err => console.error("tournaments:", err));
  }, []);
  return (
    <div className="tournament-index container">
      <h1>Tornei Lega</h1>
      <p className="subtitle">Tutti i tornei:</p>
      <div className="tournaments-grid">
        {tournaments.map(tournament => (
          <TournamentCard key={tournament.id} tournament={tournament} />
        ))}
      </div>
    </div>
  );
};
