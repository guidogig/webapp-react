import "./TournamentDetail.css";
import { TournamentCard } from "./TournamentCard.jsx";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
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
      <table className="registrations-table">
        <thead>
          <tr>
            <th scope="col">Posizione</th>
            <th scope="col">Giocatore</th>
            <th scope="col">Punteggio</th>
            <th scope="col">Wins</th>
            <th scope="col">Losses</th>
            <th scope="col">Draws</th>
          </tr>
        </thead>
        <tbody>
          {tournament &&
            tournament.registrations.map(registration => (
              <tr key={registration.registration_id}>
                <td>{registration.ranking}</td>
                <td>{`${registration.name} ${registration.surname}`}</td>
                <td>{registration.wins * 3 + registration.draws}</td>
                <td>{registration.wins}</td>
                <td>{registration.losses}</td>
                <td>{registration.draws}</td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
};
