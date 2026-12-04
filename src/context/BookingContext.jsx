import { createContext, useContext, useState } from "react";
import {
  STORAGE_KEYS,
  generateBookingId,
  readStorage,
  writeStorage,
} from "../utils/storage";

const BookingContext = createContext(null);

export function BookingProvider({ children }) {
  const [bookings, setBookings] = useState(() =>
    readStorage(STORAGE_KEYS.BOOKINGS, [])
  );

  const createBooking = (bookingInput) => {
    let bookingId = generateBookingId();
    while (bookings.some((b) => b.bookingId === bookingId)) {
      bookingId = generateBookingId();
    }

    const newBooking = {
      ...bookingInput,
      bookingId,
      status: "Confirmed",
      createdAt: new Date().toISOString(),
    };

    const updated = [newBooking, ...bookings];
    setBookings(updated);
    writeStorage(STORAGE_KEYS.BOOKINGS, updated);
    return newBooking;
  };

  const cancelBooking = (bookingId) => {
    const updated = bookings.map((b) =>
      b.bookingId === bookingId
        ? { ...b, status: "Cancelled", cancelledAt: new Date().toISOString() }
        : b
    );
    setBookings(updated);
    writeStorage(STORAGE_KEYS.BOOKINGS, updated);
  };

  const getUserBookings = (userEmail) => {
    if (!userEmail) return [];
    const normalized = userEmail.trim().toLowerCase();
    return bookings.filter(
      (b) => (b.userEmail || b.email || "").trim().toLowerCase() === normalized
    );
  };

  const getBookingById = (bookingId) =>
    bookings.find((b) => b.bookingId === bookingId) || null;

  return (
    <BookingContext.Provider
      value={{
        bookings,
        createBooking,
        cancelBooking,
        getUserBookings,
        getBookingById,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
}

export function useBookings() {
  const ctx = useContext(BookingContext);
  if (!ctx) {
    throw new Error("useBookings must be used inside a BookingProvider");
  }
  return ctx;
}
