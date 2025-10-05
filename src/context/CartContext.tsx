import React, { createContext, useContext, useState, useEffect } from 'react';
import { CartItem, MenuItem } from '../types';

interface CartContextType {
  cartItems: CartItem[];
  addToCart: (item: MenuItem, quantity: number, selectedOptions?: Record<string, string>, specialInstructions?: string) => void;
  removeFromCart: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  getCartTotal: () => number;
  itemCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [itemCount, setItemCount] = useState<number>(0);

  // Load cart from localStorage on initial render
  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      try {
        const parsedCart = JSON.parse(savedCart);
        setCartItems(parsedCart);
        updateItemCount(parsedCart);
      } catch (error) {
        console.error('Error parsing saved cart:', error);
      }
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cartItems));
    updateItemCount(cartItems);
  }, [cartItems]);

  const updateItemCount = (items: CartItem[]) => {
    const count = items.reduce((sum, item) => sum + item.quantity, 0);
    setItemCount(count);
  };

  const addToCart = (
    menuItem: MenuItem, 
    quantity: number, 
    selectedOptions?: Record<string, string>,
    specialInstructions?: string
  ) => {
    setCartItems(prevItems => {
      // Check if this item (with same options) already exists in cart
      const existingItemIndex = prevItems.findIndex(item => 
        item.menuItem.id === menuItem.id && 
        JSON.stringify(item.selectedOptions) === JSON.stringify(selectedOptions)
      );

      if (existingItemIndex >= 0) {
        // Update existing item
        const updatedItems = [...prevItems];
        updatedItems[existingItemIndex].quantity += quantity;
        return updatedItems;
      } else {
        // Add new item
        return [...prevItems, {
          menuItem,
          quantity,
          selectedOptions,
          specialInstructions
        }];
      }
    });
  };

  const removeFromCart = (itemId: string) => {
    setCartItems(prevItems => prevItems.filter(item => item.menuItem.id !== itemId));
  };

  const updateQuantity = (itemId: string, quantity: number) => {
    setCartItems(prevItems => 
      prevItems.map(item => 
        item.menuItem.id === itemId
          ? { ...item, quantity: Math.max(1, quantity) }
          : item
      )
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const getCartTotal = () => {
    return cartItems.reduce((total, item) => {
      // Base price
      let itemPrice = item.menuItem.price;
      
      // Add price for options if any
      if (item.selectedOptions && item.menuItem.options) {
        item.menuItem.options.forEach(option => {
          const selectedChoice = item.selectedOptions?.[option.name];
          if (selectedChoice) {
            const choice = option.choices.find(c => c.label === selectedChoice);
            if (choice) {
              itemPrice += choice.price;
            }
          }
        });
      }
      
      return total + (itemPrice * item.quantity);
    }, 0);
  };

  return (
    <CartContext.Provider 
      value={{ 
        cartItems, 
        addToCart, 
        removeFromCart, 
        updateQuantity, 
        clearCart, 
        getCartTotal,
        itemCount
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};