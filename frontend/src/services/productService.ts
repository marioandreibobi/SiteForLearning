import { apiGet, apiPost, apiPut, apiDelete } from '@/lib/api';
import type { Product, ProductQuery, PaginatedResponse, CreateProductData, UpdateProductData } from '@/types';

const productService = {
  getProducts(query?: ProductQuery) {
    return apiGet<PaginatedResponse<Product>>('/products', { params: query });
  },

  getProduct(id: string) {
    return apiGet<Product>(`/products/${id}`);
  },

  createProduct(data: CreateProductData) {
    return apiPost<Product>('/products', data);
  },

  updateProduct(id: string, data: UpdateProductData) {
    return apiPut<Product>(`/products/${id}`, data);
  },

  deleteProduct(id: string) {
    return apiDelete(`/products/${id}`);
  },
};

export default productService;
