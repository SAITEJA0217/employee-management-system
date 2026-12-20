import { NextRequest, NextResponse } from "next/server";
import { deleteEmployee, updateEmployee } from "@/lib/employees";
import { employeeSchema } from "@/lib/validation";

export const runtime = "nodejs";
type Context = { params: Promise<{ id: string }> };

export async function PUT(request: NextRequest, context: Context) {
  const { id: rawId } = await context.params;
  const id = Number(rawId);
  if (!Number.isInteger(id) || id < 1) return NextResponse.json({ error: "Invalid employee ID." }, { status: 400 });
  const body: unknown = await request.json().catch(() => null);
  const parsed = employeeSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Validation failed", details: parsed.error.flatten() }, { status: 400 });
  try {
    const employee = updateEmployee(id, parsed.data);
    return employee ? NextResponse.json({ employee }) : NextResponse.json({ error: "Employee not found." }, { status: 404 });
  } catch (error) {
    if (error instanceof Error && error.message.includes("UNIQUE constraint failed")) {
      return NextResponse.json({ error: "An employee with this email already exists." }, { status: 409 });
    }
    return NextResponse.json({ error: "Unable to update employee." }, { status: 500 });
  }
}

export async function DELETE(_request: NextRequest, context: Context) {
  const { id: rawId } = await context.params;
  const id = Number(rawId);
  if (!Number.isInteger(id) || id < 1) return NextResponse.json({ error: "Invalid employee ID." }, { status: 400 });
  const deleted = deleteEmployee(id);
  return deleted ? NextResponse.json({ success: true }) : NextResponse.json({ error: "Employee not found." }, { status: 404 });
}
