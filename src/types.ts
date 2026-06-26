
export interface Employee {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  department: string;
  designation: string;
  joiningDate: string;
  bankName: string;
  accountNumber: string;
  basicSalary: number;
  status: 'Active' | 'Inactive';
  avatar: string;
}

export interface PayrollRecord {
  id: string;
  employeeId: string;
  month: string;
  year: number;
  earnings: {
    basic: number;
    hra: number;
    conveyance: number;
    special: number;
    incentive: number;
  };
  deductions: {
    pf: number;
    esi: number;
    pt: number;
    tds: number;
    loan: number;
  };
  netPay: number;
  status: 'Pending' | 'Processed' | 'Paid';
}
