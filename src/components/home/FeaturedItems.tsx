import React from 'react';
import { Link } from 'react-router-dom';
import { getPopularItems } from '../../data/menuData';
import { Card } from '../ui/Card';
import Button from '../ui/Button';
import { useCart } from '../../context/CartContext';

const FeaturedItems: React.FC = () => {
  const popularItems = getPopularItems();
  const { addToCart } = useCart();

  const handleAddToCart = (itemId: string) => {
    const item = popularItems.find(item => item.id === itemId);
    if (item) {
      addToCart(item, 1);
    }
  };

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Most Popular Dishes</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Discover our chef's selections and customer favorites. These signature dishes represent 
            the best of our culinary craftsmanship.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {popularItems.slice(0, 3).map((item) => (
            <Card key={item.id} className="overflow-hidden transition-all duration-300 hover:shadow-lg h-full flex flex-col">
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                />
                <div className="absolute top-4 right-4 bg-amber-600 text-white text-sm font-bold px-3 py-1 rounded-full">
                  Popular
                </div>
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
                    onClick={() => handleAddToCart(item.id)}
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

        <div className="text-center mt-12">
          <Link to="/menu">
            <Button variant="outline" size="lg">
              View Full Menu
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedItems;