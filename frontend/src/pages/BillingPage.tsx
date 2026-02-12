import React, { useState } from 'react';
import { mockBills } from '@/data/mockData';
import { Bill } from '@/types/healthcare';
import StatusBadge from '@/components/StatusBadge';
import { Button } from '@/components/ui/button';
import { Search, FileText, Download } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';

const BillingPage: React.FC = () => {
  const [bills, setBills] = useState<Bill[]>(mockBills);
  const [search, setSearch] = useState('');
  const [selectedBill, setSelectedBill] = useState<Bill | null>(null);
  const { toast } = useToast();

  const filtered = bills.filter(b => b.patientName.toLowerCase().includes(search.toLowerCase()) || b.invoiceNumber.toLowerCase().includes(search.toLowerCase()));

  const totalRevenue = bills.reduce((s, b) => s + b.total, 0);
  const paidAmount = bills.filter(b => b.status === 'Paid').reduce((s, b) => s + b.total, 0);
  const pendingAmount = bills.filter(b => b.status === 'Pending' || b.status === 'Overdue').reduce((s, b) => s + b.total, 0);

  const markPaid = (id: string) => {
    setBills(prev => prev.map(b => b.id === id ? { ...b, status: 'Paid' as const } : b));
    toast({ title: 'Bill marked as paid' });
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground">Billing & Payments</h2>
        <p className="text-muted-foreground">Manage invoices and track payments</p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-card rounded-xl border border-border p-5">
          <p className="text-sm text-muted-foreground">Total Revenue</p>
          <p className="text-2xl font-bold text-foreground mt-1">₹{totalRevenue.toLocaleString()}</p>
        </div>
        <div className="bg-card rounded-xl border border-border p-5">
          <p className="text-sm text-muted-foreground">Collected</p>
          <p className="text-2xl font-bold text-success mt-1">₹{paidAmount.toLocaleString()}</p>
        </div>
        <div className="bg-card rounded-xl border border-border p-5">
          <p className="text-sm text-muted-foreground">Outstanding</p>
          <p className="text-2xl font-bold text-warning mt-1">₹{pendingAmount.toLocaleString()}</p>
        </div>
      </div>

      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input placeholder="Search invoices..." className="pl-10" value={search} onChange={e => setSearch(e.target.value)} />
      </div>

      <div className="bg-card rounded-xl border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="text-left px-4 py-3 text-muted-foreground font-medium">Invoice</th>
                <th className="text-left px-4 py-3 text-muted-foreground font-medium">Patient</th>
                <th className="text-left px-4 py-3 text-muted-foreground font-medium">Date</th>
                <th className="text-left px-4 py-3 text-muted-foreground font-medium">Amount</th>
                <th className="text-left px-4 py-3 text-muted-foreground font-medium">Status</th>
                <th className="text-left px-4 py-3 text-muted-foreground font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(b => (
                <tr key={b.id} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                  <td className="px-4 py-3 font-medium text-foreground">{b.invoiceNumber}</td>
                  <td className="px-4 py-3 text-muted-foreground">{b.patientName}</td>
                  <td className="px-4 py-3 text-muted-foreground">{b.date}</td>
                  <td className="px-4 py-3 font-medium text-foreground">₹{b.total.toLocaleString()}</td>
                  <td className="px-4 py-3"><StatusBadge status={b.status} /></td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1">
                      <Button variant="ghost" size="sm" className="h-7 gap-1 text-xs" onClick={() => setSelectedBill(b)}>
                        <FileText className="h-3 w-3" />View
                      </Button>
                      {b.status !== 'Paid' && (
                        <Button variant="ghost" size="sm" className="h-7 text-xs text-success" onClick={() => markPaid(b.id)}>Mark Paid</Button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Invoice detail dialog */}
      <Dialog open={!!selectedBill} onOpenChange={() => setSelectedBill(null)}>
        <DialogContent className="max-w-md">
          <DialogHeader><DialogTitle>Invoice {selectedBill?.invoiceNumber}</DialogTitle></DialogHeader>
          {selectedBill && (
            <div className="space-y-4">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Patient</span>
                <span className="font-medium text-foreground">{selectedBill.patientName}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Date</span>
                <span className="text-foreground">{selectedBill.date}</span>
              </div>
              <div className="border-t border-border pt-3 space-y-2">
                {selectedBill.items.map((item, i) => (
                  <div key={i} className="flex justify-between text-sm">
                    <span className="text-muted-foreground">{item.description}</span>
                    <span className="text-foreground">₹{item.amount}</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-border pt-3 flex justify-between">
                <span className="font-semibold text-foreground">Total</span>
                <span className="font-bold text-foreground text-lg">₹{selectedBill.total.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center">
                <StatusBadge status={selectedBill.status} />
                <Button variant="outline" size="sm" className="gap-1" onClick={() => toast({ title: 'Invoice downloaded (demo)' })}>
                  <Download className="h-3.5 w-3.5" />Download PDF
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default BillingPage;
