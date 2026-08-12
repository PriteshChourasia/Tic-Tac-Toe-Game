import Player from "./Components/Player.jsx"
import Gameboard from "./Components/Gameboard.jsx";
import Log from "./Components/Log.jsx";
import { WINNING_COMBINATIONS } from "./WinningCombinations.js";
import GameOver from "./Components/GameOver.jsx";

import { useState } from "react";

function derivedActivePlayer(gameTurns) {
  let currentPlayer = "X";

  if (gameTurns.length > 0 && gameTurns[0].player === "X") {
    currentPlayer = "O";
  }

  return currentPlayer;
}

const initialGameBoard = [
  [null, null, null],
  [null, null, null],
  [null, null, null],
];

function App() {



  const [gameTurns, setGameTurns] = useState([]);
  const activePlayer = derivedActivePlayer(gameTurns);

  const [players, setPlayers] = useState({
    X: "Player1",
    O: "Player2"
  });

  function resetGame() {
    setGameTurns([]);
  }

  let gameboard = [...initialGameBoard.map((array) => [...array])];
  let winner;

  for (let turn of gameTurns) {
    const { square, player } = turn;
    const { row, col } = square;
    gameboard[row][col] = player;
  }

  for (let combination of WINNING_COMBINATIONS) {
    const firstSquareSymbol = gameboard[combination[0].row][combination[0].column];
    const secondSquareSymbol = gameboard[combination[1].row][combination[1].column];
    const thirdSquareSymbol = gameboard[combination[2].row][combination[2].column];

    if (firstSquareSymbol && firstSquareSymbol === secondSquareSymbol && firstSquareSymbol === thirdSquareSymbol) {
      winner = players[firstSquareSymbol];
    }
  }

  const hasDrawn = gameTurns.length === 9 && !winner;

  function handleSelectedSquare(rowIndex, colIndex) {
    setGameTurns((prevTurns) => {
      const currentPlayer = derivedActivePlayer(prevTurns);
      const updatedTurns = [{ square: { row: rowIndex, col: colIndex }, player: currentPlayer }, ...prevTurns]
      return updatedTurns;
    });
  }

  function handlePlayerNameChange({ symbol, newName }) {
    setPlayers((prevNames) => {
      return {
        ...prevNames,
        [symbol]: newName
      };
    })
  }

  return (
    <main>
      <div id="game-container">
        <ol id="players" className="highlight-player">
          <Player name="Player 1" symbol="X" isActive={activePlayer === 'X'} onNameChange={handlePlayerNameChange} />
          <Player name="Player 2" symbol="O" isActive={activePlayer === 'O'} onNameChange={handlePlayerNameChange} />
        </ol>
        {(winner || hasDrawn) && <GameOver winner={winner} onReset={resetGame} />}
        <Gameboard onSelectSquare={handleSelectedSquare} gameboard={gameboard} />
      </div>
      <Log gameTurns={gameTurns} />
    </main>
  );
}

export default App
