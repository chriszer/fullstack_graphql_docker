import type { ApolloCache } from "@apollo/client";
import { GET_GAMES, type Game, type GamesData, type Review } from "./queries";

function readGames(cache: ApolloCache) {
  return cache.readQuery<GamesData>({ query: GET_GAMES });
}

function writeGames(cache: ApolloCache, games: Game[]) {
  cache.writeQuery<GamesData>({ query: GET_GAMES, data: { games } });
}

export function appendGame(cache: ApolloCache, game: Game) {
  const existing = readGames(cache);
  if (!existing) return;
  writeGames(cache, [...existing.games, game]);
}

export function updateGame(cache: ApolloCache, game: Game) {
  const existing = readGames(cache);
  if (!existing) return;
  writeGames(
    cache,
    existing.games.map((g) => (g.id === game.id ? game : g)),
  );
}

export function removeGame(cache: ApolloCache, id: string) {
  const existing = readGames(cache);
  if (!existing) return;
  writeGames(
    cache,
    existing.games.filter((g) => g.id !== id),
  );
}

export function appendReview(
  cache: ApolloCache,
  gameId: string,
  review: Review,
) {
  const existing = readGames(cache);
  if (!existing) return;
  writeGames(
    cache,
    existing.games.map((g) =>
      g.id === gameId ? { ...g, reviews: [...g.reviews, review] } : g,
    ),
  );
}

export function updateReview(
  cache: ApolloCache,
  gameId: string,
  review: Review,
) {
  const existing = readGames(cache);
  if (!existing) return;
  writeGames(
    cache,
    existing.games.map((g) =>
      g.id === gameId
        ? {
            ...g,
            reviews: g.reviews.map((r) => (r.id === review.id ? review : r)),
          }
        : g,
    ),
  );
}

export function removeReview(
  cache: ApolloCache,
  gameId: string,
  reviewId: string,
) {
  const existing = readGames(cache);
  if (!existing) return;
  writeGames(
    cache,
    existing.games.map((g) =>
      g.id === gameId
        ? { ...g, reviews: g.reviews.filter((r) => r.id !== reviewId) }
        : g,
    ),
  );
}
