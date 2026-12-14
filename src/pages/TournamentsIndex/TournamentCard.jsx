import "./TournamentCard.css";
import { Link } from "react-router";
import { getDateTime } from "../../utils/getDateTime.js";

export const TournamentCard = props => {
  const { date, time } = getDateTime(props.tournament.starts_at);
  return (
    <Link to={`/tournaments/${props.tournament.id}`}>
      <div className="tournament-card">
        <div className="cover">
          <img src={`/mtgapi/covers/${props.tournament.cover_image}`} alt="tournament_cover_image" />
        </div>
        <p className="name">{props.tournament.name}</p>
        <p className="format">{props.tournament.format}</p>
        <p className="date-label">{date}</p>
        <p className="time-label">{time}</p>
      </div>
    </Link>
  );
};
