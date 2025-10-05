import { MenuItem, Category } from '../types';

// Food categories
export const categories: Category[] = [
  { id: '1', name: 'Appetizers', image: 'https://images.pexels.com/photos/5718071/pexels-photo-5718071.jpeg' },
  { id: '2', name: 'Main Courses', image: 'https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg' },
  { id: '3', name: 'Pasta', image: 'https://images.pexels.com/photos/1527603/pexels-photo-1527603.jpeg' },
  { id: '4', name: 'Seafood', image: 'https://images.pexels.com/photos/566345/pexels-photo-566345.jpeg' },
  { id: '5', name: 'Desserts', image: 'https://images.pexels.com/photos/376464/pexels-photo-376464.jpeg' },
  { id: '6', name: 'Beverages', image: 'https://images.pexels.com/photos/1640774/pexels-photo-1640774.jpeg' },
];

// Sample menu items
export const menuItems: MenuItem[] = [
  // Appetizers
  {
    id: '1',
    name: 'Bruschetta',
    description: 'Toasted bread topped with diced tomatoes, fresh basil, garlic, and olive oil',
    price: 8.99,
    image: 'https://images.pexels.com/photos/6825239/pexels-photo-6825239.jpeg',
    category: 'Appetizers',
    available: true,
    popular: true,
  },
  {
    id: '2',
    name: 'Calamari Fritti',
    description: 'Crispy fried calamari served with marinara sauce and lemon wedges',
    price: 12.99,
    image: 'https://images.pexels.com/photos/14088217/pexels-photo-14088217.jpeg',
    category: 'Appetizers',
    available: true,
  },
  {
    id: '3',
    name: 'Mozzarella Sticks',
    description: 'Breaded mozzarella cheese, fried and served with marinara sauce',
    price: 9.99,
    image: 'https://images.pexels.com/photos/14075705/pexels-photo-14075705.jpeg',
    category: 'Appetizers',
    available: true,
  },
  
  // Main Courses
  {
    id: '4',
    name: 'Grilled Ribeye Steak',
    description: '12oz ribeye steak grilled to perfection, served with roasted potatoes and seasonal vegetables',
    price: 29.99,
    image: 'https://images.pexels.com/photos/1639561/pexels-photo-1639561.jpeg',
    category: 'Main Courses',
    available: true,
    popular: true,
    options: [
      {
        name: 'Doneness',
        choices: [
          { label: 'Rare', price: 0 },
          { label: 'Medium Rare', price: 0 },
          { label: 'Medium', price: 0 },
          { label: 'Medium Well', price: 0 },
          { label: 'Well Done', price: 0 },
        ]
      },
      {
        name: 'Side',
        choices: [
          { label: 'Roasted Potatoes', price: 0 },
          { label: 'Mashed Potatoes', price: 1.50 },
          { label: 'French Fries', price: 1.00 },
          { label: 'Rice Pilaf', price: 1.00 },
        ]
      }
    ]
  },
  {
    id: '5',
    name: 'Chicken Parmesan',
    description: 'Breaded chicken breast topped with marinara sauce and melted mozzarella, served with spaghetti',
    price: 18.99,
    image: 'https://images.pexels.com/photos/11220209/pexels-photo-11220209.jpeg',
    category: 'Main Courses',
    available: true,
  },
  {
    id: '6',
    name: 'Grilled Salmon',
    description: 'Fresh Atlantic salmon fillet grilled with lemon butter, served with asparagus and wild rice',
    price: 22.99,
    image: 'https://images.pexels.com/photos/262959/pexels-photo-262959.jpeg',
    category: 'Main Courses',
    available: true,
    popular: true,
  },
  
  // Pasta
  {
    id: '7',
    name: 'Spaghetti Bolognese',
    description: 'Spaghetti with rich meat sauce and parmesan cheese',
    price: 15.99,
    image: 'https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg',
    category: 'Pasta',
    available: true,
    popular: true,
  },
  {
    id: '8',
    name: 'Fettuccine Alfredo',
    description: 'Fettuccine pasta in a creamy parmesan sauce',
    price: 16.99,
    image: 'https://images.pexels.com/photos/5175537/pexels-photo-5175537.jpeg',
    category: 'Pasta',
    available: true,
    options: [
      {
        name: 'Protein',
        choices: [
          { label: 'None', price: 0 },
          { label: 'Grilled Chicken', price: 4.99 },
          { label: 'Shrimp', price: 6.99 }
        ]
      }
    ]
  },
  {
    id: '9',
    name: 'Penne Arrabbiata',
    description: 'Penne pasta in a spicy tomato sauce with garlic and chili peppers',
    price: 14.99,
    image: 'https://images.pexels.com/photos/1437267/pexels-photo-1437267.jpeg',
    category: 'Pasta',
    available: true,
  },
  
  // Seafood
  {
    id: '10',
    name: 'Lobster Tail',
    description: 'Broiled lobster tail with drawn butter and lemon',
    price: 34.99,
    image: 'https://images.pexels.com/photos/566345/pexels-photo-566345.jpeg',
    category: 'Seafood',
    available: true,
  },
  {
    id: '11',
    name: 'Shrimp Scampi',
    description: 'Shrimp sautéed in garlic butter sauce, served over linguine',
    price: 21.99,
    image: 'https://images.pexels.com/photos/699953/pexels-photo-699953.jpeg',
    category: 'Seafood',
    available: true,
  },
  
  // Desserts
  {
    id: '12',
    name: 'Tiramisu',
    description: 'Classic Italian dessert with layers of coffee-soaked ladyfingers and mascarpone cream',
    price: 8.99,
    image: 'https://images.pexels.com/photos/6120398/pexels-photo-6120398.jpeg',
    category: 'Desserts',
    available: true,
    popular: true,
  },
  {
    id: '13',
    name: 'Chocolate Lava Cake',
    description: 'Warm chocolate cake with a molten center, served with vanilla ice cream',
    price: 9.99,
    image: 'https://images.pexels.com/photos/132694/pexels-photo-132694.jpeg',
    category: 'Desserts',
    available: true,
  },
  
  // Beverages
  {
    id: '14',
    name: 'Fresh Lemonade',
    description: 'Freshly squeezed lemonade with mint leaves',
    price: 4.99,
    image: 'https://images.pexels.com/photos/1625235/pexels-photo-1625235.jpeg',
    category: 'Beverages',
    available: true,
  },
  {
    id: '15',
    name: 'Italian Soda',
    description: 'Carbonated water with your choice of flavor syrup',
    price: 3.99,
    image: 'https://images.pexels.com/photos/1189261/pexels-photo-1189261.jpeg',
    category: 'Beverages',
    available: true,
    options: [
      {
        name: 'Flavor',
        choices: [
          { label: 'Cherry', price: 0 },
          { label: 'Blueberry', price: 0 },
          { label: 'Raspberry', price: 0 },
          { label: 'Vanilla', price: 0 }
        ]
      }
    ]
  }
];

// Function to get menu items by category
export const getMenuItemsByCategory = (category: string): MenuItem[] => {
  return menuItems.filter(item => item.category === category && item.available);
};

// Function to get popular menu items
export const getPopularItems = (): MenuItem[] => {
  return menuItems.filter(item => item.popular && item.available);
};

// Function to search menu items
export const searchMenuItems = (query: string): MenuItem[] => {
  const lowercaseQuery = query.toLowerCase();
  return menuItems.filter(item => 
    (item.name.toLowerCase().includes(lowercaseQuery) || 
     item.description.toLowerCase().includes(lowercaseQuery)) &&
    item.available
  );
};