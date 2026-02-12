import React, { useState } from 'react';
import { mockAppointments, mockDoctors, mockPatients, departments } from '@/data/mockData';
import { Appointment } from '@/types/healthcare';
import StatusBadge from '@/components/StatusBadge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Plus, Search, Pencil, Trash2, CalendarDays } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const AppointmentsPage: React.FC = () => {
  const [appointments, setAppointments] = useState<Appointment[]>(mockAppointments);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Appointment | null>(null);
  const { toast } = useToast();

  const [form, setForm] = useState({ patientId: '', doctorId: '', date: '', time: '', reason: '' });

  const filtered = appointments.filter(a => {
    const matchSearch = a.patientName.toLowerCase().includes(search.toLowerCase()) || a.doctorName.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === 'All' || a.status === filterStatus;
    return matchSearch && matchStatus;
  });

  const openAdd = () => { setForm({ patientId: '', doctorId: '', date: '', time: '', reason: '' }); setEditing(null); setDialogOpen(true); };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const patient = mockPatients.find(p => p.id === form.patientId);
    const doctor = mockDoctors.find(d => d.id === form.doctorId);
    if (!patient || !doctor || !form.date || !form.time) return;

    if (editing) {
      setAppointments(prev => prev.map(a => a.id === editing.id ? { ...a, ...form, patientName: patient.name, doctorName: doctor.name, department: doctor.department } : a));
      toast({ title: 'Appointment updated' });
    } else {
      const apt: Appointment = {
        id: `A${Date.now()}`, patientId: form.patientId, patientName: patient.name, doctorId: form.doctorId, doctorName: doctor.name,
        date: form.date, time: form.time, department: doctor.department, status: 'Scheduled', reason: form.reason,
      };
      setAppointments(prev => [apt, ...prev]);
      toast({ title: 'Appointment scheduled' });
    }
    setDialogOpen(false);
  };

  const updateStatus = (id: string, status: Appointment['status']) => {
    setAppointments(prev => prev.map(a => a.id === id ? { ...a, status } : a));
    toast({ title: `Appointment ${status.toLowerCase()}` });
  };

  const handleDelete = (id: string) => {
    setAppointments(prev => prev.filter(a => a.id !== id));
    toast({ title: 'Appointment deleted', variant: 'destructive' });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Appointments</h2>
          <p className="text-muted-foreground">{appointments.length} total appointments</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={openAdd} className="gap-2"><Plus className="h-4 w-4" />New Appointment</Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader><DialogTitle>{editing ? 'Edit Appointment' : 'Schedule Appointment'}</DialogTitle></DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label>Patient</Label>
                <Select value={form.patientId} onValueChange={v => setForm(f => ({ ...f, patientId: v }))}>
                  <SelectTrigger><SelectValue placeholder="Select patient" /></SelectTrigger>
                  <SelectContent>{mockPatients.map(p => <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <div>
                <Label>Doctor</Label>
                <Select value={form.doctorId} onValueChange={v => setForm(f => ({ ...f, doctorId: v }))}>
                  <SelectTrigger><SelectValue placeholder="Select doctor" /></SelectTrigger>
                  <SelectContent>{mockDoctors.map(d => <SelectItem key={d.id} value={d.id}>{d.name} - {d.specialization}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div><Label>Date</Label><Input type="date" value={form.date} onChange={e => setForm(f => ({ ...f, date: e.target.value }))} required /></div>
                <div><Label>Time</Label><Input type="time" value={form.time} onChange={e => setForm(f => ({ ...f, time: e.target.value }))} required /></div>
              </div>
              <div><Label>Reason</Label><Input value={form.reason} onChange={e => setForm(f => ({ ...f, reason: e.target.value }))} placeholder="Reason for visit" /></div>
              <Button type="submit" className="w-full">{editing ? 'Update' : 'Schedule'}</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative max-w-sm flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search..." className="pl-10" value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <Select value={filterStatus} onValueChange={setFilterStatus}>
          <SelectTrigger className="w-40"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="All">All Status</SelectItem>
            <SelectItem value="Scheduled">Scheduled</SelectItem>
            <SelectItem value="In Progress">In Progress</SelectItem>
            <SelectItem value="Completed">Completed</SelectItem>
            <SelectItem value="Cancelled">Cancelled</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="bg-card rounded-xl border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="text-left px-4 py-3 text-muted-foreground font-medium">Patient</th>
                <th className="text-left px-4 py-3 text-muted-foreground font-medium">Doctor</th>
                <th className="text-left px-4 py-3 text-muted-foreground font-medium">Date & Time</th>
                <th className="text-left px-4 py-3 text-muted-foreground font-medium">Department</th>
                <th className="text-left px-4 py-3 text-muted-foreground font-medium">Status</th>
                <th className="text-left px-4 py-3 text-muted-foreground font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(a => (
                <tr key={a.id} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                  <td className="px-4 py-3 font-medium text-foreground">{a.patientName}</td>
                  <td className="px-4 py-3 text-muted-foreground">{a.doctorName}</td>
                  <td className="px-4 py-3 text-muted-foreground"><CalendarDays className="inline h-3.5 w-3.5 mr-1" />{a.date} {a.time}</td>
                  <td className="px-4 py-3 text-muted-foreground">{a.department}</td>
                  <td className="px-4 py-3"><StatusBadge status={a.status} /></td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1">
                      {a.status === 'Scheduled' && <Button variant="ghost" size="sm" className="text-xs h-7" onClick={() => updateStatus(a.id, 'In Progress')}>Start</Button>}
                      {a.status === 'In Progress' && <Button variant="ghost" size="sm" className="text-xs h-7" onClick={() => updateStatus(a.id, 'Completed')}>Complete</Button>}
                      {a.status === 'Scheduled' && <Button variant="ghost" size="sm" className="text-xs h-7 text-destructive" onClick={() => updateStatus(a.id, 'Cancelled')}>Cancel</Button>}
                      <Button variant="ghost" size="icon" className="h-7 w-7 text-destructive" onClick={() => handleDelete(a.id)}><Trash2 className="h-3 w-3" /></Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AppointmentsPage;
