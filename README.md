# PeopleDesk — Employee Management System

A simple, professional employee directory built to demonstrate Git and GitHub version-control workflows. The application supports employee registration, listing, searching, updating and deletion, with SQLite persistence.

## Features

- Create employee records with name, work email, department, job title, status and joining date.
- View employee records in a responsive dashboard with summary counts.
- Search by name, email, department or job title.
- Filter employees by Active, On Leave or Inactive status.
- Edit employee details and delete records after confirmation.
- Validate API input with Zod and enforce unique email addresses in SQLite.
- Seed a small set of sample records on first launch.

## Technology

- Next.js 15 App Router and React 19
- TypeScript
- SQLite using `better-sqlite3`
- Zod request validation
- Vitest validation tests

## Prerequisites

- Node.js 20.9 or later (Node.js 22 LTS recommended)
- npm
- Git

## Local setup

```bash
git clone https://github.com/YOUR-USERNAME/employee-management-system.git
cd employee-management-system
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000. On Windows PowerShell, copy the environment template with:

```powershell
Copy-Item .env.example .env.local
```

The database is created automatically at `data/employees.db`. The `data/` directory is intentionally ignored by Git because it contains local runtime data. To use another location, set `DATABASE_PATH` in `.env.local`.

## Available commands

```bash
npm run dev        # start development server
npm run typecheck  # TypeScript validation
npm test           # run automated validation tests
npm run lint       # run ESLint
npm run build      # create production build
npm start          # run production server
```

## API reference

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/employees` | List employees and summary statistics |
| GET | `/api/employees?search=term` | Search employee records |
| POST | `/api/employees` | Create an employee |
| PUT | `/api/employees/:id` | Update an employee |
| DELETE | `/api/employees/:id` | Delete an employee |

POST and PUT accept JSON with `firstName`, `lastName`, `email`, `department`, `jobTitle`, `status` and `joinedAt` (`YYYY-MM-DD`). Invalid input returns HTTP 400; duplicate email returns HTTP 409; missing records return HTTP 404.

## Git workflow used

The project is intended to be developed in feature branches rather than making every change directly on `main`.

```bash
# Start on main and create the initial project commit
git switch main
git add .
git commit -m "chore: initialize employee management project"

# Implement the employee creation flow
git switch -c feature/employee-registration
# Make and test the registration changes
git add .
git commit -m "feat: add employee registration"
git push -u origin feature/employee-registration

# Open a Pull Request on GitHub from feature/employee-registration into main.
# Review the diff, checks and description, then merge the PR on GitHub.

git switch main
git pull origin main

# Continue other features in separate branches
git switch -c feature/employee-list
# implement listing/search/filter, then commit and push

git switch main
git pull origin main
git switch -c feature/employee-update
# implement update flow, then commit and push

git switch main
git pull origin main
git switch -c feature/employee-delete
# implement delete flow, then commit and push
```

Suggested commit messages:

- `chore: initialize employee management project`
- `feat: add employee registration`
- `feat: display and search employee records`
- `feat: update employee details`
- `feat: add employee deletion flow`
- `test: cover employee input validation`
- `docs: add setup and Git workflow instructions`

Do not create artificial commits or claim a Pull Request was merged unless GitHub shows the real PR and merge result. The GitHub repository URL, PR URL and screenshots must be added after those actions are completed.

## Testing checklist

1. Run `npm run typecheck`, `npm test`, `npm run lint` and `npm run build`.
2. Create an employee with valid data and verify it appears in the table.
3. Try an invalid email and verify the form/API rejects it.
4. Try to create a second employee with the same email and verify the duplicate is rejected.
5. Search by name, email and department.
6. Filter by each status.
7. Edit an employee and verify the changed details persist after refresh.
8. Delete an employee and verify the record is removed after refresh.
9. Restart the app and verify SQLite records persist.
10. Verify the GitHub PR is merged into `main` and the default branch contains the final project.

## Evidence to capture for assessment

Save genuine screenshots in an `evidence/` folder (do not commit private data):

1. `01-dashboard.png` — dashboard with employee records.
2. `02-create-employee.png` — completed create form or newly created record.
3. `03-edit-employee.png` — edited record visible in the table.
4. `04-delete-confirmation.png` — delete confirmation or post-delete table.
5. `05-git-status-and-log.png` — terminal showing `git status` and `git log --oneline --graph --all`.
6. `06-feature-branches.png` — terminal showing `git branch -a`.
7. `07-pull-request.png` — GitHub PR page showing source branch and target `main`.
8. `08-merged-pull-request.png` — GitHub page showing the PR as merged.
9. `09-test-results.png` — terminal showing successful typecheck, tests, lint and build.

Only capture screenshots after the corresponding action has actually happened. Do not include credentials, tokens or personal employee information.

## Project summary

PeopleDesk is a small employee management application built with Next.js, TypeScript and SQLite. It supports employee registration, listing, search, status filtering, editing and deletion. SQLite provides persistent local storage, while Zod validates incoming API data and the database enforces unique email addresses. Git is used to track changes through meaningful commits and feature branches. GitHub hosts the repository and provides Pull Request review and merge history. Automated validation tests and manual CRUD checks are used to verify the implementation.

## Limitations

- This is a learning/demo application, not a production HR platform.
- It does not include authentication, role-based access, audit logs, backups or multi-user access control.
- Sample employee records are fictional. Replace them with no real personal data for assessment.
- SQLite is suitable for local demonstration; a multi-instance production deployment would need a database and storage strategy designed for that environment.
- The academy evaluator must be able to access the submitted repository/document link. The evaluator does not automatically execute the code.
