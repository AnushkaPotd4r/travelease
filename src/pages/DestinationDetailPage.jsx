import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Calendar, CheckCircle2, MapPin } from "lucide-react";
import PackageCard from "../components/PackageCard";
import TravelImage from "../components/TravelImage";
import { DESTINATIONS, PACKAGES } from "../data/travelData";
import { formatINR } from "../utils/storage";

export default function DestinationDetailPage() {
  const { slug } = useParams();
  const destination = DESTINATIONS.find((d) => d.slug === slug);

  if (!destination) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-navy-900">Destination Not Found</h1>
        <p className="mt-2 text-slate-600">
          We couldn&apos;t locate the destination you requested.
        </p>
        <Link
          to="/destinations"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Destinations
        </Link>
      </div>
    );
  }

  const matchingPackages = PACKAGES.filter(
    (p) => p.destinationSlug === destination.slug
  );

  return (
    <div>
      {/* Destination Hero Banner */}
      <div className="relative h-72 overflow-hidden bg-navy-950 sm:h-96">
        <TravelImage
          src={destination.image}
          fallbackSrc={destination.fallbackImage}
          alt={`${destination.name} panoramic landscape`}
          priority
          className="h-full w-full object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/40 to-transparent" />

        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
          <Link
            to="/destinations"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-300 transition hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            All Destinations
          </Link>
          <div className="mt-2 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
              <MapPin className="h-3.5 w-3.5 text-orange-400" aria-hidden="true" />
              {destination.region}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
              <Calendar className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
              Best Time: {destination.bestTime}
            </span>
          </div>
          <h1 className="mt-2 text-3xl font-extrabold text-white sm:text-5xl">
            {destination.name}
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-200 sm:text-base">
            {destination.tagline}
          </p>
        </div>
      </div>

      {/* Overview & Highlights */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-navy-900">
              About {destination.name}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-700">
              {destination.fullDescription}
            </p>

            <h3 className="mt-8 text-lg font-bold text-navy-900">
              Top Places & Experiences
            </h3>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {destination.highlights.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm"
                >
                  <CheckCircle2
                    className="h-5 w-5 shrink-0 text-sky-600"
                    aria-hidden="true"
                  />
                  <span className="text-sm font-medium text-navy-900">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <aside className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm self-start">
            <p className="text-xs font-bold uppercase tracking-wider text-sky-600">
              Quick Trip Facts
            </p>
            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex justify-between border-b border-slate-100 pb-2">
                <dt className="text-slate-500">Region</dt>
                <dd className="font-semibold text-navy-900">{destination.region}</dd>
              </div>
              <div className="flex justify-between border-b border-slate-100 pb-2">
                <dt className="text-slate-500">Best Season</dt>
                <dd className="font-semibold text-navy-900">{destination.bestTime}</dd>
              </div>
              <div className="flex justify-between pb-1">
                <dt className="text-slate-500">Packages Starting From</dt>
                <dd className="font-extrabold text-orange-600">
                  {formatINR(destination.startingPrice)}
                </dd>
              </div>
            </dl>
            {matchingPackages[0] && (
              <Link
                to={`/book/${matchingPackages[0].id}`}
                className="mt-6 inline-flex w-full items-center justify-center rounded-xl bg-orange-500 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-orange-600"
              >
                Book {destination.name} Trip
              </Link>
            )}
          </aside>
        </div>

        {/* Matching Packages */}
        <div className="mt-14 border-t border-slate-200 pt-10">
          <h2 className="text-2xl font-bold text-navy-900">
            Available {destination.name} Packages
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {matchingPackages.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
