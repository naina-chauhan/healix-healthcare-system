import React, { useState } from 'react';
import { mockRecords } from '@/data/mockData';
import { MedicalRecord } from '@/types/healthcare';
import { Search, FileText, Calendar, User, Stethoscope } from 'lucide-react';
import { Input } from '@/components/ui/input';

const RecordsPage: React.FC = () => {
  const [records] = useState<MedicalRecord[]>(mockRecords);
  const [search, setSearch] = useState('');

  const filtered = records.filter(r => r.patientName.toLowerCase().includes(search.toLowerCase()) || r.diagnosis.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground">Medical Records</h2>
        <p className="text-muted-foreground">{records.length} records found</p>
      </div>

      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input placeholder="Search by patient or diagnosis..." className="pl-10" value={search} onChange={e => setSearch(e.target.value)} />
      </div>

      <div className="grid gap-4">
        {filtered.map(r => (
          <div key={r.id} className="bg-card rounded-xl border border-border p-6 hover:shadow-md transition-shadow">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-3">
                  <FileText className="h-5 w-5 text-primary" />
                  <h3 className="font-semibold text-foreground text-lg">{r.diagnosis}</h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <User className="h-3.5 w-3.5" />
                    <span>{r.patientName}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Stethoscope className="h-3.5 w-3.5" />
                    <span>{r.doctorName}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Calendar className="h-3.5 w-3.5" />
                    <span>{r.date}</span>
                  </div>
                </div>
                <div className="mt-4 space-y-2">
                  <div>
                    <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Prescription</span>
                    <p className="text-sm text-foreground mt-0.5">{r.prescription}</p>
                  </div>
                  <div>
                    <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Notes</span>
                    <p className="text-sm text-foreground mt-0.5">{r.notes}</p>
                  </div>
                </div>
              </div>
              <span className="text-xs text-muted-foreground bg-muted px-2.5 py-1 rounded-full">{r.id}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecordsPage;
