import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Calendar,
  CheckCircle2,
  MapPin,
  Ticket,
  Users,
  XCircle,
} from "lucide-react";
import ConfirmDialog from "../components/ConfirmDialog";
import TravelImage from "../components/TravelImage";
import { useAuth } from "../context/AuthContext";
import { useBookings } from "../context/BookingContext";
import { formatINR } from "../utils/storage";

export default function MyBookingsPage() {
  const { currentUser } = useAuth();
  const { getUserBookings, cancelBooking } = useBookings();

  const userBookings = getUserBookings(currentUser?.email);
  const [targetBookingId, setTargetBookingId] = useState(null);
  const [statusNotice, setStatusNotice] = useState("");

  const handleConfirmCancel = () => {
    if (!targetBookingId) return;
    cancelBooking(targetBookingId);
    setStatusNotice(`Booking ${targetBookingId} has been cancelled.`);
    setTargetBookingId(null);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-sky-600">
            Traveller Dashboard
          </p>
          <h1 className="mt-1.5 text-3xl font-extrabold text-navy-900">
            My Bookings
          </h1>
          <p className="mt-1.5 text-sm text-slate-600 sm:text-base">
            View your reserved journeys, inspect confirmation slips, or cancel an upcoming trip.
          </p>
        </div>
        <Link
          to="/packages"
          className="inline-flex shrink-0 items-center justify-center rounded-xl bg-orange-500 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-orange-600"
        >
          Book Another Trip
        </Link>
      </div>

      {statusNotice && (
        <div
          role="status"
          className="mt-6 flex items-center justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-medium text-amber-900"
        >
          <span>{statusNotice}</span>
          <button
            type="button"
            onClick={() => setStatusNotice("")}
            className="text-xs font-bold underline"
          >
            Dismiss
          </button>
        </div>
      )}

      {userBookings.length === 0 ? (
        <div className="mt-10 rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center shadow-sm">
          <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-50 text-sky-600">
            <Ticket className="h-7 w-7" aria-hidden="true" />
          </div>
          <h2 className="mt-4 text-xl font-bold text-navy-900">
            No bookings yet
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
            You haven&apos;t booked any travel packages under{" "}
            <span className="font-semibold text-navy-900">{currentUser?.email}</span>.
            Explore our packages to plan your next trip!
          </p>
          <Link
            to="/packages"
            className="mt-6 inline-flex items-center justify-center rounded-xl bg-navy-900 px-6 py-3 text-sm font-bold text-white transition hover:bg-navy-800"
          >
            Explore Tour Packages
          </Link>
        </div>
      ) : (
        <div className="mt-8 space-y-5">
          {userBookings.map((booking) => {
            const isCancelled = booking.status === "Cancelled";
            return (
              <article
                key={booking.bookingId}
                className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm md:flex-row"
              >
                <div className="relative h-48 w-full shrink-0 bg-slate-100 md:h-auto md:w-56">
                  <TravelImage
                    src={booking.packageImage}
                    fallbackSrc={booking.packageFallbackImage}
                    alt={`${booking.destination} trip`}
                    lazy
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-2.5 py-1 font-mono text-xs font-bold text-navy-900">
                        <Ticket className="h-3.5 w-3.5 text-sky-600" aria-hidden="true" />
                        {booking.bookingId}
                      </span>

                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold ${
                          isCancelled
                            ? "bg-red-50 text-red-700"
                            : "bg-emerald-50 text-emerald-700"
                        }`}
                      >
                        {isCancelled ? (
                          <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                        {booking.status}
                      </span>
                    </div>

                    <h2 className="mt-3 text-xl font-bold text-navy-900">
                      {booking.packageName}
                    </h2>

                    <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-600">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-4 w-4 text-sky-600" aria-hidden="true" />
                        {booking.destination}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-4 w-4 text-sky-600" aria-hidden="true" />
                        Travel Date: <strong className="text-navy-900">{booking.travelDate}</strong>
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Users className="h-4 w-4 text-sky-600" aria-hidden="true" />
                        {booking.totalTravellers} Travellers ({booking.adults} Adults
                        {booking.children > 0 ? `, ${booking.children} Children` : ""})
                      </span>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-4">
                    <div>
                      <p className="text-xs font-medium text-slate-500">Total Price</p>
                      <p className="text-2xl font-extrabold text-navy-900">
                        {formatINR(booking.totalPrice)}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                      <Link
                        to={`/booking-confirmation/${booking.bookingId}`}
                        className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-navy-900 transition hover:bg-slate-50"
                      >
                        View Summary
                      </Link>
                      {!isCancelled && (
                        <button
                          type="button"
                          onClick={() => setTargetBookingId(booking.bookingId)}
                          className="rounded-xl border border-red-200 bg-red-50 px-4 py-2 text-sm font-semibold text-red-700 transition hover:bg-red-100"
                        >
                          Cancel Booking
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      <ConfirmDialog
        open={Boolean(targetBookingId)}
        title="Cancel this booking?"
        message={`Are you sure you want to cancel booking ${targetBookingId}? Its status will be updated to Cancelled in your booking history.`}
        confirmLabel="Yes, Cancel Booking"
        cancelLabel="Keep Booking"
        onConfirm={handleConfirmCancel}
        onClose={() => setTargetBookingId(null)}
      />
    </div>
  );
}
