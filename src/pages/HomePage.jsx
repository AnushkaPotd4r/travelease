import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Calendar,
  Compass,
  MapPin,
  Search,
  ShieldCheck,
  Sparkles,
  Users,
  Wallet,
} from "lucide-react";
import DestinationCard from "../components/DestinationCard";
import PackageCard from "../components/PackageCard";
import TravelImage from "../components/TravelImage";
import {
  DESTINATIONS,
  HERO_FALLBACK,
  HERO_IMAGE,
  PACKAGES,
  TESTIMONIALS,
} from "../data/travelData";
import { getTodayISO } from "../utils/storage";

export default function HomePage() {
  const navigate = useNavigate();
  const today = getTodayISO();

  const [searchDestination, setSearchDestination] = useState("");
  const [travelDate, setTravelDate] = useState(today);
  const [travellers, setTravellers] = useState("2");

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchDestination) params.set("destination", searchDestination);
    if (travelDate) params.set("date", travelDate);
    if (travellers) params.set("travellers", travellers);
    navigate(`/packages?${params.toString()}`);
  };

  const featuredPackages = PACKAGES.slice(0, 6);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-navy-950 text-white">
        <div className="absolute inset-0">
          <TravelImage
            src={HERO_IMAGE}
            fallbackSrc={HERO_FALLBACK}
            alt="Scenic Pangong Lake and Himalayan mountain range in Ladakh"
            priority
            className="h-full w-full object-cover opacity-65"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-navy-950/75 via-navy-950/55 to-navy-950/85" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-20 sm:px-6 sm:pb-24 sm:pt-28 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-sky-200 backdrop-blur-sm">
              <Compass className="h-3.5 w-3.5 text-orange-400" aria-hidden="true" />
              Curated Journeys Across India
            </span>

            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Discover Your Next Adventure
            </h1>

            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-200 sm:text-xl">
              Explore beautiful destinations and create unforgettable memories.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#popular-destinations"
                className="inline-flex items-center gap-2 rounded-xl bg-orange-500 px-6 py-3.5 text-base font-bold text-white shadow-lg transition hover:bg-orange-600"
              >
                <span>Explore Destinations</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <Link
                to="/packages"
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-3.5 text-base font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
              >
                View Tour Packages
              </Link>
            </div>
          </div>

          {/* Search Bar */}
          <search className="mt-12">
            <form
              onSubmit={handleSearch}
              className="grid grid-cols-1 gap-4 rounded-2xl border border-white/15 bg-white p-4 text-slate-900 shadow-2xl sm:p-5 md:grid-cols-2 lg:grid-cols-12"
            >
              <div className="lg:col-span-4">
                <label
                  htmlFor="hero-destination"
                  className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500"
                >
                  <MapPin className="h-3.5 w-3.5 text-sky-600" aria-hidden="true" />
                  Destination
                </label>
                <select
                  id="hero-destination"
                  value={searchDestination}
                  onChange={(e) => setSearchDestination(e.target.value)}
                  className="min-h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-sm font-medium text-navy-900 focus:border-sky-600 focus:bg-white focus:outline-none"
                >
                  <option value="">All Destinations</option>
                  {DESTINATIONS.map((d) => (
                    <option key={d.id} value={d.name}>
                      {d.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="lg:col-span-3">
                <label
                  htmlFor="hero-date"
                  className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500"
                >
                  <Calendar className="h-3.5 w-3.5 text-sky-600" aria-hidden="true" />
                  Travel Date
                </label>
                <input
                  id="hero-date"
                  type="date"
                  min={today}
                  value={travelDate}
                  onChange={(e) => setTravelDate(e.target.value)}
                  className="min-h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-sm font-medium text-navy-900 focus:border-sky-600 focus:bg-white focus:outline-none"
                />
              </div>

              <div className="lg:col-span-3">
                <label
                  htmlFor="hero-travellers"
                  className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500"
                >
                  <Users className="h-3.5 w-3.5 text-sky-600" aria-hidden="true" />
                  Number of Travellers
                </label>
                <input
                  id="hero-travellers"
                  type="number"
                  min={1}
                  max={20}
                  value={travellers}
                  onChange={(e) => setTravellers(e.target.value)}
                  className="min-h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-sm font-medium text-navy-900 focus:border-sky-600 focus:bg-white focus:outline-none"
                />
              </div>

              <div className="flex items-end lg:col-span-2">
                <button
                  type="submit"
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-navy-900 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-navy-800"
                >
                  <Search className="h-4 w-4" aria-hidden="true" />
                  <span>Search</span>
                </button>
              </div>
            </form>
          </search>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-8 sm:grid-cols-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-sky-50 text-sky-600">
              <ShieldCheck className="h-6 w-6" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-sm font-bold text-navy-900">Verified Hotels & Transfers</h2>
              <p className="text-xs text-slate-600">
                Handpicked stays and vetted local drivers at every stop.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-orange-50 text-orange-600">
              <Wallet className="h-6 w-6" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-sm font-bold text-navy-900">Transparent Per-Person Pricing</h2>
              <p className="text-xs text-slate-600">
                Clear inclusions with instant automatic trip cost calculation.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-sky-50 text-sky-600">
              <Sparkles className="h-6 w-6" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-sm font-bold text-navy-900">Trusted by 12,000+ Travellers</h2>
              <p className="text-xs text-slate-600">
                Rated 4.8/5 across coastal, mountain, and heritage holidays.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Destinations */}
      <section id="popular-destinations" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-sky-600">
              Top Indian Getaways
            </p>
            <h2 className="mt-1.5 text-3xl font-extrabold text-navy-900">
              Popular Destinations
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
              From sun-drenched beaches to snow-dusted Himalayan passes, pick the destination that matches your travel mood.
            </p>
          </div>

          <Link
            to="/destinations"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-sky-600 transition hover:text-navy-900"
          >
            <span>See all destinations</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {DESTINATIONS.map((dest) => (
            <DestinationCard key={dest.id} destination={dest} />
          ))}
        </div>
      </section>

      {/* Featured Tour Packages */}
      <section className="border-y border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-orange-600">
                Ready-to-Book Itineraries
              </p>
              <h2 className="mt-1.5 text-3xl font-extrabold text-navy-900">
                Best-Selling Holiday Packages
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
                Compare curated packages with accommodation, breakfast, sightseeing, and private transfers included.
              </p>
            </div>

            <Link
              to="/packages"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-navy-800"
            >
              <span>View All Packages</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredPackages.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))}
          </div>
        </div>
      </section>

      {/* Traveller Testimonials */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-wider text-sky-600">
            Verified Traveller Stories
          </p>
          <h2 className="mt-1.5 text-3xl font-extrabold text-navy-900">
            Loved by Explorers Like You
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <blockquote
              key={t.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <p className="text-sm leading-relaxed text-slate-700">
                &ldquo;{t.quote}&rdquo;
              </p>
              <footer className="mt-5 border-t border-slate-100 pt-4">
                <p className="text-sm font-bold text-navy-900">{t.name}</p>
                <p className="text-xs text-slate-500">
                  {t.location} · {t.trip}
                </p>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>
    </div>
  );
}
