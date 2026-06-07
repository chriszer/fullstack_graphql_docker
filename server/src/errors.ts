import { GraphQLError } from "graphql";

export function notFound(message: string): never {
  throw new GraphQLError(message, { extensions: { code: "NOT_FOUND" } });
}

export function isPrismaNotFound(error: unknown): boolean {
  return (
    error !== null &&
    typeof error === "object" &&
    "code" in error &&
    error.code === "P2025"
  );
}

export async function handlePrisma<T>(
  fn: () => Promise<T>,
  notFoundMessage: string,
): Promise<T> {
  try {
    return await fn();
  } catch (error) {
    if (isPrismaNotFound(error)) notFound(notFoundMessage);
    throw error;
  }
}
