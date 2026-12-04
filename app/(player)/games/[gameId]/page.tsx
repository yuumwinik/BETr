import { GameRoom } from "@/components/games/game-room";

export const instant = false;

export async function generateMetadata({ params }: { params: Promise<{ gameId: string }> }) {
  const { gameId } = await params;
  const title =
    gameId === "tic-tac-toe"
      ? "Tic-Tac-Toe"
      : gameId === "rock-paper-scissors"
        ? "Rock Paper Scissors"
        : "Game";
  return { title };
}

export default async function GamePage({ params }: { params: Promise<{ gameId: string }> }) {
  const { gameId } = await params;
  return <GameRoom gameId={gameId} />;
}
