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
  const { loader, breadcrumb } = useGlobal();
  const [tournament, setTournament] = useState(null);

  const loadTournament = () => {
    loader.loading();

    axios
      .get(`/mtgapi/tournaments/${id}`)
      .then(res => {
        loader.success();
        setTournament(res.data);
        breadcrumb.tournament(res.data.name);
      })
      .catch(err => {
        const message = "error fetching tournament data";
        loader.error(message);
        console.error(message, err);
      });
  };

  useEffect(loadTournament, [id]);

  if (loader.state.step !== "idle") return null;

  return (
    <div className="tournament-detail container">
      {tournament && <TournamentCard tournament={tournament} />}
      {tournament && <TournamentTable tournament={tournament} />}
      <RegistrationForm tournament_id={id} onRegistrationSuccess={loadTournament} />
    </div>
  );
};
