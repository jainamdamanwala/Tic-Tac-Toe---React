import React, { useState } from "react";
import "./App.css";

const WINNING_COMBINATIONS = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8], // rows
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8], // cols
  [0, 4, 8],
  [2, 4, 6], // diagonals
];

function App() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);
  const [scores, setScores] = useState({ X: 0, O: 0 });
  const [gameOver, setGameOver] = useState(false);

  const currentPlayer = xIsNext ? "X" : "O";

  const winner = calculateWinner(board);
  const isDraw = !winner && board.every((sq) => sq !== null);

  function handleClick(index) {
    if (board[index] || winner || gameOver) return;

    const newBoard = board.slice();
    newBoard[index] = currentPlayer;
    setBoard(newBoard);

    const newWinner = calculateWinner(newBoard);
    if (newWinner) {
      setScores((prev) => ({
        ...prev,
        [newWinner]: prev[newWinner] + 1,
      }));
      setGameOver(true);
    } else if (newBoard.every((sq) => sq !== null)) {
      // draw
      setGameOver(true);
    } else {
      setXIsNext((prev) => !prev);
    }
  }

  function handleResetBoard() {
    setBoard(Array(9).fill(null));
    setXIsNext(true);
    setGameOver(false);
  }

  function handleResetGame() {
    setBoard(Array(9).fill(null));
    setXIsNext(true);
    setScores({ X: 0, O: 0 });
    setGameOver(false);
  }

  let status;
  if (winner) {
    status = `Winner: ${winner}`;
  } else if (isDraw) {
    status = "It's a draw!";
  } else {
    status = `Next player: ${currentPlayer}`;
  }

  return (
    <div className="app">
      <h1>Tic Tac Toe</h1>

      <div className="scoreboard">
        <div className="score">
          <span>Player X</span>
          <strong>{scores.X}</strong>
        </div>
        <div className="score">
          <span>Player O</span>
          <strong>{scores.O}</strong>
        </div>
      </div>

      <div className="status">{status}</div>

      <div className="board">
        {board.map((value, index) => (
          <button
            key={index}
            className={`square ${value ? `square-${value}` : ""}`}
            onClick={() => handleClick(index)}
          >
            {value}
          </button>
        ))}
      </div>

      <div className="controls">
        <button onClick={handleResetBoard}>New Round</button>
        <button onClick={handleResetGame}>Reset Scores</button>
      </div>
    </div>
  );
}

function calculateWinner(squares) {
  for (const [a, b, c] of WINNING_COMBINATIONS) {
    if (
      squares[a] &&
      squares[a] === squares[b] &&
      squares[a] === squares[c]
    ) {
      return squares[a];
    }
  }
  return null;
}

export default App;