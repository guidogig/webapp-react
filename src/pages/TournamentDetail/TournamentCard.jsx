import "./TournamentCard.css";
import { Link } from "react-router";
import { getDateTime } from "../../utils/getDateTime.js";

export const TournamentCard = props => {
  const { date, time } = getDateTime(props.tournament.starts_at);
  return (
    <div className="tournament-card">
      <div className="cover">
        <img src={`/mtgapi/covers/${props.tournament.cover_image}`} alt="tournament_cover_image" />
      </div>
      <div className="info">
        <p className="name">{`${props.tournament.name} (${props.tournament.format})`}</p>
        <p className="location">{`${props.tournament.location}`}</p>
        <p className="starts-at">{`${date} - Ore ${time}`}</p>
        <p className="players-total">{`Iscritti: ${props.tournament.registrations.length}`}</p>
        <p className="description">{props.tournament.description}</p>
      </div>
    </div>
  );
};
