export type Employee = {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  department: string;
  jobTitle: string;
  status: "Active" | "On Leave" | "Inactive";
  joinedAt: string;
  createdAt: string;
  updatedAt: string;
};

export type EmployeeInput = Omit<Employee, "id" | "createdAt" | "updatedAt">;
