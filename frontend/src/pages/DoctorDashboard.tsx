import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { mockAppointments, mockPatients } from '@/data/mockData';
import StatCard from '@/components/StatCard';
import StatusBadge from '@/components/StatusBadge';
import { Users, CalendarDays, Clock, CheckCircle, FileText, AlertCircle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const weeklyAppointments = [
  { day: 'Mon', count: 8 },
  { day: 'Tue', count: 12 },
  { day: 'Wed', count: 10 },
  { day: 'Thu', count: 15 },
  { day: 'Fri', count: 11 },
  { day: 'Sat', count: 6 },
  { day: 'Sun', count: 3 },
];

const DoctorDashboard: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  
  // Filter appointments for this doctor (in real app, filter by doctor ID)
  const myAppointments = mockAppointments;
  const todayAppointments = myAppointments.filter(a => a.status === 'Scheduled' || a.status === 'In Progress');
  const completedToday = myAppointments.filter(a => a.status === 'Completed').length;
  const pendingAppointments = myAppointments.filter(a => a.status === 'Scheduled').length;
  const myPatients = mockPatients.slice(0, 8); // In real app, filter by doctor's patients

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground">Doctor Dashboard</h2>
        <p className="text-muted-foreground mt-1">Manage your patients and appointments</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div onClick={() => navigate('/appointments')} className="cursor-pointer">
          <StatCard 
            title="Today's Appointments" 
            value={todayAppointments.length} 
            icon={CalendarDays} 
            change={`${pendingAppointments} pending`} 
            changeType="neutral" 
          />
        </div>
        <div className="cursor-pointer">
          <StatCard 
            title="Completed Today" 
            value={completedToday} 
            icon={CheckCircle} 
            change="Great progress!" 
            changeType="positive" 
          />
        </div>
        <div onClick={() => navigate('/patients')} className="cursor-pointer">
          <StatCard 
            title="My Patients" 
            value={myPatients.length} 
            icon={Users} 
            change="Active patients" 
            changeType="positive" 
          />
        </div>
        <div onClick={() => navigate('/records')} className="cursor-pointer">
          <StatCard 
            title="Pending Reviews" 
            value={3} 
            icon={FileText} 
            change="Medical records" 
            changeType="neutral" 
          />
        </div>
      </div>

      {/* Weekly Appointments Chart */}
      <div className="bg-card rounded-xl border border-border p-6">
        <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
          <CalendarDays className="h-4 w-4 text-primary" />
          Weekly Appointments Overview
        </h3>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={weeklyAppointments}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(240, 10%, 90%)" />
            <XAxis dataKey="day" tick={{ fontSize: 12 }} stroke="hsl(240, 10%, 50%)" />
            <YAxis tick={{ fontSize: 12 }} stroke="hsl(240, 10%, 50%)" />
            <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid hsl(240, 10%, 90%)' }} />
            <Bar dataKey="count" fill="hsl(217, 91%, 60%)" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Today's Schedule */}
      <div className="bg-card rounded-xl border border-border p-6">
        <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
          <Clock className="h-4 w-4 text-primary" />
          Today's Schedule
        </h3>
        <div className="space-y-3">
          {todayAppointments.slice(0, 5).map((apt) => (
            <div key={apt.id} className="flex items-center justify-between p-4 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors">
              <div className="flex-1">
                <p className="font-medium text-foreground">{apt.patientName}</p>
                <p className="text-sm text-muted-foreground">{apt.reason}</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="text-sm font-medium text-foreground">{apt.time}</p>
                  <p className="text-xs text-muted-foreground">{apt.department}</p>
                </div>
                <StatusBadge status={apt.status} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Patients */}
      <div className="bg-card rounded-xl border border-border p-6">
        <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
          <Users className="h-4 w-4 text-primary" />
          Recent Patients
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="pb-3 text-muted-foreground font-medium">Patient Name</th>
                <th className="pb-3 text-muted-foreground font-medium">Age</th>
                <th className="pb-3 text-muted-foreground font-medium">Blood Group</th>
                <th className="pb-3 text-muted-foreground font-medium">Last Visit</th>
                <th className="pb-3 text-muted-foreground font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {myPatients.map((patient) => (
                <tr key={patient.id} className="border-b border-border/50 last:border-0">
                  <td className="py-3 font-medium text-foreground">{patient.name}</td>
                  <td className="py-3 text-muted-foreground">{patient.age}</td>
                  <td className="py-3 text-muted-foreground">{patient.bloodGroup}</td>
                  <td className="py-3 text-muted-foreground">{patient.registeredDate}</td>
                  <td className="py-3">
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                      patient.status === 'Active' 
                        ? 'bg-success/10 text-success' 
                        : 'bg-muted text-muted-foreground'
                    }`}>
                      {patient.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div 
          onClick={() => navigate('/records')} 
          className="bg-card rounded-xl border border-border p-6 hover:border-primary hover:shadow-lg transition-all cursor-pointer"
        >
          <FileText className="h-8 w-8 text-primary mb-3" />
          <h4 className="font-semibold text-foreground mb-1">Add Medical Record</h4>
          <p className="text-sm text-muted-foreground">Create new patient medical record</p>
        </div>
        <div 
          onClick={() => navigate('/appointments')} 
          className="bg-card rounded-xl border border-border p-6 hover:border-primary hover:shadow-lg transition-all cursor-pointer"
        >
          <CalendarDays className="h-8 w-8 text-primary mb-3" />
          <h4 className="font-semibold text-foreground mb-1">View All Appointments</h4>
          <p className="text-sm text-muted-foreground">Check your complete schedule</p>
        </div>
        <div 
          onClick={() => navigate('/patients')} 
          className="bg-card rounded-xl border border-border p-6 hover:border-primary hover:shadow-lg transition-all cursor-pointer"
        >
          <AlertCircle className="h-8 w-8 text-primary mb-3" />
          <h4 className="font-semibold text-foreground mb-1">Urgent Cases</h4>
          <p className="text-sm text-muted-foreground">View patients requiring attention</p>
        </div>
      </div>
    </div>
  );
};

export default DoctorDashboard;
