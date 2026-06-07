import { useState } from "react";
import { useMutation, useQuery } from "@apollo/client/react";
import { ADD_REVIEW, GET_AUTHORS } from "./queries";
import { appendReview } from "./gamesCache";

export function AddReviewForm({ gameId }: { gameId: string }) {
  const [rating, setRating] = useState("8");
  const [content, setContent] = useState("");
  const [authorId, setAuthorId] = useState("");

  const { data: authorsData } = useQuery(GET_AUTHORS);

  const [addReview, { loading, error }] = useMutation(ADD_REVIEW, {
    update(cache, { data }) {
      if (!data?.addReview) return;
      appendReview(cache, gameId, data.addReview);
    },
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim() || !authorId) return;

    await addReview({
      variables: {
        review: {
          rating: Number(rating),
          content: content.trim(),
          gameId,
          authorId,
        },
      },
    });

    setContent("");
    setRating("8");
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginTop: "0.75rem" }}>
      <strong>Add review</strong>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 8 }}>
        <select
          value={authorId}
          onChange={(e) => setAuthorId(e.target.value)}
          required
        >
          <option value="">Select author</option>
          {authorsData?.authors.map((author) => (
            <option key={author.id} value={author.id}>
              {author.name}
              {author.verified ? " ✓" : ""}
            </option>
          ))}
        </select>
        <input
          type="number"
          min={1}
          max={10}
          value={rating}
          onChange={(e) => setRating(e.target.value)}
          style={{ width: 64 }}
        />
        <input
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Review content"
          style={{ flex: 1, minWidth: 180 }}
        />
        <button type="submit" disabled={loading}>
          {loading ? "Adding…" : "Add review"}
        </button>
      </div>
      {error && <p style={{ color: "red" }}>{error.message}</p>}
    </form>
  );
}
