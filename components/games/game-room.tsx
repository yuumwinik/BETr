"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, RotateCcw, ShieldCheck } from "lucide-react";

type Mark = "X" | "O" | null;
type RpsMove = "rock" | "paper" | "scissors";

const lines = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function randomIndex(length: number) {
  const buffer = new Uint32Array(1);
  window.crypto.getRandomValues(buffer);
  return buffer[0] % length;
}

function getWinner(board: Mark[]): Mark {
  for (const [a, b, c] of lines) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) return board[a];
  }
  return null;
}

export function GameRoom({ gameId }: { gameId: string }) {
  if (gameId === "tic-tac-toe") return <TicTacToe />;
  if (gameId === "rock-paper-scissors") return <RockPaperScissors />;
  return <NotFoundGame />;
}

function GameFrame({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="shell-content game-room-page">
      <Link href="/games" className="game-back">
        <ArrowLeft size={15} /> All games
      </Link>
      <p className="page-kicker">LOCAL PRACTICE · FREE PLAY</p>
      <h1>{title}</h1>
      <p className="page-intro">
        This practice round runs in your browser. It does not create a saved match or award credits.
      </p>
      <div className="game-room-card">{children}</div>
      <p className="game-room-notice">
        <ShieldCheck size={15} /> No money or rewards are involved.
      </p>
    </div>
  );
}

function TicTacToe() {
  const [board, setBoard] = useState<Mark[]>(Array(9).fill(null));
  const [message, setMessage] = useState("Your turn — you are X.");

  function play(index: number) {
    if (board[index] || getWinner(board) || board.every(Boolean)) return;
    const afterPlayer = [...board];
    afterPlayer[index] = "X";
    if (getWinner(afterPlayer)) {
      setBoard(afterPlayer);
      setMessage("You win this practice round!");
      return;
    }
    if (afterPlayer.every(Boolean)) {
      setBoard(afterPlayer);
      setMessage("It’s a draw. Nice round!");
      return;
    }
    const open = afterPlayer.flatMap((cell, i) => (cell ? [] : [i]));
    const cpuIndex = open[randomIndex(open.length)];
    afterPlayer[cpuIndex] = "O";
    setBoard(afterPlayer);
    setMessage(
      getWinner(afterPlayer)
        ? "The computer wins this round."
        : afterPlayer.every(Boolean)
          ? "It’s a draw. Nice round!"
          : "Your turn — you are X.",
    );
  }

  function reset() {
    setBoard(Array(9).fill(null));
    setMessage("Your turn — you are X.");
  }

  return (
    <GameFrame title="Tic-Tac-Toe">
      <div className="game-board-heading">
        <span>
          YOU <b className="mark-x">X</b>
        </span>
        <span>
          COMPUTER <b className="mark-o">O</b>
        </span>
      </div>
      <div className="tic-game-board" role="group" aria-label="Tic-Tac-Toe board">
        {board.map((mark, index) => (
          <button
            key={index}
            type="button"
            className={`tic-cell ${mark ? `mark-${mark.toLowerCase()}` : ""}`}
            onClick={() => play(index)}
            disabled={Boolean(mark || getWinner(board) || board.every(Boolean))}
            aria-label={`Cell ${index + 1}${mark ? `, ${mark}` : ", empty"}`}
          >
            {mark}
          </button>
        ))}
      </div>
      <p className="game-live-message" aria-live="polite">
        {message}
      </p>
      <button className="button button-secondary game-reset" onClick={reset}>
        <RotateCcw size={15} /> New round
      </button>
    </GameFrame>
  );
}

function RockPaperScissors() {
  const [message, setMessage] = useState("Choose a move to start.");
  const [score, setScore] = useState({ you: 0, computer: 0, draws: 0 });
  const moves: { id: RpsMove; label: string; icon: string }[] = [
    { id: "rock", label: "Rock", icon: "✊" },
    { id: "paper", label: "Paper", icon: "✋" },
    { id: "scissors", label: "Scissors", icon: "✌️" },
  ];

  function play(player: RpsMove) {
    const computer = moves[randomIndex(moves.length)].id;
    if (player === computer) {
      setMessage(`Both chose ${player}. It’s a draw.`);
      setScore((current) => ({ ...current, draws: current.draws + 1 }));
    } else if (
      (player === "rock" && computer === "scissors") ||
      (player === "paper" && computer === "rock") ||
      (player === "scissors" && computer === "paper")
    ) {
      setMessage(`You chose ${player}; the computer chose ${computer}. You win this round!`);
      setScore((current) => ({ ...current, you: current.you + 1 }));
    } else {
      setMessage(
        `You chose ${player}; the computer chose ${computer}. The computer wins this round.`,
      );
      setScore((current) => ({ ...current, computer: current.computer + 1 }));
    }
  }

  return (
    <GameFrame title="Rock Paper Scissors">
      <p className="rps-prompt">Choose your move</p>
      <div className="rps-choices">
        {moves.map((move) => (
          <button className="rps-choice" type="button" key={move.id} onClick={() => play(move.id)}>
            <span aria-hidden="true">{move.icon}</span>
            {move.label}
          </button>
        ))}
      </div>
      <p className="game-live-message" aria-live="polite">
        {message}
      </p>
      <div className="rps-score" aria-label="Practice round score">
        <span>
          You <b>{score.you}</b>
        </span>
        <span>
          Draws <b>{score.draws}</b>
        </span>
        <span>
          Computer <b>{score.computer}</b>
        </span>
      </div>
      <button
        className="button button-secondary game-reset"
        onClick={() => {
          setScore({ you: 0, computer: 0, draws: 0 });
          setMessage("Choose a move to start.");
        }}
      >
        <RotateCcw size={15} /> Reset score
      </button>
    </GameFrame>
  );
}

function NotFoundGame() {
  return (
    <div className="shell-content">
      <p className="page-kicker">GAME NOT FOUND</p>
      <h1>That game isn’t here yet.</h1>
      <Link href="/games" className="button button-outline">
        Back to games
      </Link>
    </div>
  );
}
