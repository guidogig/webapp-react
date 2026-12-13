import "./TournamentsIndex.css";
import { useEffect, useState } from "react";
import { Link } from "react-router";
import axios from "axios";

const TournamentCard = props => (
  <div className="tournament-card">
    <img src={props.tournament.cover_image} alt="tournament_cover_image" />
    <div className="name">{props.tournament.name}</div>
    <div className="format">{props.tournament.format}</div>
    <div className="date-label">{props.tournament.starts_at}</div>
    <div className="time-label">{props.tournament.starts_at}</div>
  </div>
);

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
