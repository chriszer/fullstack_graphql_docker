# Game Reviews — GraphQL Full-Stack Project

A full-stack GraphQL learning project for managing video game reviews. Users can browse games and reviews, and create, update, or delete games and reviews through a React UI backed by a Node.js GraphQL API and PostgreSQL.

## Tech Stack

| Layer | Technology |
|-------|------------|
| **API** | Node.js, TypeScript, Apollo Server 5, GraphQL |
| **Database** | PostgreSQL 16, Prisma 7 |
| **Frontend** | React 19, TypeScript, Vite, Apollo Client 4 |
| **Tooling** | Docker Compose, DataLoader, tsx |

## Features

- **GraphQL schema** with typed queries, mutations, and nested relations (`Game` → `Review` → `Author`)
- **Prisma ORM** with migrations and seed data
- **N+1 query prevention** via DataLoader batching
- **React UI** with `useQuery` / `useMutation` and Apollo cache updates (no refetch on mutations)
- **Full CRUD** for games and reviews
- **Docker Compose** to run database, server, and client together

## Project Structure

```text
the_net_ninja/
├── docker-compose.yml       # Postgres + server + client
├── server/
│   ├── Dockerfile
│   ├── prisma/
│   │   ├── schema.prisma    # Author, Game, Review models
│   │   ├── seed.ts          # Sample data
│   │   └── migrations/
│   └── src/
│       ├── index.ts         # Apollo Server entry point
│       ├── schema.ts        # GraphQL SDL
│       ├── resolvers.ts     # Query / Mutation / type resolvers
│       ├── loaders.ts       # DataLoader instances
│       ├── errors.ts        # GraphQL error helpers
│       └── prisma.ts        # Prisma client (adapter-pg)
└── client/
    ├── Dockerfile
    └── src/
        ├── main.tsx         # ApolloProvider setup
        ├── queries.ts       # GraphQL operations + fragments
        ├── gamesCache.ts    # Apollo cache helpers
        ├── App.tsx
        ├── AddGameForm.tsx
        ├── GameCard.tsx
        ├── AddReviewForm.tsx
        └── ReviewItem.tsx
```

## Prerequisites

- [Node.js](https://nodejs.org/) 20+ (24 recommended)
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) (for containerized setup)
- npm

## Quick Start (Docker)

Run the entire stack from the project root:

```bash
docker compose up --build
```

| Service | URL |
|---------|-----|
| React UI | http://localhost:5173 |
| GraphQL API / Sandbox | http://localhost:4000 |
| PostgreSQL | `localhost:5433` |

Seed the database (first run or after reset):

```bash
docker compose exec server npx prisma db seed
```

Stop everything:

```bash
docker compose down
```

## Local Development (without Docker for app code)

You can run the server and client locally while using Docker only for Postgres.

### 1. Start the database

```bash
docker compose up db -d
```

Postgres is exposed on port **5433** (not 5432) to avoid conflicts with a local Postgres install.

### 2. Configure the server

Create `server/.env`:

```bash
DATABASE_URL="postgresql://gamer:gamerpass@localhost:5433/gamereviews?schema=public"
```

### 3. Set up and run the server

```bash
cd server
npm install
npx prisma migrate dev
npx prisma db seed   # optional
npm run dev          # http://localhost:4000
```

### 4. Run the client

In a second terminal:

```bash
cd client
npm install
npm run dev          # http://localhost:5173
```

The client connects to `http://localhost:4000` by default. Override with:

```bash
VITE_GRAPHQL_URL=http://localhost:4000 npm run dev
```

## Environment Variables

| Variable | Where | Default | Description |
|----------|-------|---------|-------------|
| `DATABASE_URL` | server | — | PostgreSQL connection string |
| `PORT` | server | `4000` | GraphQL server port |
| `VITE_GRAPHQL_URL` | client | `http://localhost:4000` | GraphQL endpoint for the browser |

## GraphQL API

### Queries

```graphql
games          # all games
game(id)       # single game
authors        # all authors
author(id)     # single author
reviews        # all reviews
review(id)     # single review
```

Nested fields are supported, e.g. `games { reviews { author { name } } }`.

### Mutations

```graphql
addGame(game: AddGameInput!)
updateGame(id: ID!, edits: UpdateGameInput!)
deleteGame(id: ID!)
addReview(review: AddReviewInput!)
updateReview(id: ID!, edits: UpdateReviewInput!)
deleteReview(id: ID!)
```

Explore and test operations in the Apollo Sandbox at http://localhost:4000.

## Database Commands

```bash
cd server

npx prisma studio          # visual DB browser at :5555
npx prisma migrate dev       # create/apply migrations (local dev)
npx prisma migrate deploy    # apply migrations (Docker / production)
npx prisma db seed           # load sample data
npx prisma generate          # regenerate Prisma client
```

## Architecture

```text
Browser (React + Apollo Client)
        │  HTTP POST (GraphQL)
        ▼
Apollo Server (schema + resolvers)
        │  Prisma + DataLoader
        ▼
PostgreSQL
```

- **Resolvers** fetch data from Prisma and resolve nested relations.
- **DataLoader** batches related lookups to avoid the N+1 query problem.
- **Apollo Client cache** is updated manually after mutations so the UI stays in sync without refetching.

## Data Model

```text
Author ──< Review >── Game
```

- An **Author** writes many **Reviews**
- A **Game** has many **Reviews**
- Each **Review** belongs to one game and one author

## Useful Scripts

| Command | Location | Description |
|---------|----------|-------------|
| `npm run dev` | `server/` | Start GraphQL API with hot reload |
| `npm run dev` | `client/` | Start Vite dev server |
| `npm run build` | `client/` | Type-check and build for production |
| `docker compose up --build` | root | Start db + server + client |

## License

ISC
