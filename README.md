# Prosthesis Studio

[![CI](https://github.com/denisosadchyi1/prothesis-configurator-app/actions/workflows/ci.yml/badge.svg)](https://github.com/denisosadchyi1/prothesis-configurator-app/actions/workflows/ci.yml)

A real-time 3D configurator for prostheses. Pick a model, click any part — socket, knee frame,
pylon, fingertips — and give it a physically based finish: titanium, carbon fiber, silicone, leather,
wood. Designs are saved to your account with a thumbnail captured from the viewport.

![Studio](docs/screenshots/studio.webp)

| Landing                                   | Saved designs                             |
| ----------------------------------------- | ----------------------------------------- |
| ![Landing](docs/screenshots/landing.webp) | ![Designs](docs/screenshots/designs.webp) |

## Features

- **Part-level configuration.** Every mesh is tagged with the component it belongs to by the asset
  pipeline, so a finish applies to a whole socket or every fingertip — not to arbitrary mesh chunks.
- **PBR materials.** 12 presets built on `MeshPhysicalMaterial`: brushed-metal normal maps, clear-coated
  procedural carbon weave, fabric sheen, lacquered wood. Studio lighting comes from light formers,
  so no HDR file is downloaded.
- **Editing that feels like a tool.** Click-to-select in 3D or in the part list, hover linking between
  them, undo/redo with keyboard shortcuts (color drags collapse into one history step), reset, PNG export.
- **Accounts and saved designs.** Sign up, save, reopen and edit, save as a copy, delete. Unsaved work
  survives a reload and the sign-in redirect.
- **One contract for both sides.** Request bodies are validated by the same zod schemas in the browser
  forms and in the API.

## Tech stack

| Layer    | Choices                                                                                                                                                  |
| -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Web      | React 19, TypeScript (strict), Vite 8, React Three Fiber + drei, three.js, Zustand, TanStack Query, React Router, React Hook Form, Tailwind CSS 4, Radix |
| API      | NestJS 11, Mongoose 8 / MongoDB, JWT in an httpOnly cookie, @nestjs/throttler, helmet, Swagger (OpenAPI)                                                 |
| Shared   | `@prosthesis/shared` — catalog ids, zod schemas, DTO types                                                                                               |
| Storage  | S3-compatible object storage for thumbnails (AWS S3 in production, RustFS locally)                                                                       |
| Quality  | Vitest + Testing Library, Jest + Supertest + mongodb-memory-server, Playwright + axe-core, ESLint, Prettier, GitHub Actions                              |
| Delivery | Multi-stage Docker images (non-root API, nginx for the SPA with CSP and caching), Docker Compose                                                         |

## Architecture

```mermaid
flowchart LR
  subgraph Browser
    UI[React UI] --> Store[Zustand configurator store]
    Store --> Scene[R3F scene<br/>part materials]
    UI --> Query[TanStack Query]
  end
  Query -- "/api (cookie session)" --> Nginx
  Nginx[nginx<br/>static SPA + /api proxy] --> API[NestJS API]
  API --> Mongo[(MongoDB<br/>users, designs)]
  API --> S3[(S3-compatible storage<br/>thumbnails)]
  Shared[["@prosthesis/shared<br/>zod contract"]] -.-> UI
  Shared -.-> API
```

The interesting decisions — why parts are tagged at build time, how sessions are revoked, why foreign
designs return 404, how undo coalesces color drags — are written up in
[docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Getting started

Requirements: Docker. For development also Node.js 24 and pnpm 12.

### Run everything with Docker

```bash
docker compose up --build
```

Open http://localhost:8080. The API documentation is at http://localhost:8080/api/docs.

### Develop with hot reload

```bash
pnpm install
docker compose up -d mongo storage       # MongoDB + S3-compatible storage
cp apps/api/.env.example apps/api/.env   # local settings, no real secrets
pnpm dev                                 # API on :3000, web on http://localhost:5173
```

### Scripts

| Command          | What it does                                                                      |
| ---------------- | --------------------------------------------------------------------------------- |
| `pnpm dev`       | Builds the shared package, then runs API and web in watch mode                    |
| `pnpm test`      | Unit and component tests (shared, web) and API tests against an in-memory MongoDB |
| `pnpm lint`      | ESLint across the monorepo                                                        |
| `pnpm typecheck` | TypeScript in every package                                                       |
| `pnpm build`     | Production builds                                                                 |
| `pnpm test:e2e`  | Playwright + axe against the running `docker compose` stack (desktop and mobile)  |
| `pnpm check`     | Everything CI runs, in one go                                                     |

## Project structure

```
apps/
  api/            NestJS API — auth, profile, designs, thumbnails, health
    src/          one module per domain; storage is a port with S3 and in-memory adapters
    test/         end-to-end tests against an in-memory MongoDB
  web/            React client
    src/features/ configurator (catalog, store, scene, panels), auth, designs
    src/pages/    route components, lazily loaded
    scripts/      asset pipeline (GLB tagging + compression, texture conversion)
packages/
  shared/         catalog ids, zod schemas and DTO types used by both apps
e2e/              Playwright + axe tests against the docker compose stack
docs/             architecture notes, asset provenance, screenshots
```

## Testing

| Layer         | What is covered                                                                                              |
| ------------- | ------------------------------------------------------------------------------------------------------------ |
| Shared        | The zod contract: normalisation, cross-field rules, parts that do not belong to a model                      |
| Web           | Configurator store (undo/redo, change tracking), catalog consistency, HTTP client, panels and forms          |
| API           | Every endpoint end-to-end: sessions and revocation, ownership (404 for foreign ids), thumbnails, rate limits |
| End-to-end    | Guest draft surviving sign-up, save → reopen → edit → delete, cross-user isolation, profile and sign-out     |
| Accessibility | axe-core (WCAG 2.1 AA) on every page in the e2e run, on desktop and a Pixel 7 viewport                       |

Run the end-to-end suite locally:

```bash
AUTH_RATE_LIMIT_PER_MINUTE=1000 docker compose up --build --detach --wait
pnpm --filter @prosthesis/e2e exec playwright install chromium
pnpm test:e2e
```

## Security

- Session JWT lives in an `httpOnly`, `SameSite=Lax` cookie and is never readable by scripts.
- Every design query is scoped to the signed-in owner; other users' ids behave as non-existent (404).
- Changing the password bumps a session version, which revokes all other sessions.
- Login answers identically for unknown emails and wrong passwords; a dummy bcrypt comparison keeps
  the response time the same, so accounts cannot be enumerated.
- Rate limiting on sign-in and sign-up, `helmet` on the API, a strict Content-Security-Policy on the SPA.
- Uploaded thumbnails are type-checked by their bytes, not by the client-declared MIME type.
- Configuration is validated at boot; the process refuses to start with a weak `JWT_SECRET`.

## Credits

3D models from Sketchfab under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/):
[“leg prosthesis”](https://sketchfab.com/3d-models/leg-prosthesis-59d7e2b28b8b45ec8b179fff0134ceec)
by [victorghys](https://sketchfab.com/victorghys) and
[“Kibi hand prosthesis”](https://sketchfab.com/3d-models/47dc254adcd7498ea8e1608a7aa00aa1) by
[motorica.org](https://sketchfab.com/motorica.org). Both were modified: embedded textures removed,
meshes tagged by part and compressed, materials replaced at runtime. PBR textures from
[ambientCG](https://ambientcg.com) and [3dtextures.me](https://3dtextures.me) (CC0). Details in
[docs/ASSETS.md](docs/ASSETS.md).

This is a concept demo, not a medical device.

## License

Code is released under the [MIT License](LICENSE). Third-party assets keep their own licenses (see above).
