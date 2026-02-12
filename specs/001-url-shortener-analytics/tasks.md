# Tasks: URL Shortener with Analytics

**Input**: Design documents from `/home/vo.trong.thanh@sun-asterisk.com/Project/short-link/specs/001-url-shortener-analytics/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: No test tasks are generated as they were not explicitly requested.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Web app**: `backend/src/`, `frontend/src/`

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure for both frontend and backend.

- [X] T001 Create project structure per implementation plan (`backend/` and `frontend/` directories).
- [X] T002 [P] Initialize Python project with FastAPI in `backend/`. Create `backend/src/main.py` and `backend/requirements.txt`.
- [X] T003 [P] Initialize Next.js project in `frontend/`.
- [X] T004 [P] Configure linting and formatting tools for both Python (e.g., Black, Flake8) and JavaScript/TypeScript (e.g., ESLint, Prettier).

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented.

- [X] T005 [P] Backend: Create mock data files `backend/src/data/urls.json` and `backend/src/data/clicks.json`.
- [X] T006 [P] Backend: Implement Pydantic models for `URL` and `Click` in `backend/src/models/schemas.py` based on `data-model.md`.
- [X] T007 Backend: Create a data access service in `backend/src/services/mock_db.py` to read from and write to the mock JSON files.
- [X] T008 Backend: Setup basic FastAPI application in `backend/src/main.py` with CORS middleware to allow requests from the frontend.
- [X] T009 [P] Frontend: Set up API client service in `frontend/src/services/api.ts` to communicate with the backend.
- [X] T010 [P] Frontend: Create basic page layout and navigation components in `frontend/src/components/layout/`.

**Checkpoint**: Foundation ready - user story implementation can now begin.

---

## Phase 3: User Story 1 - Create a Short URL (Priority: P1) 🎯 MVP

**Goal**: Allow users to generate a short link from a long URL and be redirected.

**Independent Test**: A user can paste a URL, get a short link, and use the short link to navigate to the original URL.

### Implementation for User Story 1

- [X] T011 [US1] Backend: Implement `POST /api/v1/urls` endpoint in `backend/src/api/urls.py` to create a new short URL.
- [X] T012 [US1] Backend: Implement `GET /{short_code}` endpoint in `backend/src/main.py` to handle redirection and log the click event.
- [X] T013 [P] [US1] Frontend: Create the URL submission form component in `frontend/src/components/shorten/URLForm.tsx`.
- [X] T014 [P] [US1] Frontend: Create the result display component in `frontend/src/components/shorten/URLResult.tsx`.
- [X] T015 [US1] Frontend: Implement the main page in `frontend/src/app/page.tsx` to integrate the form and result components.

**Checkpoint**: User Story 1 is fully functional and testable independently.

---

## Phase 4: User Story 2 - View Link Analytics (Priority: P2)

**Goal**: Allow users to see detailed analytics for their created links.

**Independent Test**: After creating and clicking a link, the user can visit a management page and see accurate click counts, referrers, and device types for that link.

### Implementation for User Story 2

- [X] T016 [US2] Backend: Implement `GET /api/v1/urls/{short_code}` endpoint in `backend/src/api/urls.py` to return detailed information for a single URL, including its click analytics.
- [X] T017 [P] [US2] Frontend: Create a component to display a list of user-created links in `frontend/src/components/analytics/LinkList.tsx`.
- [X] T018 [P] [US2] Frontend: Create a component for the detailed analytics view in `frontend/src/components/analytics/LinkDetail.tsx`.
- [X] T019 [US2] Frontend: Create the "My Links" page at `frontend/src/app/my-links/page.tsx` to display the list of links.
- [X] T020 [US2] Frontend: Implement dynamic routing to a details page, e.g., `frontend/src/app/my-links/[short_code]/page.tsx`, to show the detailed analytics view.

**Checkpoint**: User Stories 1 AND 2 should both work independently.

---

## Phase 5: User Story 3 - View Analytics Dashboard (Priority: P3)

**Goal**: Provide a high-level dashboard summarizing performance across all links.

**Independent Test**: The dashboard page correctly displays aggregated data, including daily/weekly charts and a list of top-performing links.

### Implementation for User Story 3

- [X] T021 [US3] Backend: Implement `GET /api/v1/analytics/dashboard` endpoint in `backend/src/api/analytics.py` to provide aggregated data for the dashboard.
- [X] T022 [P] [US3] Frontend: Create a chart component for daily/weekly clicks in `frontend/src/components/dashboard/ClicksChart.tsx`.
- [X] T023 [P] [US3] Frontend: Create a component to display the top links list in `frontend/src/components/dashboard/TopLinks.tsx`.
- [X] T024 [US3] Frontend: Implement the main dashboard page at `frontend/src/app/dashboard/page.tsx`, integrating the chart and top links components.

**Checkpoint**: All user stories are now independently functional.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories.

- [X] T025 [P] Documentation: Update `README.md` files for both `frontend` and `backend` with detailed setup and run instructions.
- [X] T026 Code cleanup and refactoring across the project.
- [X] T027 [P] Add comprehensive error handling and user feedback messages on the frontend.
- [X] T028 Validate the full user flow by following `quickstart.md`.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: Can start immediately.
- **Foundational (Phase 2)**: Depends on Setup completion. Blocks all user stories.
- **User Stories (Phase 3-5)**: Depend on Foundational phase completion.
- **Polish (Phase 6)**: Depends on all user stories being complete.

### User Story Dependencies

- **User Story 1 (P1)**: Starts after Foundational. No dependencies on other stories.
- **User Story 2 (P2)**: Starts after Foundational. Depends on the ability to create links (US1).
- **User Story 3 (P3)**: Starts after Foundational. Depends on data from US1 and US2.

### Parallel Opportunities

- **Setup**: `T002`, `T003`, `T004` can run in parallel.
- **Foundational**: `T005`, `T006`, `T009`, `T010` can run in parallel.
- **User Stories**: Once the foundational phase is complete, frontend and backend tasks within each user story can be worked on in parallel. Different user stories can be developed sequentially as they have dependencies.
  - **US1**: `T013` and `T014` can be done in parallel with `T011` and `T012`.
  - **US2**: `T017` and `T018` can be done in parallel with `T016`.
  - **US3**: `T022` and `T023` can be done in parallel with `T021`.

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational
3. Complete Phase 3: User Story 1
4. **STOP and VALIDATE**: Test User Story 1 independently.

### Incremental Delivery

1. Complete Setup + Foundational.
2. Add User Story 1 → Test → MVP is ready.
3. Add User Story 2 → Test.
4. Add User Story 3 → Test.
5. Complete Polish phase.
