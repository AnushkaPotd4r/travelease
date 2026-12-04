import { Link, useParams, useSearchParams } from "react-router-dom";
import {
  ArrowLeft,
  BedDouble,
  Car,
  CheckCircle2,
  Clock,
  MapPin,
  ShieldCheck,
  Star,
  Utensils,
} from "lucide-react";
import TravelImage from "../components/TravelImage";
import { PACKAGES } from "../data/travelData";
import { formatINR } from "../utils/storage";

export default function PackageDetailsPage() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const pkg = PACKAGES.find((p) => p.id === id);

  const carryParams = new URLSearchParams();
  if (searchParams.get("date")) carryParams.set("date", searchParams.get("date"));
  if (searchParams.get("travellers")) {
    carryParams.set("travellers", searchParams.get("travellers"));
  }
  const querySuffix = carryParams.toString() ? `?${carryParams.toString()}` : "";

  if (!pkg) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-navy-900">Package Not Found</h1>
        <p className="mt-2 text-slate-600">
          The travel package you requested is unavailable.
        </p>
        <Link
          to="/packages"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Tour Packages
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        to="/packages"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-600 transition hover:text-navy-900"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to Tour Packages
      </Link>

      {/* Large Destination Image & Title Banner */}
      <div className="mt-5 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="relative h-72 w-full bg-slate-100 sm:h-[26rem]">
          <TravelImage
            src={pkg.image}
            fallbackSrc={pkg.fallbackImage}
            alt={`${pkg.name} - ${pkg.destination}`}
            priority
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/25 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-8">
            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
              <span className="inline-flex items-center gap-1 rounded-full bg-sky-500 px-3 py-1 text-white">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                {pkg.destination}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-3 py-1 backdrop-blur-sm">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {pkg.duration}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-3 py-1 backdrop-blur-sm">
                <Star className="h-3.5 w-3.5 fill-orange-400 text-orange-400" aria-hidden="true" />
                {pkg.rating} ({pkg.reviewsCount} reviews)
              </span>
            </div>
            <h1 className="mt-3 text-2xl font-extrabold sm:text-4xl">{pkg.name}</h1>
          </div>
        </div>
      </div>

      {/* Main Content + Booking Summary Sidebar */}
      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="space-y-8 lg:col-span-2">
          {/* Overview */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-navy-900">Package Overview</h2>
            <p className="mt-3 text-base leading-relaxed text-slate-700">
              {pkg.fullDescription}
            </p>
          </section>

          {/* Hotel, Food & Transportation Cards */}
          <section className="grid grid-cols-1 gap-5 sm:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-sky-600">
                <BedDouble className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-3 text-base font-bold text-navy-900">
                Hotel Information
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {pkg.hotelInfo}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
                <Utensils className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-3 text-base font-bold text-navy-900">
                Food Details
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {pkg.foodDetails}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-sky-600">
                <Car className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-3 text-base font-bold text-navy-900">
                Transportation
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {pkg.transportDetails}
              </p>
            </div>
          </section>

          {/* Places Covered */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-navy-900">Places Covered</h2>
            <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {pkg.placesCovered.map((place) => (
                <li
                  key={place}
                  className="flex items-center gap-2.5 rounded-xl bg-slate-50 px-4 py-3 text-sm font-medium text-navy-900"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-sky-600" aria-hidden="true" />
                  <span>{place}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Day-by-Day Itinerary */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-navy-900">Day-by-Day Itinerary</h2>
            <ol className="mt-5 space-y-4">
              {pkg.itinerary.map((step) => (
                <li
                  key={step.day}
                  className="flex gap-4 rounded-xl border border-slate-100 bg-slate-50/70 p-4"
                >
                  <span className="inline-flex h-8 shrink-0 items-center rounded-lg bg-navy-900 px-3 text-xs font-bold text-white">
                    {step.day}
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-navy-900">{step.title}</h3>
                    <p className="mt-1 text-sm text-slate-600">{step.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        </div>

        {/* Sticky Booking Box */}
        <aside className="lg:sticky lg:top-24 self-start rounded-2xl border border-slate-200 bg-white p-6 shadow-md">
          <p className="text-xs font-bold uppercase tracking-wider text-sky-600">
            Package Pricing
          </p>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="text-3xl font-extrabold text-navy-900">
              {formatINR(pkg.price)}
            </span>
            <span className="text-sm font-medium text-slate-500">per person</span>
          </div>

          <dl className="mt-5 space-y-3 border-y border-slate-100 py-4 text-sm">
            <div className="flex justify-between">
              <dt className="text-slate-500">Destination</dt>
              <dd className="font-semibold text-navy-900">{pkg.destination}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-500">Duration</dt>
              <dd className="font-semibold text-navy-900">{pkg.duration}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-slate-500">Inclusions</dt>
              <dd className="text-right font-semibold text-navy-900">
                {pkg.includesSummary}
              </dd>
            </div>
          </dl>

          <Link
            to={`/book/${pkg.id}${querySuffix}`}
            className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-orange-500 px-6 py-3 text-base font-bold text-white shadow-sm transition hover:bg-orange-600"
          >
            Book Now
          </Link>

          <div className="mt-4 flex items-start gap-2 rounded-xl bg-sky-50 p-3 text-xs text-navy-800">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-sky-600" aria-hidden="true" />
            <span>
              Instant booking confirmation with flexible free cancellation inside My Bookings.
            </span>
          </div>
        </aside>
      </div>
    </div>
  );
}
