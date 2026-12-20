import { NextRequest, NextResponse } from "next/server";
import {
  createEmployee,
  getEmployeeStats,
  getDepartmentStats,
  listEmployees,
} from "@/lib/employees";
import { employeeSchema } from "@/lib/validation";

export const runtime = "nodejs";

export function GET(request: NextRequest) {
  const search = request.nextUrl.searchParams.get("search") ?? "";
  return NextResponse.json({
    employees: listEmployees(search),
    stats: getEmployeeStats(),
    departments: getDepartmentStats(),
  });
}

export async function POST(request: NextRequest) {
  const body: unknown = await request.json().catch(() => null);
  const parsed = employeeSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Validation failed", details: parsed.error.flatten() }, { status: 400 });
  try {
    return NextResponse.json({ employee: createEmployee(parsed.data) }, { status: 201 });
  } catch (error) {
    if (error instanceof Error && error.message.includes("UNIQUE constraint failed")) {
      return NextResponse.json({ error: "An employee with this email already exists." }, { status: 409 });
    }
    return NextResponse.json({ error: "Unable to create employee." }, { status: 500 });
  }
}
