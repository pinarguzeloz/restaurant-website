import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { menuItems, categories, searchMenuItems, getMenuItemsByCategory } from '../../data/menuData';
import { Card } from '../ui/Card';
import Button from '../ui/Button';
import { MenuItem } from '../../types';
import { useCart } from '../../context/CartContext';
import { Link } from 'react-router-dom';

const MenuList: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const { addToCart } = useCart();

  // Filter menu items based on active category and search query
  const filteredItems = (): MenuItem[] => {
    if (searchQuery.trim()) {
      return searchMenuItems(searchQuery);
    } else if (activeCategory) {
      return getMenuItemsByCategory(activeCategory);
    } else {
      return menuItems;
    }
  };

  const handleAddToCart = (item: MenuItem) => {
    addToCart(item, 1);
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row justify-between mb-8">
        {/* Search Bar */}
        <div className="relative mb-6 md:mb-0 md:w-1/3">
          <input
            type="text"
            placeholder="Search menu..."
            className="w-full px-4 py-2 pl-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-2">
          <button
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              activeCategory === '' ? 'bg-amber-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
            onClick={() => setActiveCategory('')}
          >
            All
          </button>
          {categories.map((category) => (
            <button
              key={category.id}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                activeCategory === category.name ? 'bg-amber-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
              onClick={() => setActiveCategory(category.name)}
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>

      {/* Menu Items Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredItems().map((item) => (
          <Card key={item.id} className="overflow-hidden transition-all duration-300 hover:shadow-lg h-full flex flex-col">
            <div className="relative h-56 overflow-hidden">
              <img 
                src={item.image} 
                alt={item.name} 
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
              />
              {item.popular && (
                <div className="absolute top-4 right-4 bg-amber-600 text-white text-sm font-bold px-3 py-1 rounded-full">
                  Popular
                </div>
              )}
            </div>
            <div className="p-6 flex flex-col flex-grow">
              <div className="flex justify-between items-start mb-3">
                <h3 className="text-xl font-bold text-gray-800">{item.name}</h3>
                <span className="text-amber-600 font-bold">${item.price.toFixed(2)}</span>
              </div>
              <p className="text-gray-600 mb-4 flex-grow">{item.description}</p>
              <div className="flex space-x-3 mt-2">
                <Button 
                  variant="primary" 
                  onClick={() => handleAddToCart(item)}
                  className="flex-1"
                >
                  Add to Cart
                </Button>
                <Link to={`/menu/item/${item.id}`} className="flex-1">
                  <Button variant="outline" fullWidth>
                    Details
                  </Button>
                </Link>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* No Results */}
      {filteredItems().length === 0 && (
        <div className="text-center py-12">
          <h3 className="text-xl font-semibold text-gray-600 mb-2">No items found</h3>
          <p className="text-gray-500">Try a different search or category</p>
        </div>
      )}
    </div>
  );
};

export default MenuList;