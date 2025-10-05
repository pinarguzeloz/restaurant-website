import React, { useState } from 'react';
import { CreditCard, MapPin, Phone, Clock } from 'lucide-react';
import Input from '../ui/Input';
import Button from '../ui/Button';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { createOrder } from '../../data/ordersData';
import { useNotifications } from '../../context/NotificationContext';

interface CheckoutFormProps {
  onSuccess: (orderId: string) => void;
}

const CheckoutForm: React.FC<CheckoutFormProps> = ({ onSuccess }) => {
  const { user } = useAuth();
  const { cartItems, getCartTotal, clearCart } = useCart();
  const { addNotification } = useNotifications();
  
  const [address, setAddress] = useState(user?.address || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'credit_card'>('credit_card');
  const [deliveryTime, setDeliveryTime] = useState('asap');
  const [specialInstructions, setSpecialInstructions] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const [cardNumber, setCardNumber] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [cvv, setCvv] = useState('');
  const [cardName, setCardName] = useState('');
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!user) {
      console.error('User not authenticated');
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      // In a real app, we would process payment here
      
      // Create order
      const newOrder = createOrder({
        userId: user.id,
        items: cartItems,
        status: 'pending',
        totalAmount: getCartTotal(),
        deliveryAddress: address,
        paymentMethod,
        specialInstructions
      });
      
      // Add notification
      addNotification({
        userId: user.id,
        message: `Your order #${newOrder.id} has been received and is being processed`,
        read: false,
        type: 'order',
        relatedId: newOrder.id
      });
      
      // Clear cart
      clearCart();
      
      // Notify parent component
      onSuccess(newOrder.id);
    } catch (error) {
      console.error('Error processing order:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Delivery Information */}
      <div className="bg-white p-6 rounded-lg shadow-sm">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Delivery Information</h3>
        
        <Input
          label="Delivery Address"
          type="text"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder="Enter your full address"
          required
          leftIcon={<MapPin size={18} />}
        />
        
        <Input
          label="Phone Number"
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="Enter your phone number"
          required
          leftIcon={<Phone size={18} />}
        />
        
        <div className="mb-4">
          <label className="block mb-2 text-sm font-medium text-gray-700">
            Delivery Time
          </label>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                deliveryTime === 'asap'
                  ? 'bg-amber-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
              onClick={() => setDeliveryTime('asap')}
            >
              As Soon As Possible
            </button>
            <button
              type="button"
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                deliveryTime === 'scheduled'
                  ? 'bg-amber-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
              onClick={() => setDeliveryTime('scheduled')}
            >
              Schedule for Later
            </button>
          </div>
        </div>
        
        {deliveryTime === 'scheduled' && (
          <div className="mb-4">
            <Input
              label="Delivery Time"
              type="datetime-local"
              required
              leftIcon={<Clock size={18} />}
            />
          </div>
        )}
        
        <div className="mb-4">
          <label className="block mb-2 text-sm font-medium text-gray-700">
            Special Instructions (Optional)
          </label>
          <textarea
            value={specialInstructions}
            onChange={(e) => setSpecialInstructions(e.target.value)}
            placeholder="Any special delivery instructions?"
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500"
            rows={3}
          />
        </div>
      </div>
      
      {/* Payment Method */}
      <div className="bg-white p-6 rounded-lg shadow-sm">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Payment Method</h3>
        
        <div className="space-y-3">
          <div className="flex items-center">
            <input
              id="credit-card"
              name="payment-method"
              type="radio"
              checked={paymentMethod === 'credit_card'}
              onChange={() => setPaymentMethod('credit_card')}
              className="h-4 w-4 text-amber-600 focus:ring-amber-500 border-gray-300"
            />
            <label htmlFor="credit-card" className="ml-3 block text-sm font-medium text-gray-700 flex items-center">
              <CreditCard size={18} className="mr-2" />
              Credit / Debit Card
            </label>
          </div>
          
          <div className="flex items-center">
            <input
              id="cash"
              name="payment-method"
              type="radio"
              checked={paymentMethod === 'cash'}
              onChange={() => setPaymentMethod('cash')}
              className="h-4 w-4 text-amber-600 focus:ring-amber-500 border-gray-300"
            />
            <label htmlFor="cash" className="ml-3 block text-sm font-medium text-gray-700">
              Cash on Delivery
            </label>
          </div>
        </div>
        
        {paymentMethod === 'credit_card' && (
          <div className="mt-4 space-y-4">
            <Input
              label="Card Number"
              type="text"
              value={cardNumber}
              onChange={(e) => setCardNumber(e.target.value)}
              placeholder="1234 5678 9012 3456"
              required
            />
            
            <div className="grid grid-cols-2 gap-4">
              <Input
                label="Expiry Date"
                type="text"
                value={expiryDate}
                onChange={(e) => setExpiryDate(e.target.value)}
                placeholder="MM/YY"
                required
              />
              
              <Input
                label="CVV"
                type="text"
                value={cvv}
                onChange={(e) => setCvv(e.target.value)}
                placeholder="123"
                required
              />
            </div>
            
            <Input
              label="Name on Card"
              type="text"
              value={cardName}
              onChange={(e) => setCardName(e.target.value)}
              placeholder="John Doe"
              required
            />
          </div>
        )}
      </div>
      
      {/* Submit Button */}
      <Button
        type="submit"
        variant="primary"
        fullWidth
        size="lg"
        disabled={isSubmitting}
      >
        {isSubmitting ? 'Processing...' : 'Place Order'}
      </Button>
    </form>
  );
};

export default CheckoutForm;