import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { mockAppointments, mockBills, mockDoctors } from '@/data/mockData';
import StatCard from '@/components/StatCard';
import StatusBadge from '@/components/StatusBadge';
import { CalendarDays, FileText, CreditCard, Stethoscope, Clock, Heart, Activity, Plus } from 'lucide-react';

const PatientDashboard: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  
  // Filter data for this patient (in real app, filter by patient ID)
  const myAppointments = mockAppointments.slice(0, 4);
  const upcomingAppointments = myAppointments.filter(a => a.status === 'Scheduled');
  const myBills = mockBills.slice(0, 3);
  const pendingBills = myBills.filter(b => b.status === 'Pending' || b.status === 'Overdue');
  const totalBillAmount = pendingBills.reduce((sum, b) => sum + b.total, 0);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground">Patient Dashboard</h2>
        <p className="text-muted-foreground mt-1">Manage your health and appointments</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div onClick={() => navigate('/appointments')} className="cursor-pointer">
          <StatCard 
            title="Upcoming Appointments" 
            value={upcomingAppointments.length} 
            icon={CalendarDays} 
            change="Next: Tomorrow" 
            changeType="neutral" 
          />
        </div>
        <div onClick={() => navigate('/records')} className="cursor-pointer">
          <StatCard 
            title="Medical Records" 
            value={5} 
            icon={FileText} 
            change="All records available" 
            changeType="positive" 
          />
        </div>
        <div onClick={() => navigate('/billing')} className="cursor-pointer">
          <StatCard 
            title="Pending Bills" 
            value={pendingBills.length} 
            icon={CreditCard} 
            change={`₹${totalBillAmount.toLocaleString()}`} 
            changeType="neutral" 
          />
        </div>
        <div onClick={() => navigate('/doctors')} className="cursor-pointer">
          <StatCard 
            title="My Doctors" 
            value={3} 
            icon={Stethoscope} 
            change="Active consultations" 
            changeType="positive" 
          />
        </div>
      </div>

      {/* Health Summary Card */}
      <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl border border-primary/20 p-6">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="font-semibold text-foreground mb-2 flex items-center gap-2">
              <Heart className="h-5 w-5 text-primary" />
              Health Summary
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
              <div>
                <p className="text-xs text-muted-foreground">Blood Pressure</p>
                <p className="text-lg font-semibold text-foreground">120/80</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Heart Rate</p>
                <p className="text-lg font-semibold text-foreground">72 bpm</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Blood Sugar</p>
                <p className="text-lg font-semibold text-foreground">95 mg/dL</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Weight</p>
                <p className="text-lg font-semibold text-foreground">70 kg</p>
              </div>
            </div>
          </div>
          <Activity className="h-12 w-12 text-primary/30" />
        </div>
      </div>

      {/* Upcoming Appointments */}
      <div className="bg-card rounded-xl border border-border p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-foreground flex items-center gap-2">
            <CalendarDays className="h-4 w-4 text-primary" />
            Upcoming Appointments
          </h3>
          <button 
            onClick={() => navigate('/appointments')} 
            className="text-sm text-primary hover:underline flex items-center gap-1"
          >
            <Plus className="h-4 w-4" />
            Book New
          </button>
        </div>
        <div className="space-y-3">
          {upcomingAppointments.length > 0 ? (
            upcomingAppointments.map((apt) => (
              <div key={apt.id} className="flex items-center justify-between p-4 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Stethoscope className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{apt.doctorName}</p>
                    <p className="text-sm text-muted-foreground">{apt.department}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-foreground">{apt.date}</p>
                  <p className="text-xs text-muted-foreground">{apt.time}</p>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-8 text-muted-foreground">
              <CalendarDays className="h-12 w-12 mx-auto mb-3 opacity-30" />
              <p>No upcoming appointments</p>
              <button 
                onClick={() => navigate('/appointments')} 
                className="mt-3 text-primary hover:underline"
              >
                Book an appointment
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Recent Medical Records */}
      <div className="bg-card rounded-xl border border-border p-6">
        <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
          <FileText className="h-4 w-4 text-primary" />
          Recent Medical Records
        </h3>
        <div className="space-y-3">
          {[
            { id: 1, title: 'General Checkup', doctor: 'Dr. Sarah Johnson', date: '2024-03-15', type: 'Consultation' },
            { id: 2, title: 'Blood Test Results', doctor: 'Dr. Michael Chen', date: '2024-03-10', type: 'Lab Report' },
            { id: 3, title: 'X-Ray Report', doctor: 'Dr. Emily Davis', date: '2024-03-05', type: 'Imaging' },
          ].map((record) => (
            <div key={record.id} className="flex items-center justify-between p-4 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer">
              <div className="flex items-center gap-4">
                <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <FileText className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-foreground">{record.title}</p>
                  <p className="text-sm text-muted-foreground">{record.doctor}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm text-foreground">{record.date}</p>
                <p className="text-xs text-muted-foreground">{record.type}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Pending Bills */}
      <div className="bg-card rounded-xl border border-border p-6">
        <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
          <CreditCard className="h-4 w-4 text-primary" />
          Pending Bills
        </h3>
        {pendingBills.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-left">
                  <th className="pb-3 text-muted-foreground font-medium">Invoice #</th>
                  <th className="pb-3 text-muted-foreground font-medium">Date</th>
                  <th className="pb-3 text-muted-foreground font-medium">Amount</th>
                  <th className="pb-3 text-muted-foreground font-medium">Status</th>
                  <th className="pb-3 text-muted-foreground font-medium">Action</th>
                </tr>
              </thead>
              <tbody>
                {pendingBills.map((bill) => (
                  <tr key={bill.id} className="border-b border-border/50 last:border-0">
                    <td className="py-3 font-medium text-foreground">{bill.invoiceNumber}</td>
                    <td className="py-3 text-muted-foreground">{bill.date}</td>
                    <td className="py-3 text-foreground font-semibold">₹{bill.total.toLocaleString()}</td>
                    <td className="py-3">
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                        bill.status === 'Paid' 
                          ? 'bg-success/10 text-success' 
                          : bill.status === 'Overdue'
                          ? 'bg-destructive/10 text-destructive'
                          : 'bg-warning/10 text-warning'
                      }`}>
                        {bill.status}
                      </span>
                    </td>
                    <td className="py-3">
                      <button className="text-primary hover:underline text-sm">Pay Now</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-8 text-muted-foreground">
            <CreditCard className="h-12 w-12 mx-auto mb-3 opacity-30" />
            <p>No pending bills</p>
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div 
          onClick={() => navigate('/appointments')} 
          className="bg-card rounded-xl border border-border p-6 hover:border-primary hover:shadow-lg transition-all cursor-pointer"
        >
          <CalendarDays className="h-8 w-8 text-primary mb-3" />
          <h4 className="font-semibold text-foreground mb-1">Book Appointment</h4>
          <p className="text-sm text-muted-foreground">Schedule a new consultation</p>
        </div>
        <div 
          onClick={() => navigate('/records')} 
          className="bg-card rounded-xl border border-border p-6 hover:border-primary hover:shadow-lg transition-all cursor-pointer"
        >
          <FileText className="h-8 w-8 text-primary mb-3" />
          <h4 className="font-semibold text-foreground mb-1">View Records</h4>
          <p className="text-sm text-muted-foreground">Access all medical records</p>
        </div>
        <div 
          onClick={() => navigate('/doctors')} 
          className="bg-card rounded-xl border border-border p-6 hover:border-primary hover:shadow-lg transition-all cursor-pointer"
        >
          <Stethoscope className="h-8 w-8 text-primary mb-3" />
          <h4 className="font-semibold text-foreground mb-1">Find Doctors</h4>
          <p className="text-sm text-muted-foreground">Browse available specialists</p>
        </div>
      </div>
    </div>
  );
};

export default PatientDashboard;
