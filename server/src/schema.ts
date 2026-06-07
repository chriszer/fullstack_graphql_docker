export const typeDefs = `#graphql
type Game {
    id: ID!
    title:String!
    platform: [String!]!
    reviews: [Review!]!
}

type Author {
    id: ID!
    name: String!
    verified: Boolean!
    reviews: [Review!]!
}

type Review {
    id: ID!
    rating: Int!
    content: String!
    game: Game!
    author: Author!
}

type Query{
    games: [Game!]!
    game(id: ID!): Game
    authors: [Author!]!
    author(id: ID!): Author
    reviews: [Review!]!
    review(id: ID!): Review
}

input AddGameInput{
    title: String!
    platform: [String!]!
}

input UpdateGameInput{
    title: String
    platform: [String!]
}

input AddReviewInput{
    rating: Int!
    content: String!
    gameId: ID!
    authorId: ID!
}

input UpdateReviewInput{
    rating: Int
    content: String
}

type Mutation{
    addGame(game:AddGameInput!): Game!
    updateGame(id:ID!, edits: UpdateGameInput!):Game!
    deleteGame(id:ID!): Game!
    addReview(review:AddReviewInput!): Review!
    updateReview(id: ID!, edits: UpdateReviewInput!): Review!
    deleteReview(id: ID!): Review!
}
`;
