import "./TournamentSize.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export const TournamentSize = tournament => (
  <div className="tournament-size">
    <FontAwesomeIcon icon="fa-solid fa-star" />
    {Array.from({ length: 5 }, (_, i) => (i < tournament.max_players ? 1 : 0))}
  </div>
);
