import logo from "./logo.svg";
import "./App.css";
import { useState } from "react";

function App() {
  function selectDraftOrder(players) {
    const playerList = [...players];
    let draftOrder = [];
    let numPlayersRemaining = playerList.length;
    while (numPlayersRemaining > 0) {
      const selectedPlayerIndex = Math.floor(
        Math.random() * numPlayersRemaining
      );
      let selectedPlayer = playerList[selectedPlayerIndex];
      draftOrder.push(selectedPlayer);
      playerList.splice(selectedPlayerIndex, 1);
      numPlayersRemaining--;
    }
    setDraftOrder(draftOrder);
  }

  const [player, setPlayer] = useState("");
  const [players, setPlayers] = useState([
    "Alex",
    "Ryan",
    "Bryan",
    "Chris",
    "Shane",
    "Robert",
    "Mark",
    "Noah",
    "Joe",
    "J",
  ]);

  const [draftOrder, setDraftOrder] = useState([]);

  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <input
          value={player}
          onChange={(event) => {
            setPlayer(event.target.value);
          }}
        />
        <button
          onClick={() => {
            setPlayers([...players, player]);
            setPlayer("");
          }}
        >
          Add Player
        </button>
        <h1>Entered Players</h1>
        <ul>
          {players.map((player) => {
            return <li>{player}</li>;
          })}
        </ul>
        <button
          onClick={() => {
            for (var i = 10; i > 0; i--) {
              selectDraftOrder(players);
            }
          }}
        >
          Get Draft Order
        </button>
        <h1>Draft Order</h1>
        <ol>
          {draftOrder.map((player) => {
            return <li>{player}</li>;
          })}
        </ol>
      </header>
    </div>
  );
}

export default App;
