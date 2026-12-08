import React from 'react';
import { OrderStatus } from '../types';

export function getStatusBadgeClass(status: OrderStatus): string {
  switch (status) {
    case 'New':
    case 'Confirmed':
      return 'bg-light-secondary-container text-light-on-secondary-container';
    case 'Preparing':
    case 'Out for Delivery':
      return 'bg-warning-container text-on-warning-container';
    case 'Ready for Pickup':
    case 'Delivered':
      return 'bg-light-tertiary-container text-light-on-tertiary-container';
    case 'Cancelled':
      return 'bg-light-error-container text-light-on-error-container';
    default:
      return 'bg-light-surface-container text-light-on-surface-variant';
  }
}

export function StatusBadge({ status }: { status: OrderStatus }) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full font-label text-label-md whitespace-nowrap ${getStatusBadgeClass(
        status
      )}`}
    >
      {status}
    </span>
  );
}
