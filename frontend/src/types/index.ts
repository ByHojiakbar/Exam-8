export interface User {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  avatar?: string;
  role: 'user' | 'admin';
  addresses: Address[];
}

export interface Address {
  label: string;
  fullAddress: string;
  phone: string;
}

export interface Category {
  _id: string;
  name: string;
  icon?: string;
  image?: string;
}

export interface ProductVariant {
  color?: string;
  colorHex?: string;
  storage?: string;
  price: number;
  oldPrice?: number;
  stock: number;
}

export interface ProductSpec {
  key: string;
  value: string;
}

export interface Product {
  _id: string;
  name: string;
  description: string;
  category: Category;
  brand: string;
  images: string[];
  variants: ProductVariant[];
  specs: ProductSpec[];
  rating: number;
  reviewCount: number;
  batteryCapacity?: string;
  screenType?: string;
  screenDiagonal?: string;
  protectionClass?: string;
  builtInMemory?: string;
}

export interface CartItem {
  product: string;
  name: string;
  image: string;
  price: number;
  quantity: number;
  color?: string;
  storage?: string;
}

export interface Cart {
  _id: string;
  items: CartItem[];
  subtotal: number;
  discountCode?: string;
  discountAmount: number;
}

export interface Review {
  _id: string;
  user: {
    _id: string;
    firstName: string;
    lastName: string;
    avatar?: string;
  };
  rating: number;
  comment: string;
  images?: string[];
  createdAt: string;
}

export interface Order {
  _id: string;
  items: CartItem[];
  shippingAddress: Address;
  shipmentMethod: 'free' | 'express' | 'schedule';
  paymentMethod: 'credit_card' | 'paypal' | 'paypal_credit';
  subtotal: number;
  shippingCost: number;
  tax: number;
  total: number;
  status: 'pending' | 'confirmed' | 'shipping' | 'delivered' | 'cancelled';
  createdAt: string;
}
