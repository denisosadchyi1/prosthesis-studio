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
pointer release: one drag is one undo step. "Unsaved changes" is derived by comparing the parts with
the last saved snapshot instead of being a flag, so undoing back to the saved state clears it. The draft (model, parts, design id) persists to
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

The client renders one clean frame (selection glow switched off, camera re-framed on the model's bounding
box from the current viewing angle) and reads it back immediately, which works without
`preserveDrawingBuffer` and keeps the render loop fast. The square WebP is uploaded to
`PUT /api/designs/:id/thumbnail`; the API checks the file signature rather than trusting the declared
type, stores it behind a `StorageService` port (S3 adapter in production and docker compose, in-memory
adapter in tests) and serves it with an immutable cache header. The URL carries a version parameter, and
uploading a new thumbnail does not change `updatedAt`, so the list order reflects real edits.

### Performance

- The studio canvas renders on demand: a frame is drawn only when the camera moves, a finish or the
  selection changes, or a texture finishes loading. An idle studio uses no GPU time, which matters for
  laptop batteries and for software-rendered WebGL (it also keeps the CI e2e run fast).
- Every route except the landing page is lazily loaded; three.js and React Three Fiber are a separate
  chunk that only the studio and the landing preview request.
- Models are meshopt-compressed (the leg went from 9.2 MB to ~0.2 MB) and textures are 1K WebP
  (123 MB of source maps down to 3.5 MB).
- Studio lighting is built from light formers rendered once into an environment map, so no HDR is fetched.
- Contact shadows render a single frame per model instead of every frame.
- The landing page only loads the live 3D preview on large screens without `prefers-reduced-motion`;
  phones get a still frame of the same model, and desktops see it while three.js streams in.

## Known limitations

Deliberately out of scope for this project, and what a production version would add:

- **Password reset and email verification** need an email provider; the auth module is structured so a
  token-based reset flow can be added without touching sessions.
- **Rate limiting is in-memory**, which is correct for a single API instance. Several instances would
  share counters through a Redis-backed throttler storage.
- **Sessions last a fixed seven days** without refresh tokens. Logging out clears the cookie; revoking a
  stolen token early means changing the password, which bumps the session version.
- **Thumbnails are proxied through the API** to keep ownership checks in one place. At scale they would
  be served from a CDN with signed URLs.
