import React from 'react';
import { cn } from '@/lib/utils';

interface StatusBadgeProps {
  status: string;
  className?: string;
}

const statusStyles: Record<string, string> = {
  Active: 'bg-success/10 text-success',
  Inactive: 'bg-muted text-muted-foreground',
  Available: 'bg-success/10 text-success',
  Busy: 'bg-warning/10 text-warning',
  'On Leave': 'bg-muted text-muted-foreground',
  Scheduled: 'bg-info/10 text-info',
  'In Progress': 'bg-warning/10 text-warning',
  Completed: 'bg-success/10 text-success',
  Cancelled: 'bg-destructive/10 text-destructive',
  Paid: 'bg-success/10 text-success',
  Pending: 'bg-warning/10 text-warning',
  Overdue: 'bg-destructive/10 text-destructive',
};

const StatusBadge: React.FC<StatusBadgeProps> = ({ status, className }) => (
  <span className={cn('inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium', statusStyles[status] || 'bg-muted text-muted-foreground', className)}>
    {status}
  </span>
);

export default StatusBadge;
