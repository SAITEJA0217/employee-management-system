import { db } from "@/lib/db";
import type { Employee, EmployeeInput } from "@/lib/types";

type EmployeeRow = {
  id: number; first_name: string; last_name: string; email: string;
  department: string; job_title: string; status: Employee["status"];
  joined_at: string; created_at: string; updated_at: string;
};

function mapEmployee(row: EmployeeRow): Employee {
  return {
    id: row.id, firstName: row.first_name, lastName: row.last_name,
    email: row.email, department: row.department, jobTitle: row.job_title,
    status: row.status, joinedAt: row.joined_at,
    createdAt: row.created_at, updatedAt: row.updated_at,
  };
}

export function listEmployees(search = ""): Employee[] {
  const term = `%${search.trim()}%`;
  const rows = db.prepare(`SELECT * FROM employees
    WHERE first_name LIKE ? OR last_name LIKE ? OR email LIKE ? OR department LIKE ? OR job_title LIKE ?
    ORDER BY created_at DESC, id DESC`).all(term, term, term, term, term) as EmployeeRow[];
  return rows.map(mapEmployee);
}

export function getEmployee(id: number): Employee | null {
  const row = db.prepare("SELECT * FROM employees WHERE id = ?").get(id) as EmployeeRow | undefined;
  return row ? mapEmployee(row) : null;
}

export function createEmployee(input: EmployeeInput): Employee {
  const result = db.prepare(`INSERT INTO employees
    (first_name,last_name,email,department,job_title,status,joined_at)
    VALUES (@firstName,@lastName,@email,@department,@jobTitle,@status,@joinedAt)`).run(input);
  return getEmployee(Number(result.lastInsertRowid))!;
}

export function updateEmployee(id: number, input: EmployeeInput): Employee | null {
  const result = db.prepare(`UPDATE employees SET first_name=@firstName,last_name=@lastName,
    email=@email,department=@department,job_title=@jobTitle,status=@status,
    joined_at=@joinedAt,updated_at=CURRENT_TIMESTAMP WHERE id=@id`).run({ ...input, id });
  return result.changes ? getEmployee(id) : null;
}

export function deleteEmployee(id: number): boolean {
  return db.prepare("DELETE FROM employees WHERE id = ?").run(id).changes > 0;
}

export function getEmployeeStats() {
  const rows = db.prepare(`SELECT status, COUNT(*) AS count FROM employees GROUP BY status`).all() as { status: Employee["status"]; count: number }[];
  const counts = { Active: 0, "On Leave": 0, Inactive: 0 };
  rows.forEach((row) => { counts[row.status] = row.count; });
  return { total: counts.Active + counts["On Leave"] + counts.Inactive, ...counts };
}

export function getDepartmentStats() {
  const rows = db.prepare(`
    SELECT
      department,
      COUNT(*) AS total,
      SUM(CASE WHEN status = 'Active' THEN 1 ELSE 0 END) AS active
    FROM employees
    GROUP BY department
    ORDER BY department ASC
  `).all() as {
    department: string;
    total: number;
    active: number;
  }[];

  return rows;
}
