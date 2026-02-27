export const APP_NAME = 'TechShop';

export const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

export const ROLES = [
  { value: 'CUSTOMER', label: 'Client' },
  { value: 'ADMIN', label: 'Administrator' },
  { value: 'MANAGER', label: 'Manager' },
] as const;

export const ORDER_STATUSES = [
  { value: 'PENDING', label: 'In asteptare', color: 'warning' },
  { value: 'CONFIRMED', label: 'Confirmat', color: 'info' },
  { value: 'SHIPPED', label: 'Expediat', color: 'primary' },
  { value: 'DELIVERED', label: 'Livrat', color: 'success' },
  { value: 'CANCELLED', label: 'Anulat', color: 'danger' },
] as const;

export const PAYMENT_STATUSES = [
  { value: 'PENDING', label: 'In asteptare', color: 'warning' },
  { value: 'PAID', label: 'Platit', color: 'success' },
  { value: 'FAILED', label: 'Esuat', color: 'danger' },
  { value: 'REFUNDED', label: 'Rambursat', color: 'info' },
] as const;

export const CATEGORIES = [
  'Electronics',
  'Audio',
  'Peripherals',
  'Accessories',
  'Gaming',
] as const;

export const ITEMS_PER_PAGE = 12;
