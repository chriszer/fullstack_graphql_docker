import { prisma } from "./prisma";
import { handlePrisma } from "./errors";
import type { Context } from "./loaders";

export const resolvers = {
  Query: {
    games: () => prisma.game.findMany(),
    game: (_parent: unknown, args: { id: string }) =>
      prisma.game.findUnique({ where: { id: Number(args.id) } }),
    authors: () => prisma.author.findMany(),
    author: (_parent: unknown, args: { id: string }) =>
      prisma.author.findUnique({ where: { id: Number(args.id) } }),
    reviews: () => prisma.review.findMany(),
    review: (_parent: unknown, args: { id: string }) =>
      prisma.review.findUnique({ where: { id: Number(args.id) } }),
  },

  Game: {
    reviews: (parent: { id: number }, _args: unknown, context: Context) =>
      context.loaders.reviewsByGameId.load(parent.id),
  },

  Author: {
    reviews: (parent: { id: number }, _args: unknown, context: Context) =>
      context.loaders.reviewsByAuthorId.load(parent.id),
  },

  Review: {
    game: (parent: { gameId: number }, _args: unknown, context: Context) =>
      context.loaders.gameById.load(parent.gameId),
    author: (parent: { authorId: number }, _args: unknown, context: Context) =>
      context.loaders.authorById.load(parent.authorId),
  },

  Mutation: {
    addGame: (
      _parent: unknown,
      args: { game: { title: string; platform: string[] } },
    ) => prisma.game.create({ data: args.game }),

    updateGame: (
      _parent: unknown,
      args: { id: string; edits: { title?: string; platform?: string[] } },
    ) =>
      handlePrisma(
        () =>
          prisma.game.update({
            where: { id: Number(args.id) },
            data: args.edits,
          }),
        "Game not found",
      ),

    deleteGame: async (_parent: unknown, args: { id: string }) => {
      const id = Number(args.id);
      return handlePrisma(async () => {
        const [, deletedGame] = await prisma.$transaction([
          prisma.review.deleteMany({ where: { gameId: id } }),
          prisma.game.delete({ where: { id } }),
        ]);
        return deletedGame;
      }, "Game not found");
    },

    addReview: (
      _parent: unknown,
      args: {
        review: {
          rating: number;
          content: string;
          gameId: string;
          authorId: string;
        };
      },
    ) =>
      handlePrisma(
        () =>
          prisma.review.create({
            data: {
              rating: args.review.rating,
              content: args.review.content,
              gameId: Number(args.review.gameId),
              authorId: Number(args.review.authorId),
            },
          }),
        "Game or author not found",
      ),

    updateReview: (
      _parent: unknown,
      args: { id: string; edits: { rating?: number; content?: string } },
    ) =>
      handlePrisma(
        () =>
          prisma.review.update({
            where: { id: Number(args.id) },
            data: args.edits,
          }),
        "Review not found",
      ),

    deleteReview: (_parent: unknown, args: { id: string }) =>
      handlePrisma(
        () => prisma.review.delete({ where: { id: Number(args.id) } }),
        "Review not found",
      ),
  },
};
