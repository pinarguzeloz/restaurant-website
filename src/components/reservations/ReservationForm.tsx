import React, { useState } from 'react';
import { User, Mail, Phone, CalendarDays, Clock, Users } from 'lucide-react';
import Input from '../ui/Input';
import Button from '../ui/Button';
import { useAuth } from '../../context/AuthContext';
import { createReservation } from '../../data/reservationsData';
import { useNotifications } from '../../context/NotificationContext';

interface ReservationFormProps {
  onSuccess: (reservationId: string) => void;
}

const ReservationForm: React.FC<ReservationFormProps> = ({ onSuccess }) => {
  const { user } = useAuth();
  const { addNotification } = useNotifications();
  
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const formattedTomorrow = tomorrow.toISOString().split('T')[0];
  
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [date, setDate] = useState(formattedTomorrow);
  const [time, setTime] = useState('19:00');
  const [partySize, setPartySize] = useState(2);
  const [specialRequests, setSpecialRequests] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Available time slots
  const timeSlots = [
    '11:00', '11:30', '12:00', '12:30', '13:00', '13:30', 
    '14:00', '18:00', '18:30', '19:00', '19:30', '20:00', 
    '20:30', '21:00', '21:30'
  ];
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    setIsSubmitting(true);
    
    try {
      // Create reservation
      const reservation = createReservation({
        userId: user?.id || 'guest',
        name,
        email,
        phone,
        date: new Date(date),
        time,
        partySize,
        status: 'pending',
        specialRequests
      });
      
      // Add notification
      if (user) {
        addNotification({
          userId: user.id,
          message: `Your reservation for ${new Date(date).toLocaleDateString()} at ${time} has been received`,
          read: false,
          type: 'reservation',
          relatedId: reservation.id
        });
      }
      
      // Notify parent component
      onSuccess(reservation.id);
    } catch (error) {
      console.error('Error creating reservation:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="bg-white p-6 rounded-lg shadow-sm">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Reservation Details</h3>
        
        <Input
          label="Full Name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your full name"
          required
          leftIcon={<User size={18} />}
        />
        
        <Input
          label="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          required
          leftIcon={<Mail size={18} />}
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
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            min={formattedTomorrow}
            required
            leftIcon={<CalendarDays size={18} />}
          />
          
          <div className="mb-4">
            <label className="block mb-2 text-sm font-medium text-gray-700">
              Time
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-gray-500">
                <Clock size={18} />
              </div>
              <select
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full pl-10 px-4 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                required
              >
                {timeSlots.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
        
        <div className="mb-4">
          <label className="block mb-2 text-sm font-medium text-gray-700">
            Party Size
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-gray-500">
              <Users size={18} />
            </div>
            <select
              value={partySize}
              onChange={(e) => setPartySize(Number(e.target.value))}
              className="w-full pl-10 px-4 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
              required
            >
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((size) => (
                <option key={size} value={size}>
                  {size} {size === 1 ? 'person' : 'people'}
                </option>
              ))}
              <option value={11}>More than 10 (Please specify in special requests)</option>
            </select>
          </div>
        </div>
        
        <div className="mb-4">
          <label className="block mb-2 text-sm font-medium text-gray-700">
            Special Requests (Optional)
          </label>
          <textarea
            value={specialRequests}
            onChange={(e) => setSpecialRequests(e.target.value)}
            placeholder="Any special requests or dietary requirements?"
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500"
            rows={3}
          />
        </div>
      </div>
      
      <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
        <h4 className="font-medium text-gray-800 mb-2">Reservation Policy</h4>
        <ul className="text-sm text-gray-600 space-y-2 list-disc list-inside">
          <li>Reservations are held for 15 minutes past the scheduled time.</li>
          <li>For parties larger than 10, please contact us directly.</li>
          <li>Cancellations should be made at least 24 hours in advance.</li>
          <li>For special events or private dining, additional terms may apply.</li>
        </ul>
      </div>
      
      <Button
        type="submit"
        variant="primary"
        fullWidth
        size="lg"
        disabled={isSubmitting}
      >
        {isSubmitting ? 'Submitting...' : 'Request Reservation'}
      </Button>
      
      <p className="text-sm text-gray-500 text-center">
        You will receive a confirmation email once your reservation is approved.
      </p>
    </form>
  );
};

export default ReservationForm;