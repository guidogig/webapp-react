import "./TournamentsIndex.css";
import axios from "axios";
import { useEffect, useState } from "react";
import { TournamentCard } from "./TournamentCard.jsx";
import { useGlobal } from "../../GlobalContext.jsx";

export const TournamentsIndex = () => {
  const global = useGlobal();
  const [tournaments, setTournaments] = useState(null);
  useEffect(() => {
    global.loading();

    axios
      .get("/mtgapi/tournaments/")
      .then(res => {
        global.success();
        setTournaments(res.data);
      })
      .catch(err => {
        const msg = "loading tournaments failed";
        global.error(msg);
        console.error(msg, err);
      });
  }, []);

  if (global.state.step !== "idle") return null;

  return (
    <div className="tournament-index container">
      <h1>Tornei Lega</h1>
      <p className="subtitle">Tutti i tornei:</p>

      <div className="tournaments-grid">
        {tournaments && tournaments.map(tournament => <TournamentCard key={tournament.id} tournament={tournament} />)}
      </div>
    </div>
  );
};
