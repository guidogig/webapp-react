import "./TournamentDetail.css";
import { TournamentCard } from "./TournamentCard.jsx";
import { TournamentTable } from "./TournamentTable.jsx";
import { RegistrationForm } from "./RegistrationForm.jsx";
import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { useGlobal } from "../../GlobalContext.jsx";
import axios from "axios";

export const TournamentDetail = () => {
  const { id } = useParams();
  const global = useGlobal();
  const [tournament, setTournament] = useState(null);

  const loadTournament = () => {
    global.loading();

    axios
      .get(`/mtgapi/tournaments/${id}`)
      .then(res => {
        global.success();
        setTournament(res.data);
      })
      .catch(err => {
        const message = "error fetching tournament data";
        global.error(message);
        console.error(message, err);
      });
  };

  useEffect(loadTournament, [id]);

  if (global.state.step !== "idle") return null;

  return (
    <div className="tournament-detail container">
      {tournament && <TournamentCard tournament={tournament} />}
      {tournament && <TournamentTable tournament={tournament} />}
      <RegistrationForm tournament_id={id} onRegistrationSuccess={loadTournament} />
    </div>
  );
};
