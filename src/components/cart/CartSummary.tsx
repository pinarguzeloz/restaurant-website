import React from 'react';
import { ShoppingBag } from 'lucide-react';
import Button from '../ui/Button';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';

interface CartSummaryProps {
  onCheckout: () => void;
}

const CartSummary: React.FC<CartSummaryProps> = ({ onCheckout }) => {
  const { cartItems, getCartTotal } = useCart();
  const { user } = useAuth();
  
  const subtotal = getCartTotal();
  const tax = subtotal * 0.08; // Assuming 8% tax
  const deliveryFee = subtotal > 50 ? 0 : 5.99; // Free delivery over $50
  const total = subtotal + tax + deliveryFee;
  
  const handleCheckout = () => {
    onCheckout();
  };

  return (
    <div className="bg-gray-50 p-6 rounded-lg shadow-sm">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">Order Summary</h2>
      
      <div className="space-y-3">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Subtotal ({cartItems.length} items)</span>
          <span className="text-gray-900 font-medium">${subtotal.toFixed(2)}</span>
        </div>
        
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Tax (8%)</span>
          <span className="text-gray-900 font-medium">${tax.toFixed(2)}</span>
        </div>
        
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Delivery Fee</span>
          <span className="text-gray-900 font-medium">
            {deliveryFee === 0 ? 'Free' : `$${deliveryFee.toFixed(2)}`}
          </span>
        </div>
        
        {deliveryFee > 0 && (
          <div className="text-xs text-amber-600 mt-1">
            Add ${(50 - subtotal).toFixed(2)} more for free delivery
          </div>
        )}
        
        <div className="border-t border-gray-200 pt-3 mt-3">
          <div className="flex justify-between">
            <span className="text-base font-semibold text-gray-900">Total</span>
            <span className="text-base font-semibold text-gray-900">${total.toFixed(2)}</span>
          </div>
        </div>
      </div>
      
      <Button
        variant="primary"
        fullWidth
        className="mt-6"
        onClick={handleCheckout}
        disabled={cartItems.length === 0}
        icon={<ShoppingBag size={18} />}
      >
        {user ? 'Proceed to Checkout' : 'Login to Checkout'}
      </Button>
      
      <div className="mt-4 text-center text-xs text-gray-500">
        <p>Estimated delivery time: 30-45 minutes</p>
        <p className="mt-1">Secure payments powered by Stripe</p>
      </div>
    </div>
  );
};

export default CartSummary;