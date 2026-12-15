import "./TournamentCard.css";
import { Link } from "react-router";
import { getDateTime } from "../../utils/getDateTime.js";

export const TournamentCard = props => {
  const { date, time } = getDateTime(props.registrations.starts_at);
  return (
    <div className="tournament-card">
      <div className="cover">
        <img src={`/mtgapi/covers/${props.registrations.cover_image}`} alt="tournament_cover_image" />
      </div>
      <div className="info">
        <p className="name">{`${props.registrations.name} (${props.registrations.format})`}</p>
        <p className="location">{`${props.registrations.location}`}</p>
        <p className="starts-at">{`${date} - Ore ${time}`}</p>
        <p className="description">{props.registrations.description}</p>
      </div>
    </div>
  );
};
