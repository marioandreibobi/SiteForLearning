import { apiGet, apiPost, apiPut } from '@/lib/api';
import type { Order, PaginatedResponse, CreateOrderData, UpdateOrderStatusData } from '@/types';

const orderService = {
  getOrders(page?: number, limit?: number) {
    return apiGet<PaginatedResponse<Order>>('/orders', { params: { page, limit } });
  },

  getOrder(id: string) {
    return apiGet<Order>(`/orders/${id}`);
  },

  createOrder(data: CreateOrderData) {
    return apiPost<Order>('/orders', data);
  },

  cancelOrder(id: string) {
    return apiPost(`/orders/${id}/cancel`, {});
  },

  getAdminOrders(page?: number, limit?: number, status?: string) {
    return apiGet<PaginatedResponse<Order>>('/admin/orders', { params: { page, limit, status } });
  },

  updateOrderStatus(id: string, data: UpdateOrderStatusData) {
    return apiPut(`/admin/orders/${id}`, data);
  },
};

export default orderService;
