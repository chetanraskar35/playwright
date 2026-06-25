export interface EmployeePayload {
  firstName: string;
  lastName: string;
  employeeId?: string;
}

export interface EmployeeRecord extends EmployeePayload {
  id?: number;
  empNumber?: number;
}
