import "./TournamentsIndex.css";
import axios from "axios";
import { useEffect, useState } from "react";
import { TournamentCard } from "./TournamentCard.jsx";
import { Loader } from "../../components/Loader.jsx";
import { useGlobal } from "../../GlobalContext.jsx";

export const TournamentsIndex = () => {
  const global = useGlobal();
  const [tournaments, setTournaments] = useState(null);
  useEffect(() => {
    global.loading();
    axios
      .get("/mtgapi/tournaments/")
      .then(res => {
        global.success(res.data);
        setTournaments(res.data);
      })
      .catch(err => {
        global.error(err);
        console.error("tournaments:", err);
      });
  }, []);
  return (
    <div className="tournament-index container">
      <h1>Tornei Lega</h1>
      <p className="subtitle">Tutti i tornei:</p>

      {tournaments == null ?
        <div className="loader-container">
          <Loader />
        </div>
      : <div className="tournaments-grid">
          {tournaments.map(tournament => (
            <TournamentCard key={tournament.id} tournament={tournament} />
          ))}
        </div>
      }
    </div>
  );
};
