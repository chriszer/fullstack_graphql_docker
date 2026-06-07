import { useState } from "react";
import { useMutation } from "@apollo/client/react";
import { ADD_GAME } from "./queries";
import { appendGame } from "./gamesCache";

export function AddGameForm() {
  const [title, setTitle] = useState("");
  const [platform, setPlatform] = useState("");

  const [addGame, { loading, error }] = useMutation(ADD_GAME, {
    update(cache, { data }) {
      if (!data?.addGame) return;
      appendGame(cache, data.addGame);
    },
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    await addGame({
      variables: {
        game: {
          title: title.trim(),
          platform: platform
            .split(",")
            .map((p) => p.trim())
            .filter(Boolean),
        },
      },
    });

    setTitle("");
    setPlatform("");
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "2rem" }}>
      <h3>Add a game</h3>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Title"
      />
      <input
        value={platform}
        onChange={(e) => setPlatform(e.target.value)}
        placeholder="Platforms (comma separated, e.g. PC, Switch)"
        style={{ marginLeft: 8 }}
      />
      <button type="submit" disabled={loading} style={{ marginLeft: 8 }}>
        {loading ? "Adding…" : "Add"}
      </button>
      {error && <p style={{ color: "red" }}>{error.message}</p>}
    </form>
  );
}
