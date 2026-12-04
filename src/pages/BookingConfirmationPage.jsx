import { Link, useParams } from "react-router-dom";
import {
  Calendar,
  CheckCircle2,
  MapPin,
  Printer,
  Ticket,
  Users,
} from "lucide-react";
import { useBookings } from "../context/BookingContext";
import { formatINR } from "../utils/storage";

export default function BookingConfirmationPage() {
  const { bookingId } = useParams();
  const { getBookingById } = useBookings();
  const booking = getBookingById(bookingId);

  if (!booking) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-navy-900">Booking Not Found</h1>
        <p className="mt-2 text-slate-600">
          We couldn&apos;t find a booking matching reference{" "}
          <span className="font-mono font-semibold">{bookingId}</span>.
        </p>
        <Link
          to="/my-bookings"
          className="mt-6 inline-flex items-center justify-center rounded-xl bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white"
        >
          Go to My Bookings
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg">
        {/* Top Banner */}
        <div className="bg-navy-900 px-6 py-8 text-center text-white sm:px-8">
          <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
            <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
          </div>
          <h1 className="mt-4 text-2xl font-extrabold sm:text-3xl">
            Booking Confirmed!
          </h1>
          <p className="mt-2 text-sm text-slate-200">
            Thank you, {booking.fullName}. Your TravelEase holiday reservation is confirmed.
          </p>

          <div className="mt-5 inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-2 text-sm font-bold tracking-wide text-sky-200">
            <Ticket className="h-4 w-4 text-orange-400" aria-hidden="true" />
            <span>Booking ID: {booking.bookingId}</span>
          </div>
        </div>

        {/* Summary Details */}
        <div className="p-6 sm:p-8">
          <div className="grid grid-cols-1 gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:grid-cols-2">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Destination & Package
              </p>
              <p className="mt-1 flex items-center gap-1.5 text-base font-bold text-navy-900">
                <MapPin className="h-4 w-4 text-sky-600" aria-hidden="true" />
                {booking.destination}
              </p>
              <p className="text-sm text-slate-700">{booking.packageName}</p>
              <p className="text-xs text-slate-500">{booking.duration}</p>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Journey Schedule
              </p>
              <p className="mt-1 flex items-center gap-1.5 text-base font-bold text-navy-900">
                <Calendar className="h-4 w-4 text-sky-600" aria-hidden="true" />
                {booking.travelDate}
              </p>
              <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-700">
                <Users className="h-4 w-4 text-slate-500" aria-hidden="true" />
                {booking.totalTravellers} Travellers ({booking.adults} Adults
                {booking.children > 0 ? `, ${booking.children} Children` : ""})
              </p>
            </div>
          </div>

          <h2 className="mt-6 text-base font-bold text-navy-900">
            Traveller Details
          </h2>
          <dl className="mt-3 grid grid-cols-1 gap-3 border-y border-slate-100 py-4 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-slate-500">Primary Traveller</dt>
              <dd className="font-semibold text-navy-900">{booking.fullName}</dd>
            </div>
            <div>
              <dt className="text-slate-500">Gender</dt>
              <dd className="font-semibold text-navy-900">{booking.gender}</dd>
            </div>
            <div>
              <dt className="text-slate-500">Email Address</dt>
              <dd className="font-semibold text-navy-900">{booking.email}</dd>
            </div>
            <div>
              <dt className="text-slate-500">Mobile Number</dt>
              <dd className="font-semibold text-navy-900">{booking.mobile}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-slate-500">Address</dt>
              <dd className="font-semibold text-navy-900">{booking.address}</dd>
            </div>
            {booking.specialRequests && (
              <div className="sm:col-span-2">
                <dt className="text-slate-500">Special Requests</dt>
                <dd className="font-medium text-slate-700">
                  {booking.specialRequests}
                </dd>
              </div>
            )}
          </dl>

          {/* Total Cost */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-orange-50 px-5 py-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-orange-700">
                Total Package Amount
              </p>
              <p className="text-xs text-slate-600">
                {formatINR(booking.pricePerPerson)} × {booking.totalTravellers}{" "}
                {booking.totalTravellers === 1 ? "traveller" : "travellers"}
              </p>
            </div>
            <p className="text-3xl font-extrabold text-navy-900">
              {formatINR(booking.totalPrice)}
            </p>
          </div>

          <p className="mt-4 text-center text-xs text-slate-500">
            Demonstration Project Notice: This confirmation is generated for educational demonstration without real payment processing.
          </p>

          <div className="no-print mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/my-bookings"
              className="inline-flex items-center justify-center rounded-xl bg-navy-900 px-5 py-3 text-sm font-bold text-white transition hover:bg-navy-800"
            >
              View My Bookings
            </Link>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-navy-900 transition hover:bg-slate-50"
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
              Print Confirmation
            </button>
            <Link
              to="/packages"
              className="inline-flex items-center justify-center rounded-xl border border-orange-200 bg-orange-50 px-5 py-3 text-sm font-semibold text-orange-700 transition hover:bg-orange-100"
            >
              Explore More Packages
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
