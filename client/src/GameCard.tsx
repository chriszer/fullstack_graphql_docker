import { useState } from "react";
import { useMutation } from "@apollo/client/react";
import type { Game } from "./queries";
import { DELETE_GAME, UPDATE_GAME } from "./queries";
import { removeGame, updateGame as updateGameCache } from "./gamesCache";
import { AddReviewForm } from "./AddReviewForm";
import { ReviewItem } from "./ReviewItem";

export function GameCard({ game }: { game: Game }) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(game.title);
  const [platform, setPlatform] = useState(game.platform.join(", "));

  const [updateGame, { loading: updating, error: updateError }] =
    useMutation(UPDATE_GAME, {
      update(cache, { data }) {
        if (!data?.updateGame) return;
        updateGameCache(cache, data.updateGame);
      },
    });

  const [deleteGame, { loading: deleting, error: deleteError }] =
    useMutation(DELETE_GAME, {
      update(cache, { data }) {
        if (!data?.deleteGame) return;
        removeGame(cache, data.deleteGame.id);
      },
    });

  const handleSave = async () => {
    await updateGame({
      variables: {
        id: game.id,
        edits: {
          title: title.trim(),
          platform: platform
            .split(",")
            .map((p) => p.trim())
            .filter(Boolean),
        },
      },
    });
    setEditing(false);
  };

  return (
    <section style={{ marginBottom: "2rem", paddingBottom: "1rem", borderBottom: "1px solid #eee" }}>
      {editing ? (
        <div>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={{ marginRight: 8 }}
          />
          <input
            value={platform}
            onChange={(e) => setPlatform(e.target.value)}
            placeholder="Platforms"
            style={{ marginRight: 8, minWidth: 200 }}
          />
          <button type="button" onClick={handleSave} disabled={updating}>
            {updating ? "Saving…" : "Save"}
          </button>
          <button
            type="button"
            onClick={() => {
              setEditing(false);
              setTitle(game.title);
              setPlatform(game.platform.join(", "));
            }}
            style={{ marginLeft: 8 }}
          >
            Cancel
          </button>
          {updateError && (
            <p style={{ color: "red" }}>{updateError.message}</p>
          )}
        </div>
      ) : (
        <h2 style={{ margin: 0 }}>
          {game.title}{" "}
          <button type="button" onClick={() => setEditing(true)} style={{ fontSize: "0.75rem" }}>
            Edit
          </button>
          <button
            type="button"
            disabled={deleting}
            onClick={() => deleteGame({ variables: { id: game.id } })}
            style={{ fontSize: "0.75rem", marginLeft: 8 }}
          >
            {deleting ? "Deleting…" : "Delete game"}
          </button>
          {deleteError && (
            <span style={{ color: "red", fontSize: "0.875rem", marginLeft: 8 }}>
              {deleteError.message}
            </span>
          )}
        </h2>
      )}

      <p style={{ color: "#888" }}>{game.platform.join(", ")}</p>

      <ul style={{ paddingLeft: "1.25rem" }}>
        {game.reviews.map((review) => (
          <ReviewItem key={review.id} gameId={game.id} review={review} />
        ))}
      </ul>

      <AddReviewForm gameId={game.id} />
    </section>
  );
}
