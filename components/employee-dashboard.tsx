"use client";

import { FormEvent, useCallback, useEffect, useMemo, useState } from "react";
import type { Employee } from "@/lib/types";

type Stats = { total: number; Active: number; "On Leave": number; Inactive: number };
type DepartmentStat = {
  department: string;
  total: number;
  active: number;
};
type FormState = { firstName: string; lastName: string; email: string; department: string; jobTitle: string; status: Employee["status"]; joinedAt: string };
const emptyForm: FormState = { firstName: "", lastName: "", email: "", department: "Engineering", jobTitle: "", status: "Active", joinedAt: new Date().toISOString().slice(0, 10) };

function initials(employee: Employee) { return `${employee.firstName[0] ?? ""}${employee.lastName[0] ?? ""}`.toUpperCase(); }
function formatDate(value: string) { return new Date(`${value}T00:00:00`).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }); }

export default function EmployeeDashboard() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [stats, setStats] = useState<Stats>({ total: 0, Active: 0, "On Leave": 0, Inactive: 0 });
  const [departments, setDepartments] = useState<DepartmentStat[]>([]);
  const [departmentFilter, setDepartmentFilter] = useState("All departments");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All statuses");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Employee | null>(null);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState("");

  const loadEmployees = useCallback(async () => {
    setLoading(true);
    try {
      const response = await fetch(`/api/employees?search=${encodeURIComponent(search)}`, { cache: "no-store" });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Unable to load employees.");
      setEmployees(data.employees);
      setStats(data.stats);
      setDepartments(data.departments ?? []);
      setError("");
    } catch (err) { setError(err instanceof Error ? err.message : "Something went wrong."); }
    finally { setLoading(false); }
  }, [search]);

  useEffect(() => { const timer = window.setTimeout(() => void loadEmployees(), 180); return () => window.clearTimeout(timer); }, [loadEmployees]);

  const visibleEmployees = useMemo(() => {
    return employees.filter((employee) => {
      const matchesStatus =
        statusFilter === "All statuses" ||
        employee.status === statusFilter;

      const matchesDepartment =
        departmentFilter === "All departments" ||
        employee.department === departmentFilter;

      return matchesStatus && matchesDepartment;
    });
  }, [employees, statusFilter, departmentFilter]);
  function openCreate() { setEditing(null); setForm(emptyForm); setModalOpen(true); }
  function openEdit(employee: Employee) {
    setEditing(employee);
    setForm({ firstName: employee.firstName, lastName: employee.lastName, email: employee.email, department: employee.department, jobTitle: employee.jobTitle, status: employee.status, joinedAt: employee.joinedAt });
    setModalOpen(true);
  }

  async function submitForm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setSaving(true); setNotice("");
    try {
      const response = await fetch(editing ? `/api/employees/${editing.id}` : "/api/employees", {
        method: editing ? "PUT" : "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Unable to save employee.");
      setModalOpen(false); setNotice(editing ? "Employee details updated." : "Employee added successfully.");
      await loadEmployees();
    } catch (err) { setNotice(err instanceof Error ? err.message : "Unable to save employee."); }
    finally { setSaving(false); }
  }

  async function removeEmployee(employee: Employee) {
    if (!window.confirm(`Delete ${employee.firstName} ${employee.lastName}? This action cannot be undone.`)) return;
    try {
      const response = await fetch(`/api/employees/${employee.id}`, { method: "DELETE" });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Unable to delete employee.");
      setNotice("Employee deleted."); await loadEmployees();
    } catch (err) { setNotice(err instanceof Error ? err.message : "Unable to delete employee."); }
  }

  return <main className="shell">
    <aside className="sidebar">
      <a className="brand" href="#top"><span className="brand-mark">P</span><span>PeopleDesk<small>PEOPLE OPERATIONS</small></span></a>
      <div className="nav-label">WORKSPACE</div>
      <a className="nav-item active" href="#employees"><span>▦</span> Employees</a>
      <div className="sidebar-bottom"><div className="help-card"><div className="help-icon">?</div><strong>Need a hand?</strong><p>Manage your team records in one place.</p></div><div className="profile"><div className="profile-avatar">AD</div><div><strong>Admin User</strong><small>Workspace admin</small></div><span className="profile-more">···</span></div></div>
    </aside>

    <section className="main-area" id="top">
      <header className="topbar"><div className="breadcrumb">Workspace <span>/</span> <strong>Employees</strong></div><div className="top-actions"><span className="today-label">People operations</span><div className="top-avatar">AD</div></div></header>
      <div className="content" id="employees">
        <div className="page-heading"><div><div className="eyebrow">TEAM DIRECTORY</div><h1>Employees</h1><p>Manage your people, their roles and team information.</p></div><button className="primary-btn" onClick={openCreate}><span>＋</span> Add employee</button></div>
        <section className="stats-grid" aria-label="Employee summary">
          <StatCard label="Total employees" value={stats.total} note="Across all departments" icon="♙" />
          <StatCard label="Active" value={stats.Active} note="Currently working" icon="✓" tone="green" />
          <StatCard label="On leave" value={stats["On Leave"]} note="Temporarily away" icon="◷" tone="amber" />
          <StatCard label="Inactive" value={stats.Inactive} note="Not currently active" icon="–" tone="gray" />
        </section>
        <section className="department-section">
          <div className="department-heading">
            <div>
              <div className="eyebrow">ORGANIZATION</div>
              <h2>Department overview</h2>
              <p>Employee distribution across departments.</p>
            </div>
            <span className="department-count">
              {departments.length} departments
            </span>
          </div>

          <div className="department-grid">
            {departments.map((department) => (
              <button
                type="button"
                key={department.department}
                className={`department-card ${
                  departmentFilter === department.department ? "selected" : ""
                }`}
                onClick={() =>
                  setDepartmentFilter(
                    departmentFilter === department.department
                      ? "All departments"
                      : department.department
                  )
                }
              >
                <div className="department-card-top">
                  <span className="department-icon">▦</span>
                  <span className="department-arrow">↗</span>
                </div>
                <strong>{department.department}</strong>
                <div className="department-metrics">
                  <span>{department.total} employees</span>
                  <span>{department.active} active</span>
                </div>
              </button>
            ))}
          </div>
        </section>
        <section className="table-card">
          <div className="table-heading"><div><h2>All employees</h2><p>View and manage employee records</p></div><div className="table-tools"><label className="search-box"><span>⌕</span><input aria-label="Search employees" placeholder="Search employees..." value={search} onChange={(event) => setSearch(event.target.value)} /></label><select aria-label="Filter by status" value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}><option>All statuses</option><option>Active</option><option>On Leave</option><option>Inactive</option></select><select
  aria-label="Filter by department"
  value={departmentFilter}
  onChange={(event) => setDepartmentFilter(event.target.value)}
>
  <option value="All departments">All departments</option>
  {departments.map((department) => (
    <option
      key={department.department}
      value={department.department}
    >
      {department.department}
    </option>
  ))}
</select></div></div>
          {notice && <div className="notice" role="status">{notice}<button onClick={() => setNotice("")} aria-label="Dismiss notice">×</button></div>}
          {error && <div className="error-banner" role="alert">{error}</div>}
          <div className="table-wrap"><table><thead><tr><th>EMPLOYEE</th><th>DEPARTMENT</th><th>JOB TITLE</th><th>STATUS</th><th>JOINED</th><th><span className="sr-only">Actions</span></th></tr></thead><tbody>
            {loading ? <tr><td colSpan={6} className="empty-state">Loading employee records…</td></tr> : visibleEmployees.length === 0 ? <tr><td colSpan={6} className="empty-state">No employees found. Try another search or add a new employee.</td></tr> : visibleEmployees.map((employee) => <tr key={employee.id}>
              <td><div className="employee-cell"><div className={`employee-avatar avatar-${employee.id % 5}`}>{initials(employee)}</div><div><strong>{employee.firstName} {employee.lastName}</strong><small>{employee.email}</small></div></div></td>
              <td>{employee.department}</td><td>{employee.jobTitle}</td><td><span className={`status status-${employee.status.toLowerCase().replace(" ", "-")}`}><i />{employee.status}</span></td><td className="date-cell">{formatDate(employee.joinedAt)}</td>
              <td><div className="row-actions"><button onClick={() => openEdit(employee)} aria-label={`Edit ${employee.firstName} ${employee.lastName}`} title="Edit">✎</button><button onClick={() => void removeEmployee(employee)} aria-label={`Delete ${employee.firstName} ${employee.lastName}`} title="Delete">⌫</button></div></td>
            </tr>)}
          </tbody></table></div>
          <div className="table-footer"><span>Showing <strong>{visibleEmployees.length}</strong> of <strong>{employees.length}</strong> matching employees</span><span>Data stored locally in SQLite</span></div>
        </section>
        <footer className="footer-note">PeopleDesk <span>·</span> Employee records made simple</footer>
      </div>
    </section>

    {modalOpen && <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setModalOpen(false); }}><section className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><div className="modal-heading"><div><div className="eyebrow">EMPLOYEE DETAILS</div><h2 id="modal-title">{editing ? "Edit employee" : "Add employee"}</h2><p>Enter the employee information below.</p></div><button className="close-btn" onClick={() => setModalOpen(false)} aria-label="Close dialog">×</button></div>
      <form onSubmit={submitForm}><div className="form-grid">
        <Field label="First name"><input required maxLength={60} value={form.firstName} onChange={(e) => setForm({ ...form, firstName: e.target.value })} placeholder="e.g. Priya" /></Field>
        <Field label="Last name"><input required maxLength={60} value={form.lastName} onChange={(e) => setForm({ ...form, lastName: e.target.value })} placeholder="e.g. Rao" /></Field>
        <Field label="Work email" full><input required type="email" maxLength={160} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="name@company.com" /></Field>
        <Field label="Department"><select value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })}><option>Engineering</option><option>Design</option><option>Human Resources</option><option>Finance</option><option>Marketing</option><option>Operations</option><option>Sales</option></select></Field>
        <Field label="Job title"><input required maxLength={100} value={form.jobTitle} onChange={(e) => setForm({ ...form, jobTitle: e.target.value })} placeholder="e.g. Software Engineer" /></Field>
        <Field label="Status"><select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as Employee["status"] })}><option>Active</option><option>On Leave</option><option>Inactive</option></select></Field>
        <Field label="Joining date"><input required type="date" value={form.joinedAt} onChange={(e) => setForm({ ...form, joinedAt: e.target.value })} /></Field>
      </div><div className="modal-actions"><button type="button" className="secondary-btn" onClick={() => setModalOpen(false)}>Cancel</button><button type="submit" className="primary-btn" disabled={saving}>{saving ? "Saving…" : editing ? "Save changes" : "Add employee"}</button></div></form>
    </section></div>}
  </main>;
}

function StatCard({ label, value, note, icon, tone = "blue" }: { label: string; value: number; note: string; icon: string; tone?: string }) {
  return <article className="stat-card"><div className="stat-top"><span>{label}</span><span className={`stat-icon ${tone}`}>{icon}</span></div><div className="stat-value">{value}</div><div className="stat-note">{note}</div></article>;
}
function Field({ label, children, full = false }: { label: string; children: React.ReactNode; full?: boolean }) { return <label className={`field ${full ? "field-full" : ""}`}><span>{label}</span>{children}</label>; }
