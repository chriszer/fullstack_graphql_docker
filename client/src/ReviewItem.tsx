import { useState } from "react";
import { useMutation } from "@apollo/client/react";
import type { Review } from "./queries";
import { DELETE_REVIEW, UPDATE_REVIEW } from "./queries";
import { removeReview, updateReview as updateReviewCache } from "./gamesCache";

export function ReviewItem({
  gameId,
  review,
}: {
  gameId: string;
  review: Review;
}) {
  const [editing, setEditing] = useState(false);
  const [rating, setRating] = useState(String(review.rating));
  const [content, setContent] = useState(review.content);

  const [updateReview, { loading: updating, error: updateError }] =
    useMutation(UPDATE_REVIEW, {
      update(cache, { data }) {
        if (!data?.updateReview) return;
        updateReviewCache(cache, gameId, data.updateReview);
      },
    });

  const [deleteReview, { loading: deleting, error: deleteError }] =
    useMutation(DELETE_REVIEW, {
      update(cache, { data }) {
        if (!data?.deleteReview) return;
        removeReview(cache, gameId, data.deleteReview.id);
      },
    });

  const handleSave = async () => {
    await updateReview({
      variables: {
        id: review.id,
        edits: {
          rating: Number(rating),
          content: content.trim(),
        },
      },
    });
    setEditing(false);
  };

  if (editing) {
    return (
      <li style={{ marginBottom: 8 }}>
        <input
          type="number"
          min={1}
          max={10}
          value={rating}
          onChange={(e) => setRating(e.target.value)}
          style={{ width: 64, marginRight: 8 }}
        />
        <input
          value={content}
          onChange={(e) => setContent(e.target.value)}
          style={{ marginRight: 8, minWidth: 200 }}
        />
        <button type="button" onClick={handleSave} disabled={updating}>
          {updating ? "Saving…" : "Save"}
        </button>
        <button
          type="button"
          onClick={() => {
            setEditing(false);
            setRating(String(review.rating));
            setContent(review.content);
          }}
          style={{ marginLeft: 8 }}
        >
          Cancel
        </button>
        {updateError && (
          <p style={{ color: "red", margin: "4px 0 0" }}>{updateError.message}</p>
        )}
      </li>
    );
  }

  return (
    <li style={{ marginBottom: 8 }}>
      <strong>{review.rating}/10</strong> — {review.content}{" "}
      <em>by {review.author.name}</em>{" "}
      <button type="button" onClick={() => setEditing(true)} style={{ marginLeft: 8 }}>
        Edit
      </button>
      <button
        type="button"
        disabled={deleting}
        onClick={() => deleteReview({ variables: { id: review.id } })}
        style={{ marginLeft: 8 }}
      >
        {deleting ? "Deleting…" : "Delete"}
      </button>
      {deleteError && (
        <p style={{ color: "red", margin: "4px 0 0" }}>{deleteError.message}</p>
      )}
    </li>
  );
}
