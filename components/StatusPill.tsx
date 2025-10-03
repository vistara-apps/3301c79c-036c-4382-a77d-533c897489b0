'use client';

interface StatusPillProps {
  status: 'active' | 'found' | 'expired' | 'pending' | 'confirmed' | 'rejected' | 'completed' | 'cancelled';
}

export function StatusPill({ status }: StatusPillProps) {
  const statusConfig = {
    active: { label: 'Active', className: 'status-active' },
    found: { label: 'Found', className: 'status-found' },
    expired: { label: 'Expired', className: 'status-expired' },
    pending: { label: 'Pending', className: 'status-pending' },
    confirmed: { label: 'Confirmed', className: 'status-found' },
    rejected: { label: 'Rejected', className: 'status-expired' },
    completed: { label: 'Completed', className: 'status-active' },
    cancelled: { label: 'Cancelled', className: 'status-expired' },
  };

  const config = statusConfig[status];

  return (
    <span className={`status-pill ${config.className}`}>
      {config.label}
    </span>
  );
}
