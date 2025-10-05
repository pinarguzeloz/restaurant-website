import React from 'react';
import { useLocation } from 'react-router-dom';
import MenuList from '../components/menu/MenuList';

const MenuPage: React.FC = () => {
  // Get query params for any category filters
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const categoryParam = queryParams.get('category');
  
  return (
    <div>
      <div className="bg-amber-600 py-16 px-4">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Our Menu</h1>
          <p className="text-white/90 max-w-2xl mx-auto">
            Explore our diverse selection of dishes crafted with the finest ingredients and culinary expertise.
            {categoryParam && ` Currently viewing our ${categoryParam} selection.`}
          </p>
        </div>
      </div>
      
      <MenuList />
    </div>
  );
};

export default MenuPage;