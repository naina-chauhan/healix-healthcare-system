import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import AdminDashboard from './AdminDashboard';
import DoctorDashboard from './DoctorDashboard';
import PatientDashboard from './PatientDashboard';

const Dashboard: React.FC = () => {
  const { user } = useAuth();

  // Route to role-specific dashboard
  if (user?.role === 'admin') {
    return <AdminDashboard />;
  } else if (user?.role === 'doctor') {
    return <DoctorDashboard />;
  } else if (user?.role === 'patient') {
    return <PatientDashboard />;
  }

  // Fallback
  return (
    <div className="flex items-center justify-center min-h-[400px]">
      <p className="text-muted-foreground">Loading dashboard...</p>
    </div>
  );
};

export default Dashboard;
