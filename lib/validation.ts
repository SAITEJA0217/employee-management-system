import { z } from "zod";

export const employeeSchema = z.object({
  firstName: z.string().trim().min(1, "First name is required").max(60),
  lastName: z.string().trim().min(1, "Last name is required").max(60),
  email: z.string().trim().email("Enter a valid email address").max(160),
  department: z.string().trim().min(1, "Department is required").max(80),
  jobTitle: z.string().trim().min(1, "Job title is required").max(100),
  status: z.enum(["Active", "On Leave", "Inactive"]),
  joinedAt: z.string().date("Enter a valid joining date"),
});

export type EmployeePayload = z.infer<typeof employeeSchema>;
