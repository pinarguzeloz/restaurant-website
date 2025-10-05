// Define shared TypeScript types for the application

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'customer';
  phone?: string;
  address?: string;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  available: boolean;
  popular?: boolean;
  options?: MenuItemOption[];
}

export interface MenuItemOption {
  name: string;
  choices: {
    label: string;
    price: number;
  }[];
}

export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
  selectedOptions?: {
    [key: string]: string;
  };
  specialInstructions?: string;
}

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  status: 'pending' | 'confirmed' | 'preparing' | 'ready' | 'delivered' | 'cancelled';
  totalAmount: number;
  orderDate: Date;
  deliveryAddress?: string;
  paymentMethod: 'cash' | 'credit_card' | 'online';
  specialInstructions?: string;
}

export interface Reservation {
  id: string;
  userId: string;
  name: string;
  email: string;
  phone: string;
  date: Date;
  time: string;
  partySize: number;
  status: 'pending' | 'confirmed' | 'cancelled';
  specialRequests?: string;
}

export interface Category {
  id: string;
  name: string;
  image?: string;
}

export interface Notification {
  id: string;
  userId: string;
  message: string;
  read: boolean;
  createdAt: Date;
  type: 'order' | 'reservation' | 'promo' | 'system';
  relatedId?: string;
}