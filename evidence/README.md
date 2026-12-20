# Screenshot Evidence Checklist

Capture each screenshot manually after the corresponding action is completed. Save the PNG files in this `evidence/` directory using the exact filenames below. Do not commit private data, tokens, or credentials.

| # | Filename | Status | How to Capture |
|---|---|---|---|
| 1 | `01-github-homepage.png` | Pending | Open https://github.com/SAITEJA0217/employee-management-system in your browser and capture the repository homepage showing the file tree and README. |
| 2 | `02-git-commit-history.png` | Pending | In PowerShell inside `employee-management-system`, run `git log --oneline --graph --all` and capture the terminal output. |
| 3 | `03-pr-1-merged.png` | Pending | Open https://github.com/SAITEJA0217/employee-management-system/pull/1 and capture the merged PR header and commit summary. |
| 4 | `04-pr-2-merged.png` | Pending | Open https://github.com/SAITEJA0217/employee-management-system/pull/2 and capture the merged PR header and commit summary. |
| 5 | `05-pr-3-merged.png` | Pending | After PR #3 (`docs/update-project-readme` → `main`) is reviewed and merged, open the PR page on GitHub and capture its merged state. |
| 6 | `06-peopledesk-dashboard.png` | Pending | Run `npm run dev`, open `http://localhost:3000`, and capture the full PeopleDesk dashboard with summary cards and employee table. |
| 7 | `07-department-overview.png` | Pending | Capture the **Department overview** cards showing employee counts and active counts per department. |
| 8 | `08-department-filtering.png` | Pending | Click a department card (or select a department from the dropdown) and capture the filtered table and highlighted card. |
| 9 | `09-employee-crud.png` | Pending | Open the **Add employee** or **Edit employee** modal (or capture the updated table with the status notice banner after create/edit/delete). |
| 10 | `10-validation-tests.png` | Pending | Run `npm test` in PowerShell and capture the passing Vitest output (10/10 tests). |
| 11 | `11-lint-and-typecheck.png` | Pending | Run `npm run typecheck; npm run lint` in PowerShell and capture both passing commands. |
| 12 | `12-production-build.png` | Pending | Run `npm run build` in PowerShell and capture the Next.js production build route summary. |
| 13 | `13-clean-git-status.png` | Pending | After merging PR #3 and syncing `main`, run `git status` on `main` and capture `nothing to commit, working tree clean`. |
