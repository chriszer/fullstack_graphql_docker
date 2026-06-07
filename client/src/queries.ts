import { gql, type TypedDocumentNode } from "@apollo/client";

export type Author = { id: string; name: string; verified: boolean };
export type Review = {
  id: string;
  rating: number;
  content: string;
  author: Pick<Author, "id" | "name">;
};
export type Game = {
  id: string;
  title: string;
  platform: string[];
  reviews: Review[];
};
export type GamesData = { games: Game[] };
export type AuthorsData = { authors: Author[] };

const REVIEW_FIELDS = gql`
  fragment ReviewFields on Review {
    id
    rating
    content
    author {
      id
      name
    }
  }
`;

const GAME_FIELDS = gql`
  fragment GameFields on Game {
    id
    title
    platform
    reviews {
      ...ReviewFields
    }
  }
  ${REVIEW_FIELDS}
`;

export const GET_GAMES: TypedDocumentNode<GamesData> = gql`
  query GetGames {
    games {
      ...GameFields
    }
  }
  ${GAME_FIELDS}
`;

export const GET_AUTHORS: TypedDocumentNode<AuthorsData> = gql`
  query GetAuthors {
    authors {
      id
      name
      verified
    }
  }
`;

export type AddGameVars = { game: { title: string; platform: string[] } };
export type AddGameData = { addGame: Game };

export const ADD_GAME: TypedDocumentNode<AddGameData, AddGameVars> = gql`
  mutation AddGame($game: AddGameInput!) {
    addGame(game: $game) {
      ...GameFields
    }
  }
  ${GAME_FIELDS}
`;

export type UpdateGameVars = {
  id: string;
  edits: { title?: string; platform?: string[] };
};
export type UpdateGameData = { updateGame: Game };

export const UPDATE_GAME: TypedDocumentNode<UpdateGameData, UpdateGameVars> =
  gql`
    mutation UpdateGame($id: ID!, $edits: UpdateGameInput!) {
      updateGame(id: $id, edits: $edits) {
        ...GameFields
      }
    }
    ${GAME_FIELDS}
  `;

export type DeleteGameVars = { id: string };
export type DeleteGameData = { deleteGame: Pick<Game, "id" | "title"> };

export const DELETE_GAME: TypedDocumentNode<DeleteGameData, DeleteGameVars> =
  gql`
    mutation DeleteGame($id: ID!) {
      deleteGame(id: $id) {
        id
        title
      }
    }
  `;

export type AddReviewVars = {
  review: {
    rating: number;
    content: string;
    gameId: string;
    authorId: string;
  };
};
export type AddReviewData = { addReview: Review };

export const ADD_REVIEW: TypedDocumentNode<AddReviewData, AddReviewVars> = gql`
  mutation AddReview($review: AddReviewInput!) {
    addReview(review: $review) {
      ...ReviewFields
    }
  }
  ${REVIEW_FIELDS}
`;

export type UpdateReviewVars = {
  id: string;
  edits: { rating?: number; content?: string };
};
export type UpdateReviewData = { updateReview: Review };

export const UPDATE_REVIEW: TypedDocumentNode<
  UpdateReviewData,
  UpdateReviewVars
> = gql`
  mutation UpdateReview($id: ID!, $edits: UpdateReviewInput!) {
    updateReview(id: $id, edits: $edits) {
      ...ReviewFields
    }
  }
  ${REVIEW_FIELDS}
`;

export type DeleteReviewVars = { id: string };
export type DeleteReviewData = { deleteReview: Pick<Review, "id"> };

export const DELETE_REVIEW: TypedDocumentNode<
  DeleteReviewData,
  DeleteReviewVars
> = gql`
  mutation DeleteReview($id: ID!) {
    deleteReview(id: $id) {
      id
    }
  }
`;
