import "./TournamentTable.css";

export const TournamentTable = props => (
  <table className="tournament-table">
    <thead>
      <tr>
        <th scope="col">Posizione</th>
        <th scope="col">Giocatore</th>
        <th scope="col">Punteggio</th>
        <th scope="col">Wins</th>
        <th scope="col">Losses</th>
        <th scope="col">Draws</th>
      </tr>
    </thead>
    <tbody>
      {props.tournament &&
        props.tournament.registrations.map(registration => (
          <tr key={registration.registration_id}>
            <td>{registration.ranking}</td>
            <td>{`${registration.name} ${registration.surname}`}</td>
            <td>{registration.wins * 3 + registration.draws}</td>
            <td>{registration.wins}</td>
            <td>{registration.losses}</td>
            <td>{registration.draws}</td>
          </tr>
        ))}
    </tbody>
  </table>
);
