import React from 'react';
import { useParams } from 'react-router-dom';
import MenuItemDetail from '../components/menu/MenuItemDetail';

const MenuItemPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  
  return (
    <div className="py-8">
      <MenuItemDetail />
    </div>
  );
};

export default MenuItemPage;