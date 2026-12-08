# Critiq AI

Critiq AI is a monorepo for an AI-assisted code review application. It includes a web app, a NestJS API, and shared workspace packages.

## Repository structure

- `apps/web` — web client
- `apps/api` — NestJS API, including authentication, repository integration, review, scanning, and AI modules
- `packages/ui` — shared UI components
- `packages/eslint-config` — shared lint configuration
- `packages/typescript-config` — shared TypeScript configuration

## Requirements

- Node.js 18 or newer
- pnpm 9 (the repository specifies pnpm 9.0.0)

## Setup

Install dependencies from the repository root:

```bash
pnpm install
```

## Development

Run the workspace development tasks:

```bash
pnpm dev
```

## Build, lint, and type checks

Run these from the repository root:

```bash
pnpm build
pnpm lint
pnpm check-types
```

## API

The API is located in `apps/api`. Its package scripts include development, build, lint, unit-test, and end-to-end-test commands. See [apps/api/package.json](apps/api/package.json) and the API's local README for details.

## Contributing

Keep changes scoped, run the checks relevant to your work, and avoid committing credentials or local environment files.
