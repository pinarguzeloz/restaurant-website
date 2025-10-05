import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, Plus, Minus } from 'lucide-react';
import { menuItems } from '../../data/menuData';
import Button from '../ui/Button';
import { useCart } from '../../context/CartContext';
import { useNotifications } from '../../context/NotificationContext';

const MenuItemDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { addNotification } = useNotifications();
  
  const menuItem = menuItems.find(item => item.id === id);
  const [quantity, setQuantity] = useState(1);
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({});
  const [specialInstructions, setSpecialInstructions] = useState('');
  
  if (!menuItem) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Item Not Found</h2>
        <p className="text-gray-600 mb-8">The menu item you're looking for doesn't exist.</p>
        <Button variant="primary" onClick={() => navigate('/menu')}>
          Back to Menu
        </Button>
      </div>
    );
  }

  const incrementQuantity = () => {
    setQuantity(prev => prev + 1);
  };

  const decrementQuantity = () => {
    setQuantity(prev => (prev > 1 ? prev - 1 : 1));
  };

  const handleOptionChange = (optionName: string, value: string) => {
    setSelectedOptions(prev => ({
      ...prev,
      [optionName]: value
    }));
  };

  const handleAddToCart = () => {
    addToCart(menuItem, quantity, selectedOptions, specialInstructions);
    addNotification({
      userId: 'guest', // Will be replaced with actual user ID if logged in
      message: `${menuItem.name} added to your cart`,
      read: false,
      type: 'order'
    });
    navigate('/menu');
  };

  // Calculate total price including options
  const calculateTotalPrice = () => {
    let totalPrice = menuItem.price;
    
    if (menuItem.options) {
      menuItem.options.forEach(option => {
        const selectedValue = selectedOptions[option.name];
        if (selectedValue) {
          const choice = option.choices.find(c => c.label === selectedValue);
          if (choice) {
            totalPrice += choice.price;
          }
        }
      });
    }
    
    return totalPrice * quantity;
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <button
        onClick={() => navigate('/menu')}
        className="flex items-center text-amber-600 hover:text-amber-700 mb-8 transition-colors"
      >
        <ChevronLeft size={20} />
        <span className="ml-1">Back to Menu</span>
      </button>

      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="md:flex">
          {/* Image Section */}
          <div className="md:w-1/2">
            <img
              src={menuItem.image}
              alt={menuItem.name}
              className="w-full h-96 object-cover"
            />
          </div>

          {/* Details Section */}
          <div className="md:w-1/2 p-8">
            <div className="mb-6">
              <div className="flex justify-between items-start">
                <h1 className="text-3xl font-bold text-gray-800 mb-2">{menuItem.name}</h1>
                <span className="text-2xl font-bold text-amber-600">${menuItem.price.toFixed(2)}</span>
              </div>
              <p className="text-gray-600 mb-4">{menuItem.description}</p>
              <div className="bg-amber-50 px-4 py-2 rounded-md inline-block">
                <span className="text-amber-800 font-medium">{menuItem.category}</span>
              </div>
            </div>

            {/* Options Section */}
            {menuItem.options && menuItem.options.length > 0 && (
              <div className="mb-6">
                <h3 className="text-lg font-bold text-gray-800 mb-3">Customize Your Order</h3>
                {menuItem.options.map((option, index) => (
                  <div key={index} className="mb-4">
                    <label className="block text-gray-700 font-medium mb-2">{option.name}</label>
                    <div className="grid grid-cols-2 gap-2">
                      {option.choices.map((choice, choiceIndex) => (
                        <div key={choiceIndex} className="flex items-center">
                          <input
                            type="radio"
                            id={`${option.name}-${choice.label}`}
                            name={option.name}
                            value={choice.label}
                            checked={selectedOptions[option.name] === choice.label}
                            onChange={() => handleOptionChange(option.name, choice.label)}
                            className="mr-2"
                          />
                          <label
                            htmlFor={`${option.name}-${choice.label}`}
                            className="text-gray-700 flex justify-between w-full"
                          >
                            <span>{choice.label}</span>
                            {choice.price > 0 && <span>+${choice.price.toFixed(2)}</span>}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Special Instructions */}
            <div className="mb-6">
              <label className="block text-gray-700 font-medium mb-2">Special Instructions</label>
              <textarea
                value={specialInstructions}
                onChange={(e) => setSpecialInstructions(e.target.value)}
                placeholder="Any special requests for this item?"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500"
                rows={3}
              />
            </div>

            {/* Quantity & Add to Cart */}
            <div className="mt-8">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center">
                  <button
                    onClick={decrementQuantity}
                    className="bg-gray-200 hover:bg-gray-300 text-gray-800 w-10 h-10 rounded-l-md flex items-center justify-center transition-colors"
                  >
                    <Minus size={20} />
                  </button>
                  <span className="w-12 h-10 flex items-center justify-center border-t border-b border-gray-300 text-gray-800 font-medium">
                    {quantity}
                  </span>
                  <button
                    onClick={incrementQuantity}
                    className="bg-gray-200 hover:bg-gray-300 text-gray-800 w-10 h-10 rounded-r-md flex items-center justify-center transition-colors"
                  >
                    <Plus size={20} />
                  </button>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-600">Total Price</p>
                  <p className="text-2xl font-bold text-amber-600">${calculateTotalPrice().toFixed(2)}</p>
                </div>
              </div>
              <Button
                variant="primary"
                fullWidth
                size="lg"
                onClick={handleAddToCart}
              >
                Add to Cart
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MenuItemDetail;