# Architecture

## Overview

A pnpm monorepo with two apps and one shared package.

- `packages/shared` defines what a valid design is: model ids and their parts, material ids, and zod
  schemas for every request body. The web app imports it from source; the API consumes the built package.
- `apps/web` is a client-rendered React app. Configurator state lives in a Zustand store; server state
  (session, designs) in TanStack Query. The 3D scene is React Three Fiber on top of three.js.
- `apps/api` is a NestJS REST API backed by MongoDB, with thumbnails in S3-compatible storage.

In production the SPA is served by nginx, which also proxies `/api`, so the browser only ever talks to one
origin. That keeps the session cookie first-party and removes the need for CORS.

## Decisions

### One validation contract

Forms validate with `zodResolver(registerSchema)`; the API validates the same body with
`new ZodValidationPipe(registerSchema)`. A rule such as "password at most 72 characters" (bcrypt's input
limit) is written once. Cross-field rules — "a design lists exactly the parts of its model" — live in the
schema too, and a catalog test in the web app fails if the 3D catalog and the contract drift apart.

### Parts are tagged at build time, not matched at runtime

The original models are Sketchfab exports: the leg's meshes are all called `defaultMaterial`, and the
hand model the app used before was split into 65k-vertex chunks unrelated to real components (it was
replaced by one with real component names). Instead of hard-coding
mesh names in React components, `scripts/optimize-assets.mjs` writes `extras.part` onto every mesh node
(by parent node name for the leg, by material slot for the hand) and fails the build if a mesh is left
untagged. At runtime GLTFLoader exposes the tag as `userData.part`, and one generic component renders
any model in the catalog. Adding a model means adding a mapping and a catalog entry, with no new component.

### Two materials per part

Each part owns a `MeshPhysicalMaterial` pair: a textured one and a plain one. Meshes without usable UVs
(missing or collapsed to a point) get the plain variant, so normal maps never skew their shading. Changing
a color only updates uniforms; the shader is recompiled only when the set of maps changes.

### Undo that matches intent

Every committed change pushes the previous parts onto a bounded history. Dragging the color picker
fires dozens of updates, so the store records a snapshot on the first preview and commits it once on
pointer release: one drag is one undo step. The draft (model, parts, design id) persists to
`sessionStorage`, which carries unsaved work through a reload or the sign-in redirect without leaking it
into other tabs.

### Sessions

The API issues a JWT (`{ sub, ver }`) in an `httpOnly`, `SameSite=Lax` cookie. The guard loads the user
on each request and rejects the token if the user is gone or `ver` no longer equals the user's
`sessionVersion`. Changing the password increments the version, revoking every other session, and
re-issues the cookie for the current one. `SameSite=Lax` plus JSON-only endpoints mitigates CSRF without
a separate token.

### Ownership as a query filter

Design lookups always filter by `{ _id, ownerId }`. Another user's design is indistinguishable from a
missing one (404 rather than 403), so ids cannot be probed. Ids that are not valid ObjectIds also return 404.

### Thumbnails

The client renders one clean frame (selection glow switched off) and reads it back immediately, which
works without `preserveDrawingBuffer` and keeps the render loop fast. The square WebP is uploaded to
`PUT /api/designs/:id/thumbnail`; the API checks the file signature rather than trusting the declared
type, stores it behind a `StorageService` port (S3 adapter in production and docker compose, in-memory
adapter in tests) and serves it with an immutable cache header. The URL carries a version parameter, and
uploading a new thumbnail does not change `updatedAt`, so the list order reflects real edits.

### Performance

- Every route except the landing page is lazily loaded; three.js and React Three Fiber are a separate
  chunk that only the studio and the landing preview request.
- Models are meshopt-compressed (the leg went from 9.2 MB to ~0.2 MB) and textures are 1K WebP
  (123 MB of source maps down to 3.5 MB).
- Studio lighting is built from light formers rendered once into an environment map, so no HDR is fetched.
- Contact shadows render a single frame per model instead of every frame.
