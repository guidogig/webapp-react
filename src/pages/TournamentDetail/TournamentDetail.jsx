import "./TournamentDetail.css";
import { TournamentCard } from "./TournamentCard.jsx";
import { TournamentTable } from "./TournamentTable.jsx";
import { RegistrationForm } from "./RegistrationForm.jsx";
import { useEffect, useState } from "react";
import { useParams } from "react-router";
import axios from "axios";

export const TournamentDetail = () => {
  const { id } = useParams();
  const [tournament, setTournament] = useState(null);

  const loadTournament = () => {
    axios
      .get(`/mtgapi/tournaments/${id}`)
      .then(res => setTournament(res.data))
      .catch(err => console.error("tournament:", err));
  };
  useEffect(loadTournament, [id]);

  return (
    <div className="tournament-detail container">
      {tournament && <TournamentCard tournament={tournament} />}
      {tournament && <TournamentTable tournament={tournament} />}
      <RegistrationForm tournament_id={id} onRegistrationSuccess={loadTournament} />
    </div>
  );
};
