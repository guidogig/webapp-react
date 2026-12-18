import "./TournamentDetail.css";
import { TournamentCard } from "./TournamentCard.jsx";
import { TournamentTable } from "./TournamentTable.jsx";
import { useEffect, useState } from "react";
import { useParams } from "react-router";
import axios from "axios";

export const TournamentDetail = () => {
  const { id } = useParams();

  const [tournament, setTournament] = useState(null);
  useEffect(() => {
    axios
      .get(`/mtgapi/tournaments/${id}`)
      .then(res => setTournament(res.data))
      .catch(err => console.error("tournament:", err));
  }, [id]);

  return (
    <div className="tournament-detail container">
      {tournament && <TournamentCard tournament={tournament} />}
      {tournament && <TournamentTable tournament={tournament} />}
    </div>
  );
};
