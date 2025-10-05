import { Reservation } from '../types';

// Sample reservations data
export const reservations: Reservation[] = [
  {
    id: 'res1',
    userId: '2',
    name: 'John Customer',
    email: 'john@example.com',
    phone: '555-987-6543',
    date: new Date('2025-05-25'),
    time: '19:00',
    partySize: 4,
    status: 'confirmed',
    specialRequests: 'Window seat preferred'
  },
  {
    id: 'res2',
    userId: '2',
    name: 'John Customer',
    email: 'john@example.com',
    phone: '555-987-6543',
    date: new Date('2025-06-10'),
    time: '20:30',
    partySize: 2,
    status: 'pending'
  }
];

// Get all reservations for admin
export const getAllReservations = (): Reservation[] => {
  return [...reservations];
};

// Get user reservations
export const getUserReservations = (userId: string): Reservation[] => {
  return reservations.filter(res => res.userId === userId);
};

// Create new reservation (simulated)
export const createReservation = (newReservation: Omit<Reservation, 'id'>): Reservation => {
  const reservation: Reservation = {
    ...newReservation,
    id: `res${reservations.length + 1}`
  };
  reservations.push(reservation);
  return reservation;
};

// Update reservation status (simulated)
export const updateReservationStatus = (
  reservationId: string, 
  status: Reservation['status']
): Reservation | undefined => {
  const resIndex = reservations.findIndex(res => res.id === reservationId);
  if (resIndex !== -1) {
    reservations[resIndex] = { ...reservations[resIndex], status };
    return reservations[resIndex];
  }
  return undefined;
};

// Cancel reservation (simulated)
export const cancelReservation = (reservationId: string): boolean => {
  const resIndex = reservations.findIndex(res => res.id === reservationId);
  if (resIndex !== -1) {
    reservations[resIndex] = { ...reservations[resIndex], status: 'cancelled' };
    return true;
  }
  return false;
};