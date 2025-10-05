import React, { useState } from 'react';
import { Search, Check, X, Calendar } from 'lucide-react';
import Button from '../ui/Button';
import Modal from '../ui/Modal';
import { Card, CardHeader, CardBody } from '../ui/Card';
import { Reservation } from '../../types';
import { reservations, updateReservationStatus, cancelReservation } from '../../data/reservationsData';

const ReservationManagement: React.FC = () => {
  const [reservationList, setReservationList] = useState<Reservation[]>(reservations);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<Reservation['status'] | 'all'>('all');
  const [dateFilter, setDateFilter] = useState('');
  const [selectedReservation, setSelectedReservation] = useState<Reservation | null>(null);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  
  // Filter reservations
  const filteredReservations = reservationList.filter(reservation => {
    const matchesSearch = 
      reservation.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      reservation.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      reservation.phone.includes(searchQuery);
    
    const matchesStatus = statusFilter === 'all' || reservation.status === statusFilter;
    
    let matchesDate = true;
    if (dateFilter) {
      const filterDate = new Date(dateFilter).toDateString();
      matchesDate = reservation.date.toDateString() === filterDate;
    }
    
    return matchesSearch && matchesStatus && matchesDate;
  });
  
  // Format date
  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString();
  };
  
  // Handle reservation status update
  const handleUpdateStatus = (reservationId: string, newStatus: Reservation['status']) => {
    const updatedReservation = updateReservationStatus(reservationId, newStatus);
    if (updatedReservation) {
      setReservationList(prev => 
        prev.map(reservation => 
          reservation.id === reservationId ? updatedReservation : reservation
        )
      );
      
      // Update selected reservation if it's currently being viewed
      if (selectedReservation && selectedReservation.id === reservationId) {
        setSelectedReservation(updatedReservation);
      }
    }
  };
  
  // Handle reservation cancellation
  const handleCancelReservation = (reservationId: string) => {
    const success = cancelReservation(reservationId);
    if (success) {
      setReservationList(prev => 
        prev.map(reservation => 
          reservation.id === reservationId 
            ? { ...reservation, status: 'cancelled' } 
            : reservation
        )
      );
      
      // Update selected reservation if it's currently being viewed
      if (selectedReservation && selectedReservation.id === reservationId) {
        setSelectedReservation({
          ...selectedReservation,
          status: 'cancelled'
        });
      }
    }
  };
  
  // View reservation details
  const handleViewReservation = (reservation: Reservation) => {
    setSelectedReservation(reservation);
    setIsViewModalOpen(true);
  };
  
  // Get status badge color
  const getStatusBadgeColor = (status: Reservation['status']) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'confirmed':
        return 'bg-green-100 text-green-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <Card className="mb-8">
      <CardHeader>
        <h2 className="text-xl font-bold">Reservation Management</h2>
      </CardHeader>
      <CardBody>
        {/* Filters */}
        <div className="flex flex-col md:flex-row justify-between mb-6 gap-4">
          <div className="relative md:w-1/3">
            <input
              type="text"
              placeholder="Search by name, email, or phone..."
              className="w-full px-4 py-2 pl-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
          </div>
          
          <div className="flex space-x-3">
            <input
              type="date"
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
            
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as Reservation['status'] | 'all')}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
            >
              <option value="all">All Statuses</option>
              <option value="pending">Pending</option>
              <option value="confirmed">Confirmed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
        </div>
        
        {/* Reservations Table */}
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Guest
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date & Time
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Party Size
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredReservations.map((reservation) => (
                <tr key={reservation.id}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{reservation.name}</div>
                    <div className="text-sm text-gray-500">{reservation.email}</div>
                    <div className="text-sm text-gray-500">{reservation.phone}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{formatDate(reservation.date)}</div>
                    <div className="text-sm text-gray-500">{reservation.time}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {reservation.partySize} {reservation.partySize === 1 ? 'person' : 'people'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusBadgeColor(reservation.status)}`}>
                      {reservation.status.charAt(0).toUpperCase() + reservation.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <Button
                      variant="ghost"
                      size="sm"
                      icon={<Calendar size={16} />}
                      className="mr-2"
                      onClick={() => handleViewReservation(reservation)}
                    >
                      View
                    </Button>
                    {reservation.status === 'pending' && (
                      <>
                        <Button
                          variant="ghost"
                          size="sm"
                          icon={<Check size={16} />}
                          className="text-green-600 mr-2"
                          onClick={() => handleUpdateStatus(reservation.id, 'confirmed')}
                        >
                          Confirm
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          icon={<X size={16} />}
                          className="text-red-600"
                          onClick={() => handleCancelReservation(reservation.id)}
                        >
                          Cancel
                        </Button>
                      </>
                    )}
                    {reservation.status === 'confirmed' && (
                      <Button
                        variant="ghost"
                        size="sm"
                        icon={<X size={16} />}
                        className="text-red-600"
                        onClick={() => handleCancelReservation(reservation.id)}
                      >
                        Cancel
                      </Button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          
          {filteredReservations.length === 0 && (
            <div className="text-center py-6">
              <p className="text-gray-500">No reservations found</p>
            </div>
          )}
        </div>
      </CardBody>
      
      {/* View Reservation Modal */}
      <Modal
        isOpen={isViewModalOpen}
        onClose={() => setIsViewModalOpen(false)}
        title="Reservation Details"
        size="md"
      >
        {selectedReservation && (
          <div className="p-4">
            <div className="flex justify-between mb-4">
              <div>
                <h3 className="text-lg font-medium">Reservation #{selectedReservation.id}</h3>
              </div>
              <span className={`px-3 py-1 inline-flex text-sm leading-5 font-semibold rounded-full ${getStatusBadgeColor(selectedReservation.status)}`}>
                {selectedReservation.status.charAt(0).toUpperCase() + selectedReservation.status.slice(1)}
              </span>
            </div>
            
            <div className="border-t border-b py-4 mb-4">
              <h4 className="font-medium mb-3">Guest Information</h4>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <p className="text-sm text-gray-600">Name</p>
                  <p className="font-medium">{selectedReservation.name}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Phone</p>
                  <p className="font-medium">{selectedReservation.phone}</p>
                </div>
                <div className="col-span-2">
                  <p className="text-sm text-gray-600">Email</p>
                  <p className="font-medium">{selectedReservation.email}</p>
                </div>
              </div>
            </div>
            
            <div className="border-b py-4 mb-4">
              <h4 className="font-medium mb-3">Reservation Details</h4>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <p className="text-sm text-gray-600">Date</p>
                  <p className="font-medium">{formatDate(selectedReservation.date)}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Time</p>
                  <p className="font-medium">{selectedReservation.time}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Party Size</p>
                  <p className="font-medium">{selectedReservation.partySize} {selectedReservation.partySize === 1 ? 'person' : 'people'}</p>
                </div>
              </div>
            </div>
            
            {selectedReservation.specialRequests && (
              <div className="border-b py-4 mb-4">
                <h4 className="font-medium mb-2">Special Requests</h4>
                <p className="text-gray-700">{selectedReservation.specialRequests}</p>
              </div>
            )}
            
            <div className="mt-8 flex justify-between">
              <Button
                variant="outline"
                onClick={() => setIsViewModalOpen(false)}
              >
                Close
              </Button>
              
              {selectedReservation.status === 'pending' && (
                <div className="flex space-x-2">
                  <Button
                    variant="success"
                    onClick={() => {
                      handleUpdateStatus(selectedReservation.id, 'confirmed');
                    }}
                  >
                    Confirm Reservation
                  </Button>
                  <Button
                    variant="danger"
                    onClick={() => {
                      handleCancelReservation(selectedReservation.id);
                    }}
                  >
                    Cancel Reservation
                  </Button>
                </div>
              )}
              
              {selectedReservation.status === 'confirmed' && (
                <Button
                  variant="danger"
                  onClick={() => {
                    handleCancelReservation(selectedReservation.id);
                  }}
                >
                  Cancel Reservation
                </Button>
              )}
            </div>
          </div>
        )}
      </Modal>
    </Card>
  );
};

export default ReservationManagement;