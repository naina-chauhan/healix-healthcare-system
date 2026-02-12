import React, { useState } from 'react';
import { mockDoctors } from '@/data/mockData';
import { Doctor } from '@/types/healthcare';
import StatusBadge from '@/components/StatusBadge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Plus, Search, Pencil, Trash2, Stethoscope } from 'lucide-react';
import { departments } from '@/data/mockData';
import { useToast } from '@/hooks/use-toast';

const DoctorsPage: React.FC = () => {
  const [doctors, setDoctors] = useState<Doctor[]>(mockDoctors);
  const [search, setSearch] = useState('');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Doctor | null>(null);
  const { toast } = useToast();

  const [form, setForm] = useState({ name: '', email: '', phone: '', specialization: '', department: '', experience: '' });

  const filtered = doctors.filter(d => d.name.toLowerCase().includes(search.toLowerCase()) || d.specialization.toLowerCase().includes(search.toLowerCase()));

  const resetForm = () => setForm({ name: '', email: '', phone: '', specialization: '', department: '', experience: '' });

  const openAdd = () => { resetForm(); setEditing(null); setDialogOpen(true); };
  const openEdit = (d: Doctor) => {
    setEditing(d);
    setForm({ name: d.name, email: d.email, phone: d.phone, specialization: d.specialization, department: d.department, experience: String(d.experience) });
    setDialogOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email) return;
    if (editing) {
      setDoctors(prev => prev.map(d => d.id === editing.id ? { ...d, ...form, experience: Number(form.experience) } : d));
      toast({ title: 'Doctor updated' });
    } else {
      const doc: Doctor = { id: `D${Date.now()}`, ...form, experience: Number(form.experience), status: 'Available' };
      setDoctors(prev => [doc, ...prev]);
      toast({ title: 'Doctor added' });
    }
    setDialogOpen(false);
  };

  const handleDelete = (id: string) => {
    setDoctors(prev => prev.filter(d => d.id !== id));
    toast({ title: 'Doctor removed', variant: 'destructive' });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Doctors</h2>
          <p className="text-muted-foreground">{doctors.length} registered doctors</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={openAdd} className="gap-2"><Plus className="h-4 w-4" />Add Doctor</Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader><DialogTitle>{editing ? 'Edit Doctor' : 'Add New Doctor'}</DialogTitle></DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div><Label>Name</Label><Input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required /></div>
                <div><Label>Email</Label><Input type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} required /></div>
                <div><Label>Phone</Label><Input value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} /></div>
                <div><Label>Experience (yrs)</Label><Input type="number" value={form.experience} onChange={e => setForm(f => ({ ...f, experience: e.target.value }))} /></div>
                <div><Label>Specialization</Label><Input value={form.specialization} onChange={e => setForm(f => ({ ...f, specialization: e.target.value }))} /></div>
                <div>
                  <Label>Department</Label>
                  <Select value={form.department} onValueChange={v => setForm(f => ({ ...f, department: v }))}>
                    <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                    <SelectContent>{departments.map(d => <SelectItem key={d} value={d}>{d}</SelectItem>)}</SelectContent>
                  </Select>
                </div>
              </div>
              <Button type="submit" className="w-full">{editing ? 'Update' : 'Add'} Doctor</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input placeholder="Search doctors..." className="pl-10" value={search} onChange={e => setSearch(e.target.value)} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(d => (
          <div key={d.id} className="bg-card rounded-xl border border-border p-5 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-3">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Stethoscope className="h-6 w-6 text-primary" />
              </div>
              <StatusBadge status={d.status} />
            </div>
            <h3 className="font-semibold text-foreground">{d.name}</h3>
            <p className="text-sm text-primary mt-0.5">{d.specialization}</p>
            <p className="text-xs text-muted-foreground mt-1">{d.department} • {d.experience} yrs experience</p>
            <p className="text-xs text-muted-foreground mt-1">{d.email}</p>
            <div className="flex gap-1 mt-4 pt-3 border-t border-border">
              <Button variant="ghost" size="sm" onClick={() => openEdit(d)} className="gap-1"><Pencil className="h-3 w-3" />Edit</Button>
              <Button variant="ghost" size="sm" className="text-destructive" onClick={() => handleDelete(d.id)}><Trash2 className="h-3 w-3" /></Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DoctorsPage;
