import { OrderStatus, PaymentStatus } from '@/types/common';
import { Product } from '@/types/product';

export interface OrderItem {
  id: string;
  orderId: string;
  productId: string;
  product: Product;
  quantity: number;
  price: number;
}

export interface Order {
  id: string;
  userId: string;
  status: OrderStatus;
  totalAmount: number;
  shippingAddress: string;
  paymentMethod: string;
  paymentStatus: PaymentStatus;
  items: OrderItem[];
  createdAt: string;
}

export interface CreateOrderData {
  shippingAddress: string;
  paymentMethod: string;
}

export interface UpdateOrderStatusData {
  status: OrderStatus;
}
