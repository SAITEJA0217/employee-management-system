import "server-only";
import Database from "better-sqlite3";
import fs from "node:fs";
import path from "node:path";

const configuredPath = process.env.DATABASE_PATH || "./data/employees.db";
const databasePath = path.isAbsolute(configuredPath)
  ? configuredPath
  : path.join(process.cwd(), configuredPath);

fs.mkdirSync(path.dirname(databasePath), { recursive: true });

const globalForDb = globalThis as typeof globalThis & { employeeDb?: Database.Database };
export const db = globalForDb.employeeDb ?? new Database(databasePath);
if (process.env.NODE_ENV !== "production") globalForDb.employeeDb = db;

db.pragma("journal_mode = WAL");
db.pragma("foreign_keys = ON");
db.exec(`
  CREATE TABLE IF NOT EXISTS employees (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    first_name TEXT NOT NULL,
    last_name TEXT NOT NULL,
    email TEXT NOT NULL COLLATE NOCASE UNIQUE,
    department TEXT NOT NULL,
    job_title TEXT NOT NULL,
    status TEXT NOT NULL CHECK (status IN ('Active', 'On Leave', 'Inactive')),
    joined_at TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );
`);

const count = db.prepare("SELECT COUNT(*) AS count FROM employees").get() as { count: number };
if (count.count === 0) {
  const insert = db.prepare(`INSERT INTO employees
    (first_name,last_name,email,department,job_title,status,joined_at)
    VALUES (@firstName,@lastName,@email,@department,@jobTitle,@status,@joinedAt)`);
  const seed = db.transaction(() => {
    [
      { firstName: "Aarav", lastName: "Sharma", email: "aarav.sharma@example.com", department: "Engineering", jobTitle: "Frontend Developer", status: "Active", joinedAt: "2024-02-12" },
      { firstName: "Diya", lastName: "Reddy", email: "diya.reddy@example.com", department: "Design", jobTitle: "Product Designer", status: "Active", joinedAt: "2023-11-06" },
      { firstName: "Kabir", lastName: "Mehta", email: "kabir.mehta@example.com", department: "Human Resources", jobTitle: "HR Associate", status: "On Leave", joinedAt: "2024-06-18" },
      { firstName: "Ananya", lastName: "Iyer", email: "ananya.iyer@example.com", department: "Finance", jobTitle: "Finance Analyst", status: "Active", joinedAt: "2022-09-01" },
      { firstName: "Rohan", lastName: "Kapoor", email: "rohan.kapoor@example.com", department: "Engineering", jobTitle: "Backend Developer", status: "Inactive", joinedAt: "2021-04-20" }
    ].forEach((employee) => insert.run(employee));
  });
  seed();
}
