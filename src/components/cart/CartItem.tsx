import React from 'react';
import { Trash, Plus, Minus } from 'lucide-react';
import Button from '../ui/Button';
import { CartItem as CartItemType } from '../../types';
import { useCart } from '../../context/CartContext';

interface CartItemProps {
  item: CartItemType;
}

const CartItem: React.FC<CartItemProps> = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();
  const { menuItem, quantity, selectedOptions } = item;

  // Calculate item total price with options
  const calculateItemPrice = () => {
    let itemPrice = menuItem.price;
    
    // Add price for options if any
    if (selectedOptions && menuItem.options) {
      menuItem.options.forEach(option => {
        const selectedChoice = selectedOptions[option.name];
        if (selectedChoice) {
          const choice = option.choices.find(c => c.label === selectedChoice);
          if (choice) {
            itemPrice += choice.price;
          }
        }
      });
    }
    
    return itemPrice * quantity;
  };

  const handleIncreaseQuantity = () => {
    updateQuantity(menuItem.id, quantity + 1);
  };

  const handleDecreaseQuantity = () => {
    if (quantity > 1) {
      updateQuantity(menuItem.id, quantity - 1);
    }
  };

  return (
    <div className="flex flex-col sm:flex-row py-6 border-b border-gray-200 last:border-0">
      {/* Image */}
      <div className="sm:w-24 h-24 flex-shrink-0 bg-gray-100 rounded-md overflow-hidden mb-4 sm:mb-0">
        <img src={menuItem.image} alt={menuItem.name} className="w-full h-full object-cover" />
      </div>
      
      {/* Details */}
      <div className="sm:ml-6 flex-1 flex flex-col">
        <div className="flex justify-between">
          <div>
            <h3 className="text-lg font-medium text-gray-900">{menuItem.name}</h3>
            <p className="mt-1 text-sm text-gray-500">${menuItem.price.toFixed(2)}</p>
          </div>
          <p className="text-lg font-medium text-gray-900">${calculateItemPrice().toFixed(2)}</p>
        </div>
        
        {/* Selected Options */}
        {selectedOptions && Object.keys(selectedOptions).length > 0 && (
          <div className="mt-2">
            {Object.entries(selectedOptions).map(([option, choice]) => (
              <div key={option} className="text-sm text-gray-500">
                <span className="font-medium">{option}:</span> {choice}
              </div>
            ))}
          </div>
        )}
        
        {/* Special Instructions */}
        {item.specialInstructions && (
          <div className="mt-2 text-sm text-gray-500">
            <span className="font-medium">Special Instructions:</span> {item.specialInstructions}
          </div>
        )}
        
        {/* Quantity and Remove Controls */}
        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center">
            <button
              onClick={handleDecreaseQuantity}
              className="bg-gray-200 hover:bg-gray-300 text-gray-800 w-8 h-8 rounded-l-md flex items-center justify-center transition-colors"
            >
              <Minus size={16} />
            </button>
            <span className="w-10 h-8 flex items-center justify-center border-t border-b border-gray-300 text-gray-800 font-medium">
              {quantity}
            </span>
            <button
              onClick={handleIncreaseQuantity}
              className="bg-gray-200 hover:bg-gray-300 text-gray-800 w-8 h-8 rounded-r-md flex items-center justify-center transition-colors"
            >
              <Plus size={16} />
            </button>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => removeFromCart(menuItem.id)}
            icon={<Trash size={16} />}
            className="text-red-600"
          >
            Remove
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CartItem;