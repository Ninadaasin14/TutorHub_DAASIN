import { create } from 'zustand';
import type { Booking } from '../types/tutoring';

type NewBooking = Pick<Booking, 'session_id' | 'student_id' | 'topic'>;

type BookingState = {
  bookings: Booking[];
  addBooking: (data: NewBooking) => void;
};

export const useBookingStore = create<BookingState>((set) => ({
  bookings: [],
  addBooking: (data) =>
    set((state) => ({
      bookings: [
        ...state.bookings,
        {
          ...data,
          id: Date.now(),
          user_id: 'local', // ilisan inig naa nay login
          checked_in: false,
          created_at: new Date().toISOString(),
        },
      ],
    })),
}));