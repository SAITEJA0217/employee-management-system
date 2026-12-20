
import { describe, expect, it } from "vitest";
import { employeeSchema } from "@/lib/validation";

const validEmployee = {
  firstName: "Priya",
  lastName: "Rao",
  email: "priya.rao@example.com",
  department: "Engineering",
  jobTitle: "Software Engineer",
  status: "Active",
  joinedAt: "2025-01-15",
};

describe("employeeSchema", () => {
  it("accepts a valid employee record", () => {
    expect(employeeSchema.safeParse(validEmployee).success).toBe(true);
  });

  it("rejects an invalid email address", () => {
    expect(
      employeeSchema.safeParse({
        ...validEmployee,
        email: "not-an-email",
      }).success,
    ).toBe(false);
  });

  it("requires first and last names", () => {
    expect(
      employeeSchema.safeParse({ ...validEmployee, firstName: " " }).success,
    ).toBe(false);

    expect(
      employeeSchema.safeParse({ ...validEmployee, lastName: "" }).success,
    ).toBe(false);
  });

  it("rejects unsupported employee statuses", () => {
    expect(
      employeeSchema.safeParse({ ...validEmployee, status: "Pending" }).success,
    ).toBe(false);
  });

  it("rejects invalid joining dates", () => {
    expect(
      employeeSchema.safeParse({ ...validEmployee, joinedAt: "15-01-2025" })
        .success,
    ).toBe(false);

    expect(
      employeeSchema.safeParse({ ...validEmployee, joinedAt: "2025-02-30" })
        .success,
    ).toBe(false);
  });

  it("requires a department", () => {
    expect(
      employeeSchema.safeParse({ ...validEmployee, department: " " }).success,
    ).toBe(false);
  });

  it("requires a job title", () => {
    expect(
      employeeSchema.safeParse({ ...validEmployee, jobTitle: "" }).success,
    ).toBe(false);
  });

  it("trims whitespace from employee fields", () => {
    const result = employeeSchema.safeParse({
      ...validEmployee,
      firstName: "  Priya  ",
      email: "  priya.rao@example.com  ",
    });

    expect(result.success).toBe(true);

    if (result.success) {
      expect(result.data.firstName).toBe("Priya");
      expect(result.data.email).toBe("priya.rao@example.com");
    }
  });

  it("rejects names exceeding 60 characters", () => {
    expect(
      employeeSchema.safeParse({
        ...validEmployee,
        firstName: "A".repeat(61),
      }).success,
    ).toBe(false);
  });

  it("accepts all supported employee statuses", () => {
    for (const status of ["Active", "On Leave", "Inactive"]) {
      expect(
        employeeSchema.safeParse({ ...validEmployee, status }).success,
      ).toBe(true);
    }
  });
});
