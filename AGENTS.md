# Repository Guidelines

## Project Structure

`apps/web` contains React and Vite. Keep source in `src/`, imported assets in `src/assets/`, and directly served assets in `public/`. `apps/api` contains Laravel, with application code in `app/`, routes in `routes/`, views in `resources/views/`, and migrations in `database/migrations/`. Shared design references live in `images/`.

## Development Commands

Run from the root with Node.js 22.12+, pnpm 12, Composer 2, and PHP 8.4.1+ with `pdo_sqlite`.

- `pnpm composer run setup` installs dependencies, initializes local SQLite, runs migrations, and builds Laravel assets.
- `pnpm dev:web` and `pnpm dev:api` start the apps in separate terminals.
- `pnpm build:web` and `pnpm build:api` build assets. `pnpm web lint` runs Oxlint.

## Frontend

Use Atomic Design under `apps/web/src/components/`. Place primitives in `atoms/`, small combinations in `molecules/`, interface sections in `organisms/`, reusable layouts in `templates/`, and screens with real content in `pages/`. Use Tailwind CSS and shared theme tokens. Use two-space indentation and PascalCase component files. [Atomic Design methodology](https://atomicdesign.bradfrost.com/chapter-2/)

Every component needs a colocated test such as `Button.test.jsx`. Cover essential rendering and user-visible interactions or states, such as activation and disabled behavior. Tailwind is configured through the Vite plugin and shared tokens in `src/index.css`. Run Vitest and React Testing Library with `pnpm web test` or `pnpm web test:watch`.

### Colors and Typography

Define project colors only in the `@theme` palette in `apps/web/src/index.css`. Use the generated Tailwind utilities in components (for example, `bg-graphite`, `text-offwhite`, and `text-green-accent`); do not put hexadecimal colors directly in class names such as `bg-[#00090e]`. Add a named palette token before using a new color. The current palette is `graphite` (`#00090e`), `dark-gray` (`#171d1f`), `medium-gray` (`#888888`), `petroleum` (`#132e35`), `offwhite` (`#e1e1e1`), `light-gray` (`#bcbcbc`), `green-accent` (`#81fe88`), and `error` (`#ffb4ab`).

Use the nearest built-in Tailwind font-size token instead of arbitrary sizes such as `text-[15px]`. Common choices are `text-xs` (12px), `text-sm` (14px), `text-base` (16px), `text-lg` (18px), `text-xl` (20px), `text-2xl` (24px), and `text-3xl` (30px). Use `leading-*` utilities when a design needs a different line height. Keep Prompt as the shared `font-sans` token, and do not resize the root font to scale layouts.

## Backend

Keep client and server responsibilities separate. Make requests self-contained, independent of server-side conversational sessions. Let intermediaries such as proxies operate without clients knowing which layer serves a request. Declare cacheability with HTTP headers. Code on demand is optional. [REST architectural constraints](https://www-dev.ics.uci.edu/~fielding/pubs/dissertation/rest_arch_style.htm)

Expose resources at noun-based URIs such as `/api/products/{id}`. Use HTTP methods according to their safe and idempotent semantics, with appropriate status codes and headers, such as `201 Created` with `Location` for a newly created resource. Accept and return resource representations with explicit media types, consistent error bodies, and hypermedia controls for available next actions.

Follow Laravel’s `.editorconfig`, use four-space PHP indentation and PascalCase classes, and check formatting with `pnpm --dir apps/api exec ./vendor/bin/pint --test`. Put PHPUnit `*Test.php` files in `tests/Feature` or `tests/Unit`. Test endpoint status, headers, and response bodies with `pnpm api test`.

## Commits and Pull Requests

Use Conventional Commits across the workspace. Prefer `web` and `api` scopes for app-specific changes, as in `feat(web): add product card` and `fix(api): return 404 for missing products`. Mark breaking changes with `!` or a `BREAKING CHANGE:` footer. [Conventional Commits 1.0.0](https://www.conventionalcommits.org/en/v1.0.0/)

Summarize changes and checks in pull requests. Link relevant issues, include screenshots for visible changes, and commit affected lockfiles. Keep local `.env` files and SQLite databases out of Git.
