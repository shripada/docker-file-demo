# Docker Image Specs

This project is a small TypeScript Node.js API. The repository currently contains a staged, multi-stage Docker build in `dockerfile`.

## Non-staged image spec

A non-staged image uses a single image for install, build, and runtime.

- Base image: `node:20-alpine`
- Copies project files and source into one container layer sequence
- Runs `npm ci` and `npm run build` in the same image that will be shipped
- Starts the app with `node dist/index.js`

Typical tradeoffs:

- Larger final image because build tools and development dependencies remain in the runtime image
- Simpler Dockerfile structure
- Broader attack surface because unnecessary files are retained

## Staged image spec

The current `dockerfile` uses two stages:

- `builder`: installs dependencies and compiles TypeScript to `dist/`
- `runner`: copies only the compiled output into the final runtime image

Current staged build characteristics:

- Base image for both stages: `node:20-alpine`
- Build stage sets `WORKDIR /app` and `PORT=3000`
- Build inputs: `package.json`, `package-lock.json`, `tsconfig.json`, and `src/`
- Build command: `npm ci` then `npm run build`
- Final image contains only `dist/`
- Runtime command: `node dist/index.js`
- Exposed port: `3000`

Benefits of the staged build:

- Smaller runtime image
- Cleaner separation between build-time and runtime concerns
- Better security posture because unnecessary build artifacts are excluded

## Build note

Because the file is named `dockerfile` instead of the default `Dockerfile`, build it with:

```bash
docker build -f dockerfile -t node-app-staged .
```
