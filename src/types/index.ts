export type UserRole = 'ADMIN' | 'HOD' | 'DEAN' | 'STAFF';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  department?: string;
  campus?: string;
}

export interface Department {
  id: string;
  name: string;
  code: string;
  deanId?: string;
}

export interface AcademicStaff {
  id: string;
  name: string;
  email: string;
  gender: 'Male' | 'Female';
  department: string;
  rank: string;
  status: 'Active' | 'On Leave' | 'Sabbatical';
}

export interface Program {
  id: string;
  name: string;
  type: 'Undergraduate' | 'MSc' | 'PhD';
  departmentId: string;
}

export interface Course {
  id: string;
  code: string;
  title: string;
  creditHours: number;
  departmentId: string;
  semester: number;
  batchYear: number;
  assignedStaffId?: string;
}

export interface LeaveRequest {
  id: string;
  staffId: string;
  staffName: string;
  type: 'Study' | 'Sabbatical';
  status: 'Pending' | 'Approved' | 'Rejected';
  startDate: string;
  endDate: string;
  department: string;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  date: string;
  author: string;
}

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  timestamp: string;
  senderName: string;
}