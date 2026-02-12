import { Patient, Doctor, Appointment, MedicalRecord, Bill } from '@/types/healthcare';

export const mockPatients: Patient[] = [
  { id: 'P001', name: 'Priya Sharma', email: 'priya.sharma@email.com', phone: '9876543210', age: 34, gender: 'Female', bloodGroup: 'A+', address: '123 MG Road, Mumbai, Maharashtra', registeredDate: '2024-01-15', status: 'Active' },
  { id: 'P002', name: 'Rajesh Kumar', email: 'rajesh.kumar@email.com', phone: '9876543211', age: 45, gender: 'Male', bloodGroup: 'O-', address: '456 Nehru Nagar, Delhi', registeredDate: '2024-02-20', status: 'Active' },
  { id: 'P003', name: 'Ananya Patel', email: 'ananya.patel@email.com', phone: '9876543212', age: 28, gender: 'Female', bloodGroup: 'B+', address: '789 Park Street, Kolkata, West Bengal', registeredDate: '2024-03-10', status: 'Active' },
  { id: 'P004', name: 'Vikram Singh', email: 'vikram.singh@email.com', phone: '9876543213', age: 52, gender: 'Male', bloodGroup: 'AB+', address: '321 Residency Road, Bangalore, Karnataka', registeredDate: '2024-04-05', status: 'Inactive' },
  { id: 'P005', name: 'Sneha Reddy', email: 'sneha.reddy@email.com', phone: '9876543214', age: 39, gender: 'Female', bloodGroup: 'O+', address: '654 Banjara Hills, Hyderabad, Telangana', registeredDate: '2024-05-18', status: 'Active' },
  { id: 'P006', name: 'Arjun Mehta', email: 'arjun.mehta@email.com', phone: '9876543215', age: 61, gender: 'Male', bloodGroup: 'A-', address: '987 Civil Lines, Pune, Maharashtra', registeredDate: '2024-06-22', status: 'Active' },
];

export const mockDoctors: Doctor[] = [
  { id: 'D001', name: 'Dr. Amit Deshmukh', email: 'amit.deshmukh@healix.com', phone: '9123456789', specialization: 'Cardiology', department: 'Cardiology', experience: 12, status: 'Available' },
  { id: 'D002', name: 'Dr. Kavita Iyer', email: 'kavita.iyer@healix.com', phone: '9123456790', specialization: 'Neurology', department: 'Neurology', experience: 15, status: 'Available' },
  { id: 'D003', name: 'Dr. Suresh Nair', email: 'suresh.nair@healix.com', phone: '9123456791', specialization: 'Orthopedics', department: 'Orthopedics', experience: 8, status: 'Busy' },
  { id: 'D004', name: 'Dr. Deepa Gupta', email: 'deepa.gupta@healix.com', phone: '9123456792', specialization: 'Dermatology', department: 'Dermatology', experience: 10, status: 'Available' },
  { id: 'D005', name: 'Dr. Ramesh Verma', email: 'ramesh.verma@healix.com', phone: '9123456793', specialization: 'Pediatrics', department: 'Pediatrics', experience: 7, status: 'On Leave' },
];

export const mockAppointments: Appointment[] = [
  { id: 'A001', patientName: 'Priya Sharma', patientId: 'P001', doctorName: 'Dr. Amit Deshmukh', doctorId: 'D001', date: '2026-02-12', time: '09:00', department: 'Cardiology', status: 'Scheduled', reason: 'Regular checkup' },
  { id: 'A002', patientName: 'Rajesh Kumar', patientId: 'P002', doctorName: 'Dr. Kavita Iyer', doctorId: 'D002', date: '2026-02-12', time: '10:30', department: 'Neurology', status: 'In Progress', reason: 'Headache consultation' },
  { id: 'A003', patientName: 'Ananya Patel', patientId: 'P003', doctorName: 'Dr. Suresh Nair', doctorId: 'D003', date: '2026-02-11', time: '14:00', department: 'Orthopedics', status: 'Completed', reason: 'Knee pain follow-up' },
  { id: 'A004', patientName: 'Vikram Singh', patientId: 'P004', doctorName: 'Dr. Deepa Gupta', doctorId: 'D004', date: '2026-02-13', time: '11:00', department: 'Dermatology', status: 'Scheduled', reason: 'Skin rash examination' },
  { id: 'A005', patientName: 'Sneha Reddy', patientId: 'P005', doctorName: 'Dr. Amit Deshmukh', doctorId: 'D001', date: '2026-02-10', time: '15:30', department: 'Cardiology', status: 'Cancelled', reason: 'Heart palpitations' },
  { id: 'A006', patientName: 'Arjun Mehta', patientId: 'P006', doctorName: 'Dr. Kavita Iyer', doctorId: 'D002', date: '2026-02-14', time: '09:30', department: 'Neurology', status: 'Scheduled', reason: 'Memory assessment' },
];

export const mockRecords: MedicalRecord[] = [
  { id: 'R001', patientId: 'P001', patientName: 'Priya Sharma', doctorName: 'Dr. Amit Deshmukh', date: '2026-01-15', diagnosis: 'Mild Hypertension', prescription: 'Amlodipine 5mg daily', notes: 'Blood pressure slightly elevated. Follow-up in 4 weeks.' },
  { id: 'R002', patientId: 'P002', patientName: 'Rajesh Kumar', doctorName: 'Dr. Kavita Iyer', date: '2026-01-20', diagnosis: 'Tension Headache', prescription: 'Ibuprofen 400mg as needed', notes: 'Stress-related. Recommended lifestyle changes.' },
  { id: 'R003', patientId: 'P003', patientName: 'Ananya Patel', doctorName: 'Dr. Suresh Nair', date: '2026-02-01', diagnosis: 'ACL Strain', prescription: 'Physical therapy 3x/week', notes: 'MRI shows grade 1 strain. No surgery needed.' },
  { id: 'R004', patientId: 'P005', patientName: 'Sneha Reddy', doctorName: 'Dr. Amit Deshmukh', date: '2026-01-28', diagnosis: 'Arrhythmia', prescription: 'Beta-blockers prescribed', notes: 'ECG shows irregular rhythm. Further monitoring required.' },
];

export const mockBills: Bill[] = [
  { id: 'B001', patientId: 'P001', patientName: 'Priya Sharma', date: '2026-01-15', items: [{ description: 'Consultation', amount: 500 }, { description: 'ECG Test', amount: 800 }, { description: 'Blood Work', amount: 600 }], total: 1900, status: 'Paid', invoiceNumber: 'INV-2026-001' },
  { id: 'B002', patientId: 'P002', patientName: 'Rajesh Kumar', date: '2026-01-20', items: [{ description: 'Consultation', amount: 500 }, { description: 'CT Scan', amount: 3500 }], total: 4000, status: 'Pending', invoiceNumber: 'INV-2026-002' },
  { id: 'B003', patientId: 'P003', patientName: 'Ananya Patel', date: '2026-02-01', items: [{ description: 'Consultation', amount: 500 }, { description: 'MRI', amount: 5000 }, { description: 'Physiotherapy Session', amount: 800 }], total: 6300, status: 'Paid', invoiceNumber: 'INV-2026-003' },
  { id: 'B004', patientId: 'P005', patientName: 'Sneha Reddy', date: '2026-01-28', items: [{ description: 'Consultation', amount: 500 }, { description: 'ECG Test', amount: 800 }, { description: 'Holter Monitor', amount: 1500 }], total: 2800, status: 'Overdue', invoiceNumber: 'INV-2026-004' },
];

export const departments = ['Cardiology', 'Neurology', 'Orthopedics', 'Dermatology', 'Pediatrics', 'General Medicine', 'Oncology', 'Radiology'];
