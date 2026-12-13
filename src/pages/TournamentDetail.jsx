import { Link, useParams } from "react-router";

export const TournamentDetail = () => {
  const { id } = useParams();
  return (
    <div className="tournament-detail">
      <p>{`Id torneo: ${id}`}</p>
    </div>
  );
};
