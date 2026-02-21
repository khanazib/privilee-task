# Playwright UI and API testing with CI/CD – Test Automation

This repo has Playwright tests for the [Privilee map](https://staging-website.privilee.ae/map) and the [GoREST](https://gorest.co.in/) API. UI tests use a page object model; API tests use a small client in `api/GoRestClient.js`. CI runs the full suite on push/PR and uploads reports as artifacts.

---

## Quick start

```bash
git clone <repo-url>
cd <repo-folder>
npm ci
npx playwright install --with-deps
npm test
```

After a run, `npm run report` opens the Playwright HTML report. For Allure you need Java installed; then run `npm run allure:generate` and `npm run allure:open`.

## Prerequisites

- Node.js 18+ (LTS is fine)
- npm
- Java only if you want Allure reports; the default Playwright report works without it

## Setup

```bash
npm ci
npx playwright install --with-deps
```

The second command installs the browsers (needed for UI tests).

## Running tests

| Command | Description |
|--------|-------------|
| `npm test` | Run all tests (UI + API) |
| `npm run test:ui` | Run tests in Playwright UI mode |
| `npm run test:headed` | Run tests in headed browser |
| `npm run test:api` | Run only API tests |
| `npm run test:ui-only` | Run only UI tests |

## Reports

- **Playwright report** – `playwright-report/`, open with `npm run report`. Has screenshots and videos on failure.
- **Allure** – results in `allure-results/`; needs Java. Run `npm run allure:generate` then `npm run allure:open`.

CI runs on push/PR to `main` (and can be triggered manually from Actions). When a run fails, the job goes red but artifacts are still uploaded: `playwright-report`, `test-results`, and Allure. If GitHub Pages is enabled (Settings → Pages → Source: GitHub Actions), the Playwright report is also published there.

For GoREST in CI: the API can return 403 without a token. To get API and performance tests passing in CI, add a repo secret `GOREST_ACCESS_TOKEN` (create a token at [gorest.co.in](https://gorest.co.in/my-account/access-tokens)).

## Project structure

```
├── api/
│   └── GoRestClient.js      # GoREST API client
├── pages/
│   ├── MapPage.js           # Map page: filters, search, venues
│   └── LeadCaptureModal.js  # Lead capture form in venue modal
├── tests/
│   ├── api/                 # GoREST API specs
│   │   ├── gorest.users.spec.js
│   │   ├── gorest.posts.spec.js
│   │   ├── gorest.todos.spec.js
│   │   └── gorest.negative.spec.js
│   └── ui/                  # Privilee map UI specs
│       ├── map.search.spec.js
│       ├── map.filters.spec.js
│       ├── map.clear-filters.spec.js
│       ├── map.user.onboarding.spec.js
│       ├── map-performance-case.spec.js
│       └── map-data-accuracy.spec.js
├── utils/
│   └── mapHelpers.js
├── playwright.config.js
└── package.json
```

## What’s covered

**UI (Privilee map)**  
Search (venue search and result), filters (e.g. Dubai), clear filters, lead capture modal (validation + submit), map load performance, and search result accuracy (e.g. searching “Taj” returns links that actually contain that keyword). All of that lives under `tests/ui/`.

**API (GoREST)**  
Uses Playwright’s request API and `api/GoRestClient.js`. The same CI workflow runs UI and API together. GoREST is public and can sometimes block or throttle CI (403/429); in CI we skip API tests when we get those so the pipeline stays usable. Locally they run as normal.

| Endpoint / scenario | Spec | Checked |
|--------------------|------|--------|
| `GET /public/v2/users` | `gorest.users.spec.js` | 200, JSON array, objects with `id`, `name`, `email`, `gender`, `status` |
| `GET /public/v2/posts` | `gorest.posts.spec.js` | 200, array, objects with `id`, `user_id`, `title`, `body` |
| `GET /public/v2/users/7373665/posts` | `gorest.posts.spec.js` | 200, array, `user_id` = 7373665 when non-empty |
| `GET /public/v2/todos` | `gorest.todos.spec.js` | 200, array, objects with `id`, `user_id`, `title`, `status`, `due_on` |
| Invalid id, bad path, empty posts | `gorest.negative.spec.js` | 404 + message; 200 + [] for posts |

Base URL: `https://gorest.co.in`.

## License

ISC
