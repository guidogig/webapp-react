import "./TournamentDetail.css";
import { TournamentCard } from "./TournamentCard.jsx";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import axios from "axios";

export const TournamentDetail = () => {
  const { id } = useParams();

  const [registrations, setRegistrations] = useState(null);
  useEffect(() => {
    axios
      .get(`/mtgapi/tournaments/${id}`)
      .then(res => setRegistrations(res.data))
      .catch(err => console.error("registrations:", err));
  }, [id]);

  return (
    <div className="tournament-detail container">
      {registrations && <TournamentCard registrations={registrations} />}
    </div>
  );
};
