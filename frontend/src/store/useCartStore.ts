import { create } from 'zustand';
import { Cart } from '../types';
import { cartApi } from '../services/api';

interface CartState {
  cart: Cart | null;
  isLoading: boolean;
  fetchCart: () => Promise<void>;
  addItem: (data: any) => Promise<void>;
  updateItem: (product: string, quantity: number) => Promise<void>;
  removeItem: (productId: string) => Promise<void>;
  applyDiscount: (code: string) => Promise<void>;
  clearCart: () => Promise<void>;
}

export const useCartStore = create<CartState>((set) => ({
  cart: null,
  isLoading: false,

  fetchCart: async () => {
    set({ isLoading: true });
    try {
      const res = await cartApi.getCart();
      set({ cart: res.data });
    } finally {
      set({ isLoading: false });
    }
  },

  addItem: async (data) => {
    const res = await cartApi.addItem(data);
    set({ cart: res.data });
  },

  updateItem: async (product, quantity) => {
    const res = await cartApi.updateItem({ product, quantity });
    set({ cart: res.data });
  },

  removeItem: async (productId) => {
    const res = await cartApi.removeItem(productId);
    set({ cart: res.data });
  },

  applyDiscount: async (code) => {
    const res = await cartApi.applyDiscount({ code });
    set({ cart: res.data });
  },

  clearCart: async () => {
    await cartApi.clearCart();
    set({ cart: null });
  },
}));
