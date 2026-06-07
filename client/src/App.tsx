import { useQuery } from "@apollo/client/react";
import { GET_GAMES } from "./queries";
import { AddGameForm } from "./AddGameForm";
import { GameCard } from "./GameCard";

function App() {
  const { loading, error, data } = useQuery(GET_GAMES);

  if (loading) return <p>Loading…</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <main
      style={{ fontFamily: "system-ui", maxWidth: 640, margin: "2rem auto" }}
    >
      <h1>🎮 Game Reviews</h1>
      <AddGameForm />
      {data?.games.map((game) => (
        <GameCard key={game.id} game={game} />
      ))}
    </main>
  );
}

export default App;
