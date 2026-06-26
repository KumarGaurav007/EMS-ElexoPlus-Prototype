export type Role = 'Admin' | 'HR' | 'ASM' | 'Sales';

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  role: Role;
  avatar?: string;
}

export interface Employee {
  emp_id: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  department: string;
  designation: string;
  date_of_joining: string;
  bank_name: string;
  bank_account: string;
  ifsc: string;
  pan: string;
  aadhaar: string;
  uan: string;
  basic: number;
  hra: number;
  conveyance: number;
  medical: number;
  special: number;
  incentive: number;
  pf: number;
  esi: number;
  pt: number;
  tds: number;
  loan: number;
  status: 'Active' | 'Inactive' | 'Resigned';
  leave_balance: { cl: number; el: number; sl: number };
  manager: string;
  address: string;
  city: string;
}

export interface AttendanceRecord {
  emp_id: string;
  date: string;
  check_in: string;
  check_out: string;
  status: 'Present' | 'Absent' | 'Half Day' | 'Leave' | 'Weekly Off';
  location: string;
}

export interface LeaveApplication {
  id: string;
  emp_id: string;
  emp_name: string;
  type: 'CL' | 'EL' | 'SL';
  from: string;
  to: string;
  days: number;
  reason: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  applied_on: string;
  approved_by?: string;
}

export interface PayrollRun {
  id: string;
  month: string;
  year: number;
  status: 'Draft' | 'Processed' | 'Approved' | 'Paid';
  total_employees: number;
  total_gross: number;
  total_deductions: number;
  total_net: number;
  processed_on?: string;
}

export interface Payslip {
  emp_id: string;
  emp_name: string;
  designation: string;
  department: string;
  doj: string;
  bank: string;
  acct: string;
  pan: string;
  uan: string;
  month: string;
  year: number;
  days_paid: number;
  basic: number;
  hra: number;
  conveyance: number;
  medical: number;
  special: number;
  incentive: number;
  overtime: number;
  pf: number;
  esi: number;
  pt: number;
  tds: number;
  loan: number;
  gross: number;
  deductions: number;
  net: number;
}

export const USERS: User[] = [
  { id: 'u1', name: 'Admin Kumar', email: 'admin@elexoplus.com', password: 'admin123', role: 'Admin' },
  { id: 'u2', name: 'HR Priya', email: 'hr@elexoplus.com', password: 'hr123', role: 'HR' },
  { id: 'u3', name: 'ASM Rajesh', email: 'asm@elexoplus.com', password: 'asm123', role: 'ASM' },
  { id: 'u4', name: 'Sales Amit', email: 'sales@elexoplus.com', password: 'sales123', role: 'Sales' },
];

export const EMPLOYEES: Employee[] = [
  {
    emp_id: 'EMP001', first_name: 'Rahul', last_name: 'Sharma',
    email: 'rahul@elexoplus.com', phone: '+91 98765 43210',
    department: 'Development', designation: 'Senior Software Engineer',
    date_of_joining: '2022-01-15',
    bank_name: 'HDFC Bank', bank_account: '50100234567890', ifsc: 'HDFC0001234',
    pan: 'ABCDE1234F', aadhaar: '1234-5678-9012', uan: '100123456789',
    basic: 40000, hra: 16000, conveyance: 2000, medical: 2000, special: 7000, incentive: 5000,
    pf: 4800, esi: 1500, pt: 200, tds: 6000, loan: 2000,
    status: 'Active',
    leave_balance: { cl: 8, el: 15, sl: 10 },
    manager: 'Admin Kumar', address: '123 Main Street', city: 'Bangalore',
  },
  {
    emp_id: 'EMP002', first_name: 'Priya', last_name: 'Nair',
    email: 'priya@elexoplus.com', phone: '+91 98765 22233',
    department: 'Design', designation: 'UX Designer',
    date_of_joining: '2023-04-01',
    bank_name: 'ICICI Bank', bank_account: '000701555678', ifsc: 'ICIC0000007',
    pan: 'BCDEF2345G', aadhaar: '2345-6789-0123', uan: '100987654321',
    basic: 35000, hra: 14000, conveyance: 2000, medical: 2000, special: 5000, incentive: 3000,
    pf: 4200, esi: 1200, pt: 200, tds: 4500, loan: 0,
    status: 'Active',
    leave_balance: { cl: 10, el: 12, sl: 8 },
    manager: 'Admin Kumar', address: '45 Park Avenue', city: 'Mumbai',
  },
  {
    emp_id: 'EMP003', first_name: 'Arjun', last_name: 'Verma',
    email: 'arjun@elexoplus.com', phone: '+91 98765 99988',
    department: 'Sales', designation: 'Sales Executive',
    date_of_joining: '2023-07-10',
    bank_name: 'SBI', bank_account: '110022334455', ifsc: 'SBIN0001100',
    pan: 'CDEFG3456H', aadhaar: '3456-7890-1234', uan: '100765432109',
    basic: 25000, hra: 10000, conveyance: 2000, medical: 1500, special: 3000, incentive: 8000,
    pf: 3000, esi: 900, pt: 150, tds: 2000, loan: 1500,
    status: 'Active',
    leave_balance: { cl: 6, el: 10, sl: 12 },
    manager: 'ASM Rajesh', address: '78 Ring Road', city: 'Delhi',
  },
  {
    emp_id: 'EMP004', first_name: 'Sneha', last_name: 'Rao',
    email: 'sneha@elexoplus.com', phone: '+91 98765 11122',
    department: 'HR', designation: 'HR Executive',
    date_of_joining: '2022-09-20',
    bank_name: 'Axis Bank', bank_account: '920012345678', ifsc: 'UTIB0000920',
    pan: 'DEFGH4567J', aadhaar: '4567-8901-2345', uan: '100543210987',
    basic: 30000, hra: 12000, conveyance: 2000, medical: 1800, special: 4000, incentive: 2500,
    pf: 3600, esi: 1100, pt: 200, tds: 3000, loan: 0,
    status: 'Active',
    leave_balance: { cl: 9, el: 14, sl: 9 },
    manager: 'Admin Kumar', address: '221B Baker Street', city: 'Chennai',
  },
  {
    emp_id: 'EMP005', first_name: 'Karthik', last_name: 'Menon',
    email: 'karthik@elexoplus.com', phone: '+91 98765 33344',
    department: 'Operations', designation: 'Operations Manager',
    date_of_joining: '2021-06-15',
    bank_name: 'Kotak Mahindra', bank_account: '881234567890', ifsc: 'KKBK0000881',
    pan: 'EFGHI5678K', aadhaar: '5678-9012-3456', uan: '100321098765',
    basic: 45000, hra: 18000, conveyance: 2500, medical: 2500, special: 8000, incentive: 6000,
    pf: 5400, esi: 1700, pt: 200, tds: 7500, loan: 3000,
    status: 'Active',
    leave_balance: { cl: 7, el: 18, sl: 11 },
    manager: 'Admin Kumar', address: '99 Hill View', city: 'Hyderabad',
  },
  {
    emp_id: 'EMP006', first_name: 'Meena', last_name: 'Iyer',
    email: 'meena@elexoplus.com', phone: '+91 98765 44455',
    department: 'Finance', designation: 'Accountant',
    date_of_joining: '2023-02-14',
    bank_name: 'Yes Bank', bank_account: '000388123456', ifsc: 'YESB0000003',
    pan: 'FGHIJ6789L', aadhaar: '6789-0123-4567', uan: '100109876543',
    basic: 28000, hra: 11200, conveyance: 2000, medical: 1600, special: 3500, incentive: 2000,
    pf: 3360, esi: 1000, pt: 200, tds: 2800, loan: 1000,
    status: 'Active',
    leave_balance: { cl: 11, el: 13, sl: 7 },
    manager: 'Admin Kumar', address: '56 Lotus Lane', city: 'Pune',
  },
];

export function generateAttendance(emp_id: string, year: number, month: number): AttendanceRecord[] {
  const records: AttendanceRecord[] = [];
  const days = new Date(year, month, 0).getDate();
  for (let d = 1; d <= days; d++) {
    const date = `${year}-${String(month).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    const dayOfWeek = new Date(year, month - 1, d).getDay();
    let status: AttendanceRecord['status'] = 'Present';
    if (dayOfWeek === 0) status = 'Weekly Off';
    else if (dayOfWeek === 6 && d % 2 === 0) status = 'Weekly Off';
    else {
      const r = Math.random();
      if (r < 0.05) status = 'Absent';
      else if (r < 0.1) status = 'Half Day';
      else if (r < 0.13) status = 'Leave';
    }
    records.push({
      emp_id, date,
      check_in: status === 'Present' || status === 'Half Day' ? `09:${String(10 + Math.floor(Math.random() * 30)).padStart(2, '0')}` : '--',
      check_out: status === 'Present' ? `18:${String(10 + Math.floor(Math.random() * 40)).padStart(2, '0')}` : status === 'Half Day' ? `13:30` : '--',
      status, location: 'Bangalore HQ',
    });
  }
  return records;
}

export const LEAVE_APPS: LeaveApplication[] = [
  { id: 'L001', emp_id: 'EMP001', emp_name: 'Rahul Sharma', type: 'CL', from: '2024-06-10', to: '2024-06-12', days: 3, reason: 'Personal work', status: 'Approved', applied_on: '2024-05-20', approved_by: 'HR Priya' },
  { id: 'L002', emp_id: 'EMP003', emp_name: 'Arjun Verma', type: 'EL', from: '2024-06-15', to: '2024-06-20', days: 6, reason: 'Family vacation', status: 'Pending', applied_on: '2024-05-25' },
  { id: 'L003', emp_id: 'EMP005', emp_name: 'Karthik Menon', type: 'SL', from: '2024-05-28', to: '2024-05-29', days: 2, reason: 'Medical appointment', status: 'Approved', applied_on: '2024-05-22', approved_by: 'Admin Kumar' },
  { id: 'L004', emp_id: 'EMP002', emp_name: 'Priya Nair', type: 'CL', from: '2024-07-01', to: '2024-07-02', days: 2, reason: 'Short trip', status: 'Pending', applied_on: '2024-05-28' },
  { id: 'L005', emp_id: 'EMP006', emp_name: 'Meena Iyer', type: 'EL', from: '2024-08-10', to: '2024-08-20', days: 11, reason: 'Annual leave', status: 'Rejected', applied_on: '2024-05-15', approved_by: 'HR Priya' },
];

export const PAYROLL_RUNS: PayrollRun[] = [
  { id: 'P202405', month: 'May', year: 2024, status: 'Paid', total_employees: 6, total_gross: 425000, total_deductions: 112000, total_net: 313000, processed_on: '2024-05-30' },
  { id: 'P202404', month: 'April', year: 2024, status: 'Paid', total_employees: 6, total_gross: 418000, total_deductions: 108500, total_net: 309500, processed_on: '2024-04-30' },
  { id: 'P202406', month: 'June', year: 2024, status: 'Draft', total_employees: 6, total_gross: 0, total_deductions: 0, total_net: 0 },
];

export function computePayslip(emp: Employee, month: string, year: number, days_paid = 30): Payslip {
  const gross = emp.basic + emp.hra + emp.conveyance + emp.medical + emp.special + emp.incentive;
  const deductions = emp.pf + emp.esi + emp.pt + emp.tds + emp.loan;
  const net = gross - deductions;
  return {
    emp_id: emp.emp_id,
    emp_name: `${emp.first_name} ${emp.last_name}`,
    designation: emp.designation,
    department: emp.department,
    doj: emp.date_of_joining,
    bank: emp.bank_name,
    acct: emp.bank_account,
    pan: emp.pan,
    uan: emp.uan,
    month, year, days_paid,
    basic: emp.basic, hra: emp.hra, conveyance: emp.conveyance, medical: emp.medical, special: emp.special, incentive: emp.incentive, overtime: 0,
    pf: emp.pf, esi: emp.esi, pt: emp.pt, tds: emp.tds, loan: emp.loan,
    gross, deductions, net,
  };
}
