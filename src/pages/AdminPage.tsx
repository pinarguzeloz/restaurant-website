import React, { useState } from 'react';
import { Layers, ShoppingBag, Calendar, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import MenuManagement from '../components/admin/MenuManagement';
import OrderManagement from '../components/admin/OrderManagement';
import ReservationManagement from '../components/admin/ReservationManagement';
import Button from '../components/ui/Button';

const AdminPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'menu' | 'orders' | 'reservations'>('orders');
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();
  
  // Redirect non-admin users
  if (!isAdmin) {
    navigate('/');
    return null;
  }
  
  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center py-4">
            <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
            <div className="flex items-center">
              <span className="mr-4 text-gray-600">Welcome, {user?.name}</span>
              <Button
                variant="outline"
                size="sm"
                onClick={handleLogout}
                icon={<LogOut size={16} />}
              >
                Logout
              </Button>
            </div>
          </div>
        </div>
      </div>
      
      <div className="container mx-auto px-4 py-8">
        {/* Tabs */}
        <div className="mb-8 border-b border-gray-200">
          <nav className="flex space-x-8">
            <button
              className={`py-4 px-1 inline-flex items-center border-b-2 font-medium text-sm ${
                activeTab === 'orders'
                  ? 'border-amber-600 text-amber-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
              onClick={() => setActiveTab('orders')}
            >
              <ShoppingBag size={18} className="mr-2" />
              Orders
            </button>
            <button
              className={`py-4 px-1 inline-flex items-center border-b-2 font-medium text-sm ${
                activeTab === 'menu'
                  ? 'border-amber-600 text-amber-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
              onClick={() => setActiveTab('menu')}
            >
              <Layers size={18} className="mr-2" />
              Menu Management
            </button>
            <button
              className={`py-4 px-1 inline-flex items-center border-b-2 font-medium text-sm ${
                activeTab === 'reservations'
                  ? 'border-amber-600 text-amber-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
              onClick={() => setActiveTab('reservations')}
            >
              <Calendar size={18} className="mr-2" />
              Reservations
            </button>
          </nav>
        </div>
        
        {/* Content */}
        <div>
          {activeTab === 'orders' && <OrderManagement />}
          {activeTab === 'menu' && <MenuManagement />}
          {activeTab === 'reservations' && <ReservationManagement />}
        </div>
      </div>
    </div>
  );
};

export default AdminPage;