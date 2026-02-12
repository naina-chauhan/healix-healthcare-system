export type UserRole = 'admin' | 'doctor' | 'patient';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

export interface Patient {
  id: string;
  name: string;
  email: string;
  phone: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  bloodGroup: string;
  address: string;
  registeredDate: string;
  status: 'Active' | 'Inactive';
}

export interface Doctor {
  id: string;
  name: string;
  email: string;
  phone: string;
  specialization: string;
  department: string;
  experience: number;
  status: 'Available' | 'On Leave' | 'Busy';
  avatar?: string;
}

export interface Appointment {
  id: string;
  patientName: string;
  patientId: string;
  doctorName: string;
  doctorId: string;
  date: string;
  time: string;
  department: string;
  status: 'Scheduled' | 'Completed' | 'Cancelled' | 'In Progress';
  reason: string;
}

export interface MedicalRecord {
  id: string;
  patientId: string;
  patientName: string;
  doctorName: string;
  date: string;
  diagnosis: string;
  prescription: string;
  notes: string;
  attachments?: string[];
}

export interface Bill {
  id: string;
  patientId: string;
  patientName: string;
  date: string;
  items: { description: string; amount: number }[];
  total: number;
  status: 'Paid' | 'Pending' | 'Overdue';
  invoiceNumber: string;
}
