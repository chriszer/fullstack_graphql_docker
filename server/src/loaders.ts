import DataLoader from "dataloader";
import { prisma } from "./prisma";

export function createLoaders() {
  return {
    gameById: new DataLoader(async (ids: readonly number[]) => {
      const games = await prisma.game.findMany({
        where: { id: { in: [...ids] } },
      });
      const byId = new Map(games.map((g) => [g.id, g]));
      return ids.map((id) => byId.get(id) ?? null);
    }),

    authorById: new DataLoader(async (ids: readonly number[]) => {
      const authors = await prisma.author.findMany({
        where: { id: { in: [...ids] } },
      });
      const byId = new Map(authors.map((a) => [a.id, a]));
      return ids.map((id) => byId.get(id) ?? null);
    }),

    reviewsByGameId: new DataLoader(async (gameIds: readonly number[]) => {
      const reviews = await prisma.review.findMany({
        where: { gameId: { in: [...gameIds] } },
      });
      return gameIds.map((id) => reviews.filter((r) => r.gameId === id));
    }),

    reviewsByAuthorId: new DataLoader(async (authorIds: readonly number[]) => {
      const reviews = await prisma.review.findMany({
        where: { authorId: { in: [...authorIds] } },
      });
      return authorIds.map((id) => reviews.filter((r) => r.authorId === id));
    }),
  };
}

export type Loaders = ReturnType<typeof createLoaders>;
export interface Context {
  loaders: Loaders;
}
