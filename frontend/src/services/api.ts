import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api',
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

// Auth
export const authApi = {
  register: (data: any) => api.post('/auth/register', data),
  login: (data: any) => api.post('/auth/login', data),
  verifyOtp: (data: any) => api.post('/auth/verify-otp', data),
  forgotPassword: (data: any) => api.post('/auth/forgot-password', data),
  resetPassword: (data: any) => api.post('/auth/reset-password', data),
};

// User
export const userApi = {
  getMe: () => api.get('/users/me'),
  updateMe: (data: any) => api.put('/users/me', data),
  getAddresses: () => api.get('/users/me/addresses'),
  addAddress: (data: any) => api.put('/users/me/addresses', data),
  updateAddress: (index: number, data: any) => api.put(`/users/me/addresses/${index}`, data),
  deleteAddress: (index: number) => api.delete(`/users/me/addresses/${index}`),
};

// Products
export const productApi = {
  getAll: (params?: any) => api.get('/products', { params }),
  getOne: (id: string) => api.get(`/products/${id}`),
  getRelated: (id: string) => api.get(`/products/${id}/related`),
};

// Categories
export const categoryApi = {
  getAll: () => api.get('/categories'),
};

// Cart
export const cartApi = {
  getCart: () => api.get('/cart'),
  addItem: (data: any) => api.post('/cart/items', data),
  updateItem: (data: any) => api.put('/cart/items', data),
  removeItem: (productId: string) => api.delete(`/cart/items/${productId}`),
  applyDiscount: (data: any) => api.post('/cart/discount', data),
  clearCart: () => api.delete('/cart'),
};

// Orders
export const orderApi = {
  create: (data: any) => api.post('/orders', data),
  getMyOrders: () => api.get('/orders/my'),
  getOne: (id: string) => api.get(`/orders/my/${id}`),
  cancel: (id: string) => api.put(`/orders/my/${id}/cancel`),
};

// Reviews
export const reviewApi = {
  getByProduct: (productId: string) => api.get(`/reviews/product/${productId}`),
  create: (data: any) => api.post('/reviews', data),
  update: (id: string, data: any) => api.put(`/reviews/${id}`, data),
  delete: (id: string) => api.delete(`/reviews/${id}`),
};

export default api;
