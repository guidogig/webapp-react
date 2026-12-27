import { useEffect, useState } from "react";
import "./RegistrationForm.css";
import axios from "axios";
import { useParams } from "react-router";
import { useGlobal } from "../../GlobalContext";

const formInit = {
  player_id: "",
  ranking: null,
  wins: 0,
  losses: 0,
  draws: 0,
};

export const RegistrationForm = props => {
  /* l'id del torneo lo otteniamo destrutturando l'oggetto che esce da useParams(), stessa cosa di:
  const params = useParams()
  const tournament_id = params.id */
  const { loader } = useGlobal();
  const { id: tournament_id } = useParams();
  const [players, setPlayers] = useState([]);
  useEffect(() => {
    axios
      .get("/mtgapi/tournaments/players-list")
      .then(res => setPlayers(res.data))
      .catch(err => console.error("players:", err));
  }, []);

  const [state, setState] = useState(formInit);

  const handleSubmit = e => {
    e.preventDefault();
    loader.loading();
    const stringRanking = state.ranking;
    const rankingValue = stringRanking === "" || stringRanking === null ? null : Number(stringRanking);

    const registration = {
      tournament_id: Number(tournament_id),
      player_id: Number(state.player_id),
      ranking: rankingValue === 0 ? null : rankingValue,
      wins: Number(state.wins),
      losses: Number(state.losses),
      draws: Number(state.draws),
    };

    axios
      .post(`/mtgapi/tournaments/${tournament_id}/registration`, registration)
      .then(res => {
        setState(formInit);
        props.onRegistrationSuccess();
      })
      .catch(err => console.log(err));
  };

  const handleChange = e => {
    setState(state => ({
      ...state,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <div className="registration-form">
      <h3>Nuova registrazione:</h3>

      <form onSubmit={handleSubmit}>
        <input type="number" name="tournament_id" value={tournament_id} hidden={true} readOnly />

        <label>
          Giocatore:
          <select name="player_id" id="player_id" value={state.player_id} required onChange={handleChange}>
            <option value=""></option>
            {players.map(player => (
              <option value={player.id} key={player.id}>
                {player.name_surname}
              </option>
            ))}
          </select>
        </label>
        <label>
          Posizione:
          <input type="number" name="ranking" value={state.ranking ?? ""} min={0} onChange={handleChange} />
        </label>
        <label>
          Vittorie:
          <input type="number" name="wins" value={state.wins} min={0} onChange={handleChange} />
        </label>
        <label>
          Sconfitte:
          <input type="number" name="losses" value={state.losses} min={0} onChange={handleChange} />
        </label>
        <label>
          Pareggi
          <input type="number" name="draws" value={state.draws} min={0} onChange={handleChange} />
        </label>

        <div className="submit-wrapper">
          <button type="submit">Daje</button>
        </div>
      </form>
    </div>
  );
};
