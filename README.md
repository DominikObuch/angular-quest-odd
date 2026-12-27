# Angular Quest

**Angular Quest** is an interactive Angular learning platform built as a team project for the **RS School Angular 2026 Q4** course (**ODD Developers**). Students can study core Angular topics, take quizzes, solve practice tasks, track their learning progress, and publish community coding challenges.

- **Live Demo (GitHub Pages):** [dominikobuch.github.io/angular-quest-odd](https://dominikobuch.github.io/angular-quest-odd/)
- **Task Board (Linear):** [angular-quest-odd-developers](https://linear.app/angular-quest-odd-developers)

## Tech Stack

- **Framework:** Angular 22 (Standalone Components, Signals API, SCSS)
- **Language:** TypeScript (strict mode)
- **Reactive Programming:** RxJS
- **Unit Testing:** Vitest
- **Linting:** ESLint with `angular-eslint`
- **Formatting:** Prettier
- **Git Hooks:** Husky with lint-staged

## Prerequisites

- **Node.js:** `v22.23.4` (LTS — see `.nvmrc`)
- **npm:** `10.x`

If you use `nvm`:

```bash
nvm use
```

## Getting Started

1. Clone the repository and switch to the active sprint branch:

```bash
git clone git@github.com:DominikObuch/angular-quest-odd.git
cd angular-quest-odd
git checkout sprint-1
```

2. Install dependencies:

```bash
npm install
```

3. Run the local development server:

```bash
npm start
```

Open `http://localhost:4200/` in your browser. The application reloads automatically on source changes.

## Available Scripts

| Command                 | Description                                                             |
| ----------------------- | ----------------------------------------------------------------------- |
| `npm start`             | Starts the local Angular development server on `http://localhost:4200/` |
| `npm run build`         | Compiles the application into `dist/`                                   |
| `npm run watch`         | Builds the application in development watch mode                        |
| `npm test`              | Runs unit tests via Vitest                                              |
| `npm run test:ci`       | Runs unit tests once, without watch mode                                |
| `npm run test:coverage` | Runs unit tests once and enforces at least 80% coverage per file        |
| `npm run lint`          | Runs ESLint on TypeScript files and Angular templates                   |
| `npm run lint:fix`      | Runs ESLint and fixes the issues it can                                 |
| `npm run format`        | Formats all files with Prettier                                         |
| `npm run format:check`  | Checks formatting without changing files                                |

## Git Workflow

This project follows the RS School sprint branching strategy and [RS School Git Commit Convention](https://rs.school/docs/git-convention):

1. `main` holds reviewed sprint milestones.
2. Each sprint has a base branch (`sprint-1` from `main`, `sprint-N` from `sprint-(N-1)`).
3. Each task is implemented on a dedicated feature branch branched from the current sprint branch and merged back via Pull Request after team review.
4. At the end of a sprint, an unmerged Pull Request is opened from `sprint-N` into the previous base branch for Cross-Check / mentor review.
