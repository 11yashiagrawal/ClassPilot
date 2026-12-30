# ClassPilot

ClassPilot turns a teacher's lecture notes into a checked assignment, then collects, marks and analyses the students' answers.

It is under construction. At the moment the website, API and worker start, but have no features.

## Structure

| Folder          | What it is                                             |
| --------------- | ------------------------------------------------------ |
| `apps/web`      | Next.js website                                        |
| `apps/api`      | Express API, answers requests                          |
| `apps/worker`   | Runs slow background jobs                              |
| `packages/core` | Rules and types shared by the apps, with no frameworks |

Apps import packages. Apps never import each other, and `core` never imports a framework or database. ESLint enforces both rules.

## Run it

You need Node 24.

```bash
corepack enable pnpm
pnpm install
cp .env.example .env
pnpm dev
```

The website is at http://localhost:3000 and the API at http://localhost:4000.

## Check it

| Command             | What it checks                 |
| ------------------- | ------------------------------ |
| `pnpm lint`         | Code rules                     |
| `pnpm typecheck`    | Types in every app and package |
| `pnpm test`         | Tests                          |
| `pnpm build`        | Production build               |
| `pnpm format:check` | Formatting                     |
