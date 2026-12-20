# PeopleDesk — Employee Management System

PeopleDesk is a full-stack employee directory and department management web application built to demonstrate clean Git and GitHub version-control workflows. It provides employee CRUD operations, department-level analytics, interactive filtering, Zod request validation, and local SQLite persistence.

## Problem Statement and Objectives

Small teams and learning projects often struggle with fragmented employee records and ad-hoc code changes without structured version control. PeopleDesk addresses both needs by:

- Providing a centralized, persistent employee directory with department visibility and status tracking.
- Enforcing strict input validation and unique work email constraints at the API and database layers.
- Demonstrating a disciplined Git feature-branch and Pull Request workflow with automated typechecking, linting, unit tests, and production builds.

## Features

- **Employee CRUD**: Create, view, edit, and delete employee records (`firstName`, `lastName`, `email`, `department`, `jobTitle`, `status`, `joinedAt`).
- **Summary & Department Overview**: Live summary cards (`Total employees`, `Active`, `On leave`, `Inactive`) and a `Department overview` grid showing total and active headcounts per department.
- **Search & Multi-Filter**: Debounced search across name, email, department, and job title, combined with status filtering (`Active`, `On Leave`, `Inactive`) and department filtering (via overview cards or the table dropdown).
- **Validation & Data Integrity**: Zod schema validation (`employeeSchema`) on `POST` and `PUT` requests, HTTP `400` for invalid payloads, HTTP `409` for duplicate emails (`COLLATE NOCASE UNIQUE`), and HTTP `404` for missing records.
- **Automatic Seeding**: Seeds 5 sample employee records on first launch when the `employees` table is empty.

## Technology Stack

- **Framework**: Next.js 15 (`15.5.31`, App Router) and React 19 (`19.1.0`)
- **Language**: TypeScript (`5.8.3`)
- **Database**: SQLite via `better-sqlite3` (`11.10.0`) in WAL mode
- **Validation**: Zod (`4.6.7`)
- **Testing & Quality**: Vitest (`4.1.12`), ESLint (`9.29.0` with `eslint-config-next`)

## Architecture and Project Structure

PeopleDesk follows the Next.js App Router architecture with a React client dashboard, Node.js runtime API route handlers, and a server-only SQLite data access layer:

```text
employee-management-system/
├── app/
│   ├── api/employees/
│   │   ├── route.ts              # GET (list, stats, departments) & POST (create)
│   │   └── [id]/route.ts         # PUT (update) & DELETE (remove)
│   ├── globals.css               # Dashboard and responsive layout styles
│   ├── layout.tsx                # Root layout and metadata
│   └── page.tsx                  # Server page rendering EmployeeDashboard
├── components/
│   └── employee-dashboard.tsx    # Interactive dashboard, filters, and modal form
├── lib/
│   ├── db.ts                     # SQLite connection, schema init, and seed data
│   ├── employees.ts              # Queries, mutations, status & department aggregations
│   ├── types.ts                  # TypeScript types (Employee, EmployeeInput)
│   └── validation.ts             # Zod schema (employeeSchema)
├── tests/
│   └── validation.test.ts        # 10 unit tests for employeeSchema
├── evidence/                     # Screenshot evidence checklist and captures
├── .env.example                  # Environment variable template
└── package.json                  # Scripts and dependencies
```

## Installation and Setup

### Prerequisites

- Node.js 20.9 or later (Node.js 22 LTS recommended)
- npm
- Git

### Local Setup

```bash
git clone https://github.com/SAITEJA0217/employee-management-system.git
cd employee-management-system
npm install
cp .env.example .env.local
npm run dev
```

On Windows PowerShell, copy the environment template with:

```powershell
Copy-Item .env.example .env.local
```

Open `http://localhost:3000` in your browser.

## Environment Configuration

`.env.example` defines the optional database path configuration:

```env
# Optional. Defaults to ./data/employees.db
DATABASE_PATH=./data/employees.db
```

`.env.local` and `data/*.db*` are ignored by `.gitignore` so local runtime data and environment files are never committed.

## Database Information

- **Engine**: SQLite (`better-sqlite3`) with `journal_mode = WAL` and `foreign_keys = ON`.
- **Table (`employees`)**:
  - `id` (`INTEGER PRIMARY KEY AUTOINCREMENT`)
  - `first_name`, `last_name` (`TEXT NOT NULL`)
  - `email` (`TEXT NOT NULL COLLATE NOCASE UNIQUE`)
  - `department`, `job_title` (`TEXT NOT NULL`)
  - `status` (`TEXT NOT NULL CHECK (status IN ('Active', 'On Leave', 'Inactive'))`)
  - `joined_at` (`TEXT NOT NULL`)
  - `created_at`, `updated_at` (`TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP`)
- **Seeding**: Automatically inserts 5 fictional sample employees on first run if `employees` is empty.

## API Documentation

| Method | Endpoint | Purpose |
|---|---|---|
| `GET` | `/api/employees` | List all employees, status stats, and department stats |
| `GET` | `/api/employees?search=term` | Search employees by name, email, department, or job title |
| `POST` | `/api/employees` | Create a new employee (`201 Created`) |
| `PUT` | `/api/employees/:id` | Update an existing employee (`200 OK`) |
| `DELETE` | `/api/employees/:id` | Delete an employee (`200 OK`) |

`POST` and `PUT` validate JSON bodies with `employeeSchema` (`firstName`, `lastName`, `email`, `department`, `jobTitle`, `status`, `joinedAt` in `YYYY-MM-DD`). Invalid payloads return `400`, duplicate emails return `409`, and missing IDs return `404`.

## Testing Instructions

Run the automated quality and build checks:

```bash
npm run typecheck  # TypeScript type validation (tsc --noEmit)
npm run lint       # ESLint check (eslint .)
npm test           # Vitest unit tests (tests/validation.test.ts)
npm run build      # Next.js production build
```

### Manual Verification Checklist

1. Create an employee with valid data and verify it appears in the table and updates summary/department counts.
2. Submit an invalid email and verify form/API rejection (`400`).
3. Submit a duplicate email and verify rejection (`409`).
4. Search by name, email, department, or job title.
5. Filter by status (`Active`, `On Leave`, `Inactive`) and by department (card click and dropdown).
6. Edit an employee and verify changes persist after page reload.
7. Delete an employee after confirmation and verify removal persists after reload.

## Git Branching Workflow and PR History

Changes are developed on dedicated feature or documentation branches created from `main` and merged via GitHub Pull Requests:

1. **Initial Project** (`bcfd369`) — `chore: initialize PeopleDesk employee management system`
2. **Pull Request #1** ([PR #1](https://github.com/SAITEJA0217/employee-management-system/pull/1), `5f58143`, `feature/employee-validation` → `main`) — `test: expand employee validation coverage` (`3490a79`)
3. **Pull Request #2** ([PR #2](https://github.com/SAITEJA0217/employee-management-system/pull/2), `09a976c`, `feature/department-management` → `main`) — `feat: add department management dashboard` (`b6d20ad`)
4. **Pull Request #3** (`docs/update-project-readme` → `main`) — `docs: update project README for final submission` (pending review/merge)

Standard branch workflow:

```bash
git switch main
git pull origin main
git switch -c feature/<branch-name>
# implement, test, commit, and push
git push -u origin feature/<branch-name>
# open and merge PR on GitHub, then clean up:
git switch main
git pull origin main
git branch -d feature/<branch-name>
git push origin --delete feature/<branch-name>
git fetch --prune
```

## Screenshot Gallery (`evidence/`)

Capture and store genuine screenshots in the [`evidence/`](evidence/README.md) directory (do not commit private or sensitive data):

| # | File | Description |
|---|---|---|
| 1 | `evidence/01-github-homepage.png` | GitHub repository homepage |
| 2 | `evidence/02-git-commit-history.png` | Terminal showing `git log --oneline --graph --all` |
| 3 | `evidence/03-pr-1-merged.png` | Pull Request #1 showing merged status |
| 4 | `evidence/04-pr-2-merged.png` | Pull Request #2 showing merged status |
| 5 | `evidence/05-pr-3-merged.png` | Pull Request #3 showing merged status (after merge) |
| 6 | `evidence/06-peopledesk-dashboard.png` | PeopleDesk main dashboard |
| 7 | `evidence/07-department-overview.png` | Department overview cards |
| 8 | `evidence/08-department-filtering.png` | Filtered employee table by department |
| 9 | `evidence/09-employee-crud.png` | Employee add/edit/delete workflow |
| 10 | `evidence/10-validation-tests.png` | Vitest validation test results |
| 11 | `evidence/11-lint-and-typecheck.png` | ESLint and TypeScript typecheck results |
| 12 | `evidence/12-production-build.png` | Next.js production build output |
| 13 | `evidence/13-clean-git-status.png` | Final clean `git status` on `main` |

## Limitations

- Designed as a learning/demonstration application rather than a production HR platform.
- Does not include authentication, role-based access control, or audit logging.
- Uses local SQLite storage with fictional sample data.
