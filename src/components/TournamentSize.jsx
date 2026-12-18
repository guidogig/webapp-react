import "./TournamentSize.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const thresholds = [8, 16, 32, 64, 128];

/* TODO: fare il calcolo sugli iscritti effettivi, non sulla capienza del torneo */
export const TournamentSize = ({ tournament }) => (
  <div className="tournament-size">
    <span>Max {tournament.max_players} players </span>
    {
      /* alternativa con Array.from() 
      {Array.from(thresholds, threshold =>
        tournament.max_players >= threshold ?
          <FontAwesomeIcon key={threshold} icon="fa-solid fa-star" />
        : <FontAwesomeIcon key={threshold} icon="fa-regular fa-star" />,
    )} */
      thresholds.map(threshold =>
        tournament.max_players >= threshold ?
          <FontAwesomeIcon key={threshold} icon="fa-solid fa-star" />
        : <FontAwesomeIcon key={threshold} icon="fa-regular fa-star" />,
      )
    }
  </div>
);
