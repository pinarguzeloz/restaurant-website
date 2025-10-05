import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import ReservationForm from '../components/reservations/ReservationForm';
import Button from '../components/ui/Button';

const ReservationsPage: React.FC = () => {
  const [reservationComplete, setReservationComplete] = useState(false);
  const [reservationId, setReservationId] = useState<string | null>(null);
  
  const handleReservationSuccess = (id: string) => {
    setReservationId(id);
    setReservationComplete(true);
  };
  
  if (reservationComplete && reservationId) {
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
          <h1 className="text-3xl font-bold text-gray-900 mb-3">Reservation Requested!</h1>
          <p className="text-lg text-gray-600 mb-6">
            Your reservation request has been submitted.
          </p>
          <p className="text-gray-600 mb-8">
            You will receive a confirmation email once your reservation is confirmed. You can also check the status in your account.
          </p>
          <div className="flex flex-col space-y-3">
            <Link to="/">
              <Button variant="primary" fullWidth>
                Return to Home
              </Button>
            </Link>
            <Link to="/menu">
              <Button variant="outline" fullWidth>
                View Menu
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }
  
  return (
    <div>
      <div className="bg-amber-600 py-16 px-4">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Make a Reservation</h1>
          <p className="text-white/90 max-w-2xl mx-auto">
            Reserve your table for a delightful dining experience at Restoran. 
            We look forward to serving you.
          </p>
        </div>
      </div>
      
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="md:flex">
              {/* Form Section */}
              <div className="md:w-1/2 p-6">
                <ReservationForm onSuccess={handleReservationSuccess} />
              </div>
              
              {/* Info Section */}
              <div className="md:w-1/2 bg-gray-50 p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Reservation Information</h3>
                
                <div className="space-y-6">
                  <div>
                    <h4 className="font-medium text-gray-800 mb-2">Hours of Operation</h4>
                    <ul className="space-y-1 text-gray-600">
                      <li>Monday - Friday: 11:00 AM - 10:00 PM</li>
                      <li>Saturday & Sunday: 10:00 AM - 11:00 PM</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="font-medium text-gray-800 mb-2">Special Occasions</h4>
                    <p className="text-gray-600">
                      Planning a special event or celebration? Let us know in the special requests section and our staff will help make your occasion memorable.
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="font-medium text-gray-800 mb-2">Large Parties</h4>
                    <p className="text-gray-600">
                      For parties larger than 10 people, please contact us directly at (555) 123-4567 to make arrangements.
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="font-medium text-gray-800 mb-2">Cancellation Policy</h4>
                    <p className="text-gray-600">
                      Reservations can be cancelled up to 24 hours in advance without a fee. Please call or email us if you need to cancel.
                    </p>
                  </div>
                </div>
                
                <div className="mt-8">
                  <img 
                    src="https://images.pexels.com/photos/67468/pexels-photo-67468.jpeg" 
                    alt="Restaurant interior" 
                    className="w-full h-48 object-cover rounded-md"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Why Reserve with Us?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our reservation system ensures you get the best dining experience without the wait.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="text-amber-600 text-4xl mb-4">1</div>
              <h3 className="text-xl font-semibold mb-2">Guaranteed Seating</h3>
              <p className="text-gray-600">
                Skip the wait and have your table ready when you arrive.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="text-amber-600 text-4xl mb-4">2</div>
              <h3 className="text-xl font-semibold mb-2">Special Accommodations</h3>
              <p className="text-gray-600">
                Let us know of any special requests or dietary needs in advance.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="text-amber-600 text-4xl mb-4">3</div>
              <h3 className="text-xl font-semibold mb-2">Priority Service</h3>
              <p className="text-gray-600">
                Reserved tables receive our undivided attention for an exceptional experience.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ReservationsPage;