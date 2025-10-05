import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ShoppingCart, User, Bell } from 'lucide-react';
import Button from '../ui/Button';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { useNotifications } from '../../context/NotificationContext';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, logout, isAdmin } = useAuth();
  const { itemCount } = useCart();
  const { unreadCount } = useNotifications();
  const location = useLocation();

  const isActive = (path: string) => {
    return location.pathname === path ? 'text-amber-600' : 'text-gray-700';
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const handleLogout = () => {
    logout();
    closeMenu();
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white shadow-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="text-2xl font-bold text-amber-600 flex items-center">
            <span className="mr-2">🍽️</span>
            <span>Restoran</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <Link to="/" className={`font-medium ${isActive('/')}`}>
              Home
            </Link>
            <Link to="/menu" className={`font-medium ${isActive('/menu')}`}>
              Menu
            </Link>
            <Link to="/reservations" className={`font-medium ${isActive('/reservations')}`}>
              Reservations
            </Link>
            <Link to="/contact" className={`font-medium ${isActive('/contact')}`}>
              Contact
            </Link>
          </nav>

          {/* User Controls */}
          <div className="hidden md:flex items-center space-x-4">
            {user ? (
              <>
                {isAdmin ? (
                  <Link to="/admin">
                    <Button variant="outline" size="sm">
                      Admin Panel
                    </Button>
                  </Link>
                ) : (
                  <Link to="/cart" className="relative">
                    <Button variant="ghost" size="sm" icon={<ShoppingCart size={20} />}>
                      Cart
                    </Button>
                    {itemCount > 0 && (
                      <span className="absolute -top-1 -right-1 bg-amber-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                        {itemCount}
                      </span>
                    )}
                  </Link>
                )}

                <Link to="/notifications" className="relative">
                  <Button variant="ghost" size="sm" icon={<Bell size={20} />}>
                    
                  </Button>
                  {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                      {unreadCount}
                    </span>
                  )}
                </Link>

                <Link to="/profile">
                  <Button variant="ghost" size="sm" icon={<User size={20} />}>
                    {user.name}
                  </Button>
                </Link>

                <Button variant="outline" size="sm" onClick={handleLogout}>
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Link to="/login">
                  <Button variant="outline" size="sm">
                    Login
                  </Button>
                </Link>
                <Link to="/register">
                  <Button variant="primary" size="sm">
                    Register
                  </Button>
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center space-x-4">
            {user && !isAdmin && (
              <Link to="/cart" className="relative">
                <ShoppingCart size={24} className="text-gray-700" />
                {itemCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-amber-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {itemCount}
                  </span>
                )}
              </Link>
            )}
            <button
              onClick={toggleMenu}
              className="text-gray-700 hover:text-amber-600 focus:outline-none"
              aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden bg-white fixed inset-y-0 right-0 w-full transform transition-transform duration-300 ease-in-out z-50 shadow-xl ${
          isMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex justify-end p-4">
          <button
            onClick={closeMenu}
            className="text-gray-700 hover:text-amber-600 focus:outline-none"
            aria-label="Close menu"
          >
            <X size={24} />
          </button>
        </div>

        <div className="flex flex-col px-4 py-6 space-y-6">
          <Link
            to="/"
            className={`text-lg font-medium ${isActive('/')}`}
            onClick={closeMenu}
          >
            Home
          </Link>
          <Link
            to="/menu"
            className={`text-lg font-medium ${isActive('/menu')}`}
            onClick={closeMenu}
          >
            Menu
          </Link>
          <Link
            to="/reservations"
            className={`text-lg font-medium ${isActive('/reservations')}`}
            onClick={closeMenu}
          >
            Reservations
          </Link>
          <Link
            to="/contact"
            className={`text-lg font-medium ${isActive('/contact')}`}
            onClick={closeMenu}
          >
            Contact
          </Link>

          <div className="border-t pt-6">
            {user ? (
              <>
                {isAdmin && (
                  <Link to="/admin" onClick={closeMenu}>
                    <Button variant="outline" fullWidth className="mb-3">
                      Admin Panel
                    </Button>
                  </Link>
                )}
                <Link to="/profile" onClick={closeMenu}>
                  <Button variant="ghost" fullWidth className="mb-3">
                    Profile
                  </Button>
                </Link>
                <Link to="/notifications" onClick={closeMenu}>
                  <Button variant="ghost" fullWidth className="mb-3">
                    Notifications {unreadCount > 0 && `(${unreadCount})`}
                  </Button>
                </Link>
                <Button variant="outline" fullWidth onClick={handleLogout}>
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Link to="/login" onClick={closeMenu}>
                  <Button variant="outline" fullWidth className="mb-3">
                    Login
                  </Button>
                </Link>
                <Link to="/register" onClick={closeMenu}>
                  <Button variant="primary" fullWidth>
                    Register
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;