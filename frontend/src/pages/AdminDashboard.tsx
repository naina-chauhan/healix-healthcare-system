import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { mockPatients, mockDoctors, mockAppointments, mockBills } from '@/data/mockData';
import StatCard from '@/components/StatCard';
import StatusBadge from '@/components/StatusBadge';
import { Users, Stethoscope, CalendarDays, CreditCard, TrendingUp, Activity, UserCheck, DollarSign } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';

const appointmentsByDept = [
  { name: 'Cardiology', count: 24 },
  { name: 'Neurology', count: 18 },
  { name: 'Orthopedics', count: 15 },
  { name: 'Dermatology', count: 12 },
  { name: 'Pediatrics', count: 20 },
];

const statusData = [
  { name: 'Scheduled', value: 35, color: 'hsl(262, 83%, 58%)' },
  { name: 'Completed', value: 45, color: 'hsl(142, 72%, 40%)' },
  { name: 'Cancelled', value: 10, color: 'hsl(0, 72%, 51%)' },
  { name: 'In Progress', value: 10, color: 'hsl(38, 92%, 50%)' },
];

const revenueData = [
  { month: 'Jan', revenue: 45000 },
  { month: 'Feb', revenue: 52000 },
  { month: 'Mar', revenue: 48000 },
  { month: 'Apr', revenue: 61000 },
  { month: 'May', revenue: 55000 },
  { month: 'Jun', revenue: 67000 },
];

const AdminDashboard: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const todayAppointments = mockAppointments.filter(a => a.status === 'Scheduled' || a.status === 'In Progress');
  const totalRevenue = mockBills.reduce((sum, b) => sum + b.total, 0);
  const activePatients = mockPatients.filter(p => p.status === 'Active').length;
  const availableDoctors = mockDoctors.filter(d => d.status === 'Available').length;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground">Admin Dashboard</h2>
        <p className="text-muted-foreground mt-1">Complete overview of hospital operations</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div onClick={() => navigate('/patients')} className="cursor-pointer">
          <StatCard 
            title="Total Patients" 
            value={mockPatients.length} 
            icon={Users} 
            change={`${activePatients} active`} 
            changeType="positive" 
          />
        </div>
        <div onClick={() => navigate('/doctors')} className="cursor-pointer">
          <StatCard 
            title="Total Doctors" 
            value={mockDoctors.length} 
            icon={Stethoscope} 
            change={`${availableDoctors} available`} 
            changeType="positive" 
          />
        </div>
        <div onClick={() => navigate('/appointments')} className="cursor-pointer">
          <StatCard 
            title="Appointments Today" 
            value={todayAppointments.length} 
            icon={CalendarDays} 
            change="+5 new bookings" 
            changeType="positive" 
          />
        </div>
        <div onClick={() => navigate('/billing')} className="cursor-pointer">
          <StatCard 
            title="Total Revenue" 
            value={`₹${totalRevenue.toLocaleString()}`} 
            icon={CreditCard} 
            change="+8% vs last month" 
            changeType="positive" 
          />
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-card rounded-xl border border-border p-6">
          <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-primary" />
            Appointments by Department
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={appointmentsByDept}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(240, 10%, 90%)" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} stroke="hsl(240, 10%, 50%)" />
              <YAxis tick={{ fontSize: 12 }} stroke="hsl(240, 10%, 50%)" />
              <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid hsl(240, 10%, 90%)' }} />
              <Bar dataKey="count" fill="hsl(262, 83%, 58%)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-card rounded-xl border border-border p-6">
          <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
            <Activity className="h-4 w-4 text-primary" />
            Appointment Status Distribution
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie 
                data={statusData} 
                cx="50%" 
                cy="50%" 
                innerRadius={60} 
                outerRadius={100} 
                paddingAngle={4} 
                dataKey="value" 
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              >
                {statusData.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Revenue Chart */}
      <div className="bg-card rounded-xl border border-border p-6">
        <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
          <DollarSign className="h-4 w-4 text-primary" />
          Revenue Trend (Last 6 Months)
        </h3>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={revenueData}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(240, 10%, 90%)" />
            <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="hsl(240, 10%, 50%)" />
            <YAxis tick={{ fontSize: 12 }} stroke="hsl(240, 10%, 50%)" />
            <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid hsl(240, 10%, 90%)' }} />
            <Line type="monotone" dataKey="revenue" stroke="hsl(262, 83%, 58%)" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Recent Appointments */}
      <div className="bg-card rounded-xl border border-border p-6">
        <h3 className="font-semibold text-foreground mb-4">Recent Appointments</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="pb-3 text-muted-foreground font-medium">Patient</th>
                <th className="pb-3 text-muted-foreground font-medium">Doctor</th>
                <th className="pb-3 text-muted-foreground font-medium">Date</th>
                <th className="pb-3 text-muted-foreground font-medium">Department</th>
                <th className="pb-3 text-muted-foreground font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {mockAppointments.slice(0, 5).map((apt) => (
                <tr key={apt.id} className="border-b border-border/50 last:border-0">
                  <td className="py-3 font-medium text-foreground">{apt.patientName}</td>
                  <td className="py-3 text-muted-foreground">{apt.doctorName}</td>
                  <td className="py-3 text-muted-foreground">{apt.date}</td>
                  <td className="py-3 text-muted-foreground">{apt.department}</td>
                  <td className="py-3"><StatusBadge status={apt.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div 
          onClick={() => navigate('/doctors')} 
          className="bg-card rounded-xl border border-border p-6 hover:border-primary hover:shadow-lg transition-all cursor-pointer"
        >
          <UserCheck className="h-8 w-8 text-primary mb-3" />
          <h4 className="font-semibold text-foreground mb-1">Manage Staff</h4>
          <p className="text-sm text-muted-foreground">Add or update doctors and staff members</p>
        </div>
        <div 
          onClick={() => navigate('/appointments')} 
          className="bg-card rounded-xl border border-border p-6 hover:border-primary hover:shadow-lg transition-all cursor-pointer"
        >
          <CalendarDays className="h-8 w-8 text-primary mb-3" />
          <h4 className="font-semibold text-foreground mb-1">View Schedule</h4>
          <p className="text-sm text-muted-foreground">Check all appointments and schedules</p>
        </div>
        <div 
          onClick={() => navigate('/billing')} 
          className="bg-card rounded-xl border border-border p-6 hover:border-primary hover:shadow-lg transition-all cursor-pointer"
        >
          <CreditCard className="h-8 w-8 text-primary mb-3" />
          <h4 className="font-semibold text-foreground mb-1">Billing Reports</h4>
          <p className="text-sm text-muted-foreground">Generate financial reports and invoices</p>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
