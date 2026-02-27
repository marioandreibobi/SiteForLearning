import { apiGet, apiPost, apiPut, apiDelete } from '@/lib/api';
import type { Cart, AddToCartData, UpdateCartItemData } from '@/types';

const cartService = {
  getCart() {
    return apiGet<Cart>('/cart');
  },

  addToCart(data: AddToCartData) {
    return apiPost('/cart/items', data);
  },

  updateCartItem(id: string, data: UpdateCartItemData) {
    return apiPut(`/cart/items/${id}`, data);
  },

  removeCartItem(id: string) {
    return apiDelete(`/cart/items/${id}`);
  },
};

export default cartService;
