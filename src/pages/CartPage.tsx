import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, ArrowLeft } from 'lucide-react';
import CartItem from '../components/cart/CartItem';
import CartSummary from '../components/cart/CartSummary';
import CheckoutForm from '../components/cart/CheckoutForm';
import Button from '../components/ui/Button';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const CartPage: React.FC = () => {
  const { cartItems, clearCart } = useCart();
  const { user } = useAuth();
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);
  const [orderId, setOrderId] = useState<string | null>(null);
  
  const handleCheckout = () => {
    if (user) {
      setIsCheckingOut(true);
    } else {
      // Redirect to login if not logged in
      // We would typically use React Router navigation here
      window.location.href = '/login?redirect=cart';
    }
  };
  
  const handleOrderSuccess = (newOrderId: string) => {
    setOrderId(newOrderId);
    setOrderComplete(true);
  };
  
  if (orderComplete && orderId) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-md mx-auto text-center">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-green-100 rounded-full mb-6">
            <svg 
              className="w-12 h-12 text-green-600" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24" 
              xmlns="http://www.w3.org/2000/svg"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth="2" 
                d="M5 13l4 4L19 7"
              ></path>
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-3">Order Confirmed!</h1>
          <p className="text-lg text-gray-600 mb-6">
            Your order #{orderId} has been successfully placed.
          </p>
          <p className="text-gray-600 mb-8">
            You will receive an email confirmation shortly. You can also check your order status in your account.
          </p>
          <div className="flex flex-col space-y-3">
            <Link to={`/orders/${orderId}`}>
              <Button variant="primary" fullWidth>
                Track Your Order
              </Button>
            </Link>
            <Link to="/">
              <Button variant="outline" fullWidth>
                Return to Home
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }
  
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">
          {isCheckingOut ? 'Checkout' : 'Your Cart'}
        </h1>
        <div className="flex items-center mt-2">
          <Link to="/menu" className="text-amber-600 hover:text-amber-700 inline-flex items-center">
            <ArrowLeft size={16} className="mr-1" />
            <span>Continue Shopping</span>
          </Link>
        </div>
      </div>
      
      {cartItems.length === 0 ? (
        <div className="text-center py-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gray-100 rounded-full mb-6">
            <ShoppingCart size={32} className="text-gray-400" />
          </div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Your cart is empty</h2>
          <p className="text-gray-600 mb-6">Looks like you haven't added any items to your cart yet.</p>
          <Link to="/menu">
            <Button variant="primary">
              Browse Menu
            </Button>
          </Link>
        </div>
      ) : (
        <div className="md:flex md:space-x-8">
          {/* Cart Items or Checkout Form */}
          <div className="md:w-2/3">
            {isCheckingOut ? (
              <CheckoutForm onSuccess={handleOrderSuccess} />
            ) : (
              <div className="bg-white rounded-lg shadow-sm p-6 mb-6 md:mb-0">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-lg font-semibold text-gray-900">
                    Cart Items ({cartItems.length})
                  </h2>
                  <button
                    onClick={() => clearCart()}
                    className="text-sm text-red-600 hover:text-red-800"
                  >
                    Clear Cart
                  </button>
                </div>
                <div className="divide-y divide-gray-200">
                  {cartItems.map((item, index) => (
                    <CartItem key={`${item.menuItem.id}-${index}`} item={item} />
                  ))}
                </div>
              </div>
            )}
          </div>
          
          {/* Order Summary */}
          <div className="md:w-1/3 mt-8 md:mt-0">
            {!isCheckingOut && <CartSummary onCheckout={handleCheckout} />}
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;