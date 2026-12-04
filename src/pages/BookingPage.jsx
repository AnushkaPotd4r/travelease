import { useMemo, useState } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import {
  AlertCircle,
  ArrowLeft,
  Calendar,
  Clock,
  MapPin,
  ShieldCheck,
  Users,
} from "lucide-react";
import TravelImage from "../components/TravelImage";
import { useAuth } from "../context/AuthContext";
import { useBookings } from "../context/BookingContext";
import { PACKAGES } from "../data/travelData";
import {
  formatINR,
  getTodayISO,
  isValidEmail,
  isValidMobile,
} from "../utils/storage";

export default function BookingPage() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const { createBooking } = useBookings();

  const pkg = PACKAGES.find((p) => p.id === id);
  const today = getTodayISO();
  const prefilledDate = searchParams.get("date") || "";
  const prefilledTravellers = Math.max(
    1,
    Number(searchParams.get("travellers")) || 2
  );

  const [form, setForm] = useState({
    fullName: currentUser?.fullName || "",
    email: currentUser?.email || "",
    mobile: currentUser?.mobile || "",
    travelDate: prefilledDate >= today ? prefilledDate : "",
    adults: prefilledTravellers,
    children: 0,
    gender: currentUser?.gender || "",
    address: "",
    specialRequests: "",
  });

  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");

  const totalTravellers = useMemo(() => {
    const a = Math.max(0, Number(form.adults) || 0);
    const c = Math.max(0, Number(form.children) || 0);
    return a + c;
  }, [form.adults, form.children]);

  const totalCost = useMemo(() => {
    if (!pkg) return 0;
    return pkg.price * totalTravellers;
  }, [pkg, totalTravellers]);

  if (!pkg) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-navy-900">Package Not Found</h1>
        <p className="mt-2 text-slate-600">
          Please choose a valid tour package before booking.
        </p>
        <Link
          to="/packages"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white"
        >
          Browse Tour Packages
        </Link>
      </div>
    );
  }

  const validateField = (name, value) => {
    switch (name) {
      case "fullName":
        if (!String(value).trim()) return "Full name is required.";
        return "";
      case "email":
        if (!String(value).trim()) return "Email address is required.";
        if (!isValidEmail(value)) return "Enter a valid email address.";
        return "";
      case "mobile":
        if (!String(value).trim()) return "Mobile number is required.";
        if (!isValidMobile(value)) return "Enter a valid 10-digit mobile number.";
        return "";
      case "travelDate":
        if (!value) return "Please select a travel date.";
        if (value < today) return "Travel date cannot be in the past.";
        return "";
      case "adults":
        if (Number(value) < 1) return "At least 1 adult traveller is required.";
        return "";
      case "children":
        if (Number(value) < 0) return "Children count cannot be negative.";
        return "";
      case "gender":
        if (!value) return "Please select your gender.";
        return "";
      case "address":
        if (!String(value).trim() || String(value).trim().length < 6)
          return "Please enter your complete residential address.";
        return "";
      default:
        return "";
    }
  };

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    const parsedValue = type === "number" ? (value === "" ? "" : Number(value)) : value;
    setForm((prev) => ({ ...prev, [name]: parsedValue }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleBlur = (name) => {
    const msg = validateField(name, form[name]);
    setErrors((prev) => ({ ...prev, [name]: msg }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormError("");

    const nextErrors = {
      fullName: validateField("fullName", form.fullName),
      email: validateField("email", form.email),
      mobile: validateField("mobile", form.mobile),
      travelDate: validateField("travelDate", form.travelDate),
      adults: validateField("adults", form.adults),
      children: validateField("children", form.children),
      gender: validateField("gender", form.gender),
      address: validateField("address", form.address),
    };

    if (Object.values(nextErrors).some(Boolean)) {
      setErrors(nextErrors);
      setFormError("Please fix the highlighted fields before submitting your booking.");
      return;
    }

    const adultsCount = Number(form.adults) || 1;
    const childrenCount = Number(form.children) || 0;
    const travellersCount = adultsCount + childrenCount;

    const created = createBooking({
      userId: currentUser.id,
      userEmail: currentUser.email,
      fullName: form.fullName.trim(),
      email: form.email.trim().toLowerCase(),
      mobile: form.mobile.replace(/\D/g, "").slice(-10),
      packageId: pkg.id,
      packageName: pkg.name,
      destination: pkg.destination,
      duration: pkg.duration,
      packageImage: pkg.image,
      packageFallbackImage: pkg.fallbackImage,
      pricePerPerson: pkg.price,
      travelDate: form.travelDate,
      adults: adultsCount,
      children: childrenCount,
      totalTravellers: travellersCount,
      totalPrice: pkg.price * travellersCount,
      gender: form.gender,
      address: form.address.trim(),
      specialRequests: form.specialRequests.trim(),
    });

    navigate(`/booking-confirmation/${created.bookingId}`, { replace: true });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        to={`/packages/${pkg.id}`}
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-600 transition hover:text-navy-900"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to Package Details
      </Link>

      <div className="mt-4">
        <h1 className="text-3xl font-extrabold text-navy-900">
          Complete Your Booking
        </h1>
        <p className="mt-1.5 text-sm text-slate-600 sm:text-base">
          Fill in your traveller information below to reserve your trip. Total cost updates automatically.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Booking Form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-2"
        >
          {formError && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm text-red-700"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{formError}</span>
            </div>
          )}

          {/* Auto-filled Trip Selection */}
          <div className="grid grid-cols-1 gap-4 rounded-xl border border-sky-100 bg-sky-50/70 p-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="booking-destination"
                className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-500"
              >
                Selected Destination
              </label>
              <input
                id="booking-destination"
                type="text"
                readOnly
                value={pkg.destination}
                className="min-h-11 w-full cursor-not-allowed rounded-xl border border-slate-200 bg-white/80 px-3.5 text-sm font-semibold text-navy-900"
              />
            </div>

            <div>
              <label
                htmlFor="booking-package"
                className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-500"
              >
                Package Name
              </label>
              <input
                id="booking-package"
                type="text"
                readOnly
                value={pkg.name}
                className="min-h-11 w-full cursor-not-allowed rounded-xl border border-slate-200 bg-white/80 px-3.5 text-sm font-semibold text-navy-900"
              />
            </div>
          </div>

          {/* Primary Traveller Details */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label
                htmlFor="booking-fullname"
                className="mb-1.5 block text-sm font-semibold text-navy-900"
              >
                Full Name <span className="text-red-600">*</span>
              </label>
              <input
                id="booking-fullname"
                name="fullName"
                type="text"
                autoComplete="name"
                required
                value={form.fullName}
                onChange={handleChange}
                onBlur={() => handleBlur("fullName")}
                aria-invalid={Boolean(errors.fullName)}
                className="field-input min-h-12 w-full rounded-xl border border-slate-300 px-4 text-base text-slate-900 focus:border-sky-600 focus:outline-none"
              />
              {errors.fullName && (
                <p className="mt-1 text-xs font-medium text-red-600">{errors.fullName}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="booking-email"
                className="mb-1.5 block text-sm font-semibold text-navy-900"
              >
                Email Address <span className="text-red-600">*</span>
              </label>
              <input
                id="booking-email"
                name="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                required
                value={form.email}
                onChange={handleChange}
                onBlur={() => handleBlur("email")}
                aria-invalid={Boolean(errors.email)}
                className="field-input min-h-12 w-full rounded-xl border border-slate-300 px-4 text-base text-slate-900 focus:border-sky-600 focus:outline-none"
              />
              {errors.email && (
                <p className="mt-1 text-xs font-medium text-red-600">{errors.email}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="booking-mobile"
                className="mb-1.5 block text-sm font-semibold text-navy-900"
              >
                Mobile Number <span className="text-red-600">*</span>
              </label>
              <input
                id="booking-mobile"
                name="mobile"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                required
                maxLength={13}
                value={form.mobile}
                onChange={handleChange}
                onBlur={() => handleBlur("mobile")}
                aria-invalid={Boolean(errors.mobile)}
                className="field-input min-h-12 w-full rounded-xl border border-slate-300 px-4 text-base text-slate-900 focus:border-sky-600 focus:outline-none"
              />
              {errors.mobile && (
                <p className="mt-1 text-xs font-medium text-red-600">{errors.mobile}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="booking-date"
                className="mb-1.5 block text-sm font-semibold text-navy-900"
              >
                Travel Date <span className="text-red-600">*</span>
              </label>
              <div className="relative">
                <Calendar
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  id="booking-date"
                  name="travelDate"
                  type="date"
                  min={today}
                  required
                  value={form.travelDate}
                  onChange={handleChange}
                  onBlur={() => handleBlur("travelDate")}
                  aria-invalid={Boolean(errors.travelDate)}
                  className="field-input min-h-12 w-full rounded-xl border border-slate-300 pl-10 pr-4 text-base text-slate-900 focus:border-sky-600 focus:outline-none"
                />
              </div>
              {errors.travelDate && (
                <p className="mt-1 text-xs font-medium text-red-600">{errors.travelDate}</p>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="booking-adults"
                  className="mb-1.5 block text-sm font-semibold text-navy-900"
                >
                  Number of Adults <span className="text-red-600">*</span>
                </label>
                <input
                  id="booking-adults"
                  name="adults"
                  type="number"
                  min={1}
                  max={15}
                  required
                  value={form.adults}
                  onChange={handleChange}
                  onBlur={() => handleBlur("adults")}
                  className="min-h-12 w-full rounded-xl border border-slate-300 px-3.5 text-base text-slate-900 focus:border-sky-600 focus:outline-none"
                />
                {errors.adults && (
                  <p className="mt-1 text-xs font-medium text-red-600">{errors.adults}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="booking-children"
                  className="mb-1.5 block text-sm font-semibold text-navy-900"
                >
                  Number of Children
                </label>
                <input
                  id="booking-children"
                  name="children"
                  type="number"
                  min={0}
                  max={10}
                  value={form.children}
                  onChange={handleChange}
                  onBlur={() => handleBlur("children")}
                  className="min-h-12 w-full rounded-xl border border-slate-300 px-3.5 text-base text-slate-900 focus:border-sky-600 focus:outline-none"
                />
                {errors.children && (
                  <p className="mt-1 text-xs font-medium text-red-600">{errors.children}</p>
                )}
              </div>
            </div>
          </div>

          {/* Gender */}
          <fieldset>
            <legend className="mb-1.5 block text-sm font-semibold text-navy-900">
              Gender <span className="text-red-600">*</span>
            </legend>
            <div className="grid grid-cols-3 gap-3 sm:max-w-md">
              {["Male", "Female", "Other"].map((option) => (
                <label
                  key={option}
                  className={`flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-xl border px-3 text-sm font-medium transition ${
                    form.gender === option
                      ? "border-sky-600 bg-sky-50 text-navy-900 ring-1 ring-sky-600"
                      : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  <input
                    type="radio"
                    name="gender"
                    value={option}
                    checked={form.gender === option}
                    onChange={handleChange}
                    className="h-4 w-4 accent-sky-600"
                  />
                  <span>{option}</span>
                </label>
              ))}
            </div>
            {errors.gender && (
              <p className="mt-1 text-xs font-medium text-red-600">{errors.gender}</p>
            )}
          </fieldset>

          {/* Address */}
          <div>
            <label
              htmlFor="booking-address"
              className="mb-1.5 block text-sm font-semibold text-navy-900"
            >
              Address <span className="text-red-600">*</span>
            </label>
            <textarea
              id="booking-address"
              name="address"
              rows={3}
              autoComplete="street-address"
              required
              value={form.address}
              onChange={handleChange}
              onBlur={() => handleBlur("address")}
              placeholder="House/Flat No., Street, City, State, PIN Code"
              aria-invalid={Boolean(errors.address)}
              className="field-input w-full rounded-xl border border-slate-300 p-3.5 text-base text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:outline-none"
            />
            {errors.address && (
              <p className="mt-1 text-xs font-medium text-red-600">{errors.address}</p>
            )}
          </div>

          {/* Special Requests */}
          <div>
            <label
              htmlFor="booking-requests"
              className="mb-1.5 block text-sm font-semibold text-navy-900"
            >
              Special Requests <span className="text-xs font-normal text-slate-500">(Optional)</span>
            </label>
            <textarea
              id="booking-requests"
              name="specialRequests"
              rows={2}
              value={form.specialRequests}
              onChange={handleChange}
              placeholder="Dietary preferences, senior citizen assistance, honeymoon room decor, etc."
              className="w-full rounded-xl border border-slate-300 p-3.5 text-base text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:outline-none"
            />
          </div>

          {/* Actions */}
          <div className="flex flex-wrap items-center justify-end gap-3 border-t border-slate-100 pt-5">
            <button
              type="button"
              onClick={() => navigate(`/packages/${pkg.id}`)}
              className="min-h-12 rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="min-h-12 rounded-xl bg-orange-500 px-7 py-3 text-base font-bold text-white shadow-sm transition hover:bg-orange-600"
            >
              Submit Booking ({formatINR(totalCost)})
            </button>
          </div>
        </form>

        {/* Live Fare Summary Card */}
        <aside className="lg:sticky lg:top-24 self-start overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-md">
          <div className="relative h-44 bg-slate-100">
            <TravelImage
              src={pkg.image}
              fallbackSrc={pkg.fallbackImage}
              alt={pkg.name}
              className="h-full w-full object-cover"
            />
            <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-navy-900/85 px-3 py-1 text-xs font-semibold text-white">
              <MapPin className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
              {pkg.destination}
            </span>
          </div>

          <div className="p-6">
            <h2 className="text-lg font-bold text-navy-900">{pkg.name}</h2>
            <p className="mt-1 flex items-center gap-1.5 text-xs font-medium text-slate-500">
              <Clock className="h-3.5 w-3.5 text-sky-600" aria-hidden="true" />
              {pkg.duration}
            </p>

            <dl className="mt-5 space-y-3 border-y border-slate-100 py-4 text-sm">
              <div className="flex justify-between">
                <dt className="text-slate-600">Price per person</dt>
                <dd className="font-semibold text-navy-900">{formatINR(pkg.price)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="flex items-center gap-1.5 text-slate-600">
                  <Users className="h-4 w-4 text-sky-600" aria-hidden="true" />
                  Total Travellers
                </dt>
                <dd className="font-semibold text-navy-900">
                  {totalTravellers} ({Number(form.adults) || 0} Adults
                  {Number(form.children) > 0 ? `, ${form.children} Children` : ""})
                </dd>
              </div>
              <div className="flex justify-between text-xs text-slate-500">
                <dt>Calculation</dt>
                <dd>
                  {formatINR(pkg.price)} × {totalTravellers}
                </dd>
              </div>
            </dl>

            <div className="mt-4 flex items-center justify-between">
              <span className="text-sm font-bold text-navy-900">Total Amount</span>
              <span className="text-2xl font-extrabold text-orange-600">
                {formatINR(totalCost)}
              </span>
            </div>

            <div className="mt-5 flex items-start gap-2 rounded-xl bg-slate-50 p-3 text-xs text-slate-600">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-sky-600" aria-hidden="true" />
              <span>
                Demo Booking Mode: No payment gateway or card details required.
              </span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
