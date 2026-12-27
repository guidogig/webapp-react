import "./TournamentDetail.css";
import { TournamentCard } from "./TournamentCard.jsx";
import { TournamentTable } from "./TournamentTable.jsx";
import { RegistrationForm } from "./RegistrationForm.jsx";
import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { useGlobal } from "../../GlobalContext.jsx";
import axios from "axios";

export const TournamentDetail = () => {
  const { id } = useParams();
  const { loader, breadcrumb, toast } = useGlobal();
  const [tournament, setTournament] = useState(null);

  const loadTournament = registrationPublished => {
    loader.loading();
    if (Number.isNaN(Number(id))) {
      loader.error("page not found");
      return;
    }

    axios
      .get(`/mtgapi/tournaments/${id}`)
      .then(res => {
        loader.success();
        setTournament(res.data);
        breadcrumb.tournament(res.data.name);
        if (registrationPublished) {
          toast.raise("Registrazione completata");
        }
      })
      .catch(err => {
        const isNotFound = err.status === 404;
        const message = isNotFound ? "404 tournament not found" : "error fetching tournament data";
        loader.error(message);
        console.log(err);
      });
  };

  useEffect(() => loadTournament(false), [id]);

  if (loader.state.step !== "idle") return null;

  return (
    <div className="tournament-detail container">
      {tournament && <TournamentCard tournament={tournament} />}
      {tournament && <TournamentTable tournament={tournament} />}
      <RegistrationForm tournament_id={id} onRegistrationSuccess={() => loadTournament(true)} />
    </div>
  );
};
