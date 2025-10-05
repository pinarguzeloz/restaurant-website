import { Order } from '../types';

// Sample orders data
export const orders: Order[] = [
  {
    id: 'order1',
    userId: '2',
    items: [
      {
        menuItem: {
          id: '1',
          name: 'Bruschetta',
          description: 'Toasted bread topped with diced tomatoes, fresh basil, garlic, and olive oil',
          price: 8.99,
          image: 'https://images.pexels.com/photos/6825239/pexels-photo-6825239.jpeg',
          category: 'Appetizers',
          available: true,
        },
        quantity: 1
      },
      {
        menuItem: {
          id: '7',
          name: 'Spaghetti Bolognese',
          description: 'Spaghetti with rich meat sauce and parmesan cheese',
          price: 15.99,
          image: 'https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg',
          category: 'Pasta',
          available: true,
        },
        quantity: 2
      }
    ],
    status: 'delivered',
    totalAmount: 40.97,
    orderDate: new Date('2025-05-20T18:30:00'),
    deliveryAddress: '123 Main St, City',
    paymentMethod: 'credit_card'
  },
  {
    id: 'order2',
    userId: '2',
    items: [
      {
        menuItem: {
          id: '6',
          name: 'Grilled Salmon',
          description: 'Fresh Atlantic salmon fillet grilled with lemon butter, served with asparagus and wild rice',
          price: 22.99,
          image: 'https://images.pexels.com/photos/262959/pexels-photo-262959.jpeg',
          category: 'Main Courses',
          available: true,
        },
        quantity: 1,
      },
      {
        menuItem: {
          id: '12',
          name: 'Tiramisu',
          description: 'Classic Italian dessert with layers of coffee-soaked ladyfingers and mascarpone cream',
          price: 8.99,
          image: 'https://images.pexels.com/photos/6120398/pexels-photo-6120398.jpeg',
          category: 'Desserts',
          available: true,
        },
        quantity: 1
      }
    ],
    status: 'preparing',
    totalAmount: 31.98,
    orderDate: new Date('2025-05-22T19:15:00'),
    deliveryAddress: '123 Main St, City',
    paymentMethod: 'cash'
  }
];

// Get all orders for a user
export const getUserOrders = (userId: string): Order[] => {
  return orders.filter(order => order.userId === userId);
};

// Get order by ID
export const getOrderById = (orderId: string): Order | undefined => {
  return orders.find(order => order.id === orderId);
};

// Update order status (simulated)
export const updateOrderStatus = (orderId: string, status: Order['status']): Order | undefined => {
  const orderIndex = orders.findIndex(order => order.id === orderId);
  if (orderIndex !== -1) {
    orders[orderIndex] = { ...orders[orderIndex], status };
    return orders[orderIndex];
  }
  return undefined;
};

// Create new order (simulated)
export const createOrder = (newOrder: Omit<Order, 'id' | 'orderDate'>): Order => {
  const order: Order = {
    ...newOrder,
    id: `order${orders.length + 1}`,
    orderDate: new Date()
  };
  orders.push(order);
  return order;
};