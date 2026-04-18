# Rustflix Frontend

Rustflix is a Netflix-style frontend built with React, Vite, and TanStack Router.
It fetches movie and TV data from TMDB and includes home discovery, search, genre filtering, and trailer playback.

## Tech Stack

- React 19
- TypeScript
- Vite 7
- TanStack Start + TanStack Router
- TanStack Query
- Tailwind CSS 4
- Vitest + Testing Library

## Prerequisites

- Node.js 20+
- pnpm (recommended) or npm
- A TMDB API read access token

## Environment Variables

Create a .env file in frontend with:

```env
BASE_URL=https://api.themoviedb.org/3
TMDB_AUTH_TOKEN=your_tmdb_read_access_token
```

Notes:

- BASE_URL should point to TMDB v3 API.
- TMDB_AUTH_TOKEN must be a TMDB v4 read access token used as Bearer auth.
- Do not commit your .env file.

## Install

Using pnpm:

```bash
pnpm install
```

Using npm:

```bash
npm install
```

## Run Locally

Start dev server (port 3000):

```bash
pnpm dev
```

Open:

- http://localhost:3000

## Available Scripts

- pnpm dev: start local dev server on port 3000
- pnpm build: create production build
- pnpm serve: preview production build
- pnpm test: run tests once via Vitest
- pnpm lint: run ESLint
- pnpm format: run Prettier
- pnpm check: format and auto-fix lint issues

## App Features

- Hero section and home feed
- Trending content (movies + TV)
- Popular movie list
- Genre selector and genre-based movie grid
- Search with debounced input
- Watch page with embedded trailers
- 404 route handling

## Main Routes

- /: Home page
- /search?movie=<query>: Search results
- /watch/:movieId: Trailer player

## Project Structure

```text
src/
	api/                 # Server functions for TMDB requests
	components/          # UI components (Hero, lists, cards, player, etc.)
	hooks/               # Reusable hooks
	integrations/        # TanStack Query integration
	routes/              # File-based route modules
	router.tsx           # Router creation and setup
	routeTree.gen.ts     # Generated route tree
	styles.css           # Global styles
	types.ts             # Shared TypeScript types
```

## Deployment

Netlify config is already present in netlify.toml.

- Build command: vite build
- Publish directory: dist/client

For any platform, make sure BASE_URL and TMDB_AUTH_TOKEN are set in environment variables.

## Troubleshooting

- Empty lists or failed requests: verify BASE_URL and TMDB_AUTH_TOKEN.
- 401 from TMDB: token is invalid, expired, or missing required read scope.
- Nothing on /watch/:movieId: selected title may not have a YouTube trailer.

## Notes

- This frontend currently calls TMDB directly from server functions.
- A separate Rust backend exists in the repository.
