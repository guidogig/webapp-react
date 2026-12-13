import "./TournamentsIndex.css";
import { useEffect, useState } from "react";
import { Link } from "react-router";
import axios from "axios";
import { getDateTime } from "../utils/getDateTime.js";

const TournamentCard = props => {
  const { date, time } = getDateTime(props.tournament.starts_at);
  return (
    <div className="tournament-card">
      <div className="cover">
        <img src={`/mtgapi/covers/${props.tournament.cover_image}`} alt="tournament_cover_image" />
      </div>
      <p className="name">{props.tournament.name}</p>
      <p className="format">Formato: {props.tournament.format}</p>
      <p className="date-label">{date}</p>
      <p className="time-label">{time}</p>
      <div className="detail">
        <Link to={`/${props.tournament.id}`}>Dettagli</Link>
      </div>
    </div>
  );
};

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
