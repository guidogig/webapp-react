import { useEffect } from "react";
import { Link } from "react-router";
import axios from "axios";

export const TournamentsIndex = () => {
  useEffect(() => {
    console.log("tournaments index effect");
    axios
      .get("http://localhost:3000/tournaments/")
      .then(res => console.log("tournaments:", res.data))
      .catch(err => console.error("tournaments:", err));
  }, []);
  return (
    <div className="tournament-index">
      <Link to="/detail">Detail</Link>
    </div>
  );
};
