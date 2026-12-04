import { Link } from "react-router-dom";
import { Award, HeartHandshake, ShieldCheck, Wallet } from "lucide-react";
import TravelImage from "../components/TravelImage";
import { ABOUT_IMAGE, HERO_FALLBACK } from "../data/travelData";

const PILLARS = [
  {
    icon: HeartHandshake,
    title: "Customer Satisfaction First",
    description:
      "Every itinerary is crafted around realistic travel pacing, vetted hotel partners, and attentive support from pickup to drop-off.",
  },
  {
    icon: Wallet,
    title: "Affordable Travel Packages",
    description:
      "Honest per-person package rates starting from ₹6,999 with clearly stated inclusions and zero surprise surcharges.",
  },
  {
    icon: ShieldCheck,
    title: "Safe & Comfortable Journeys",
    description:
      "Experienced local drivers, well-maintained AC vehicles, and altitude-conscious routing in regions like Ladakh and Kashmir.",
  },
  {
    icon: Award,
    title: "Curated Local Experiences",
    description:
      "From Alleppey houseboats and Dal Lake shikaras to heritage forts in Jaipur, we connect you with authentic Indian hospitality.",
  },
];

export default function AboutPage() {
  return (
    <div>
      {/* Header Banner */}
      <section className="bg-navy-900 py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-wider text-sky-400">
            About TravelEase
          </p>
          <h1 className="mt-2 max-w-3xl text-3xl font-extrabold sm:text-5xl">
            Making Every Indian Holiday Effortless & Memorable
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            TravelEase is a modern travel and journey booking platform built to help explorers discover iconic destinations, compare transparent holiday packages, and reserve trips in minutes.
          </p>
        </div>
      </section>

      {/* Introduction & Mission */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-100 shadow-md">
            <TravelImage
              src={ABOUT_IMAGE}
              fallbackSrc={HERO_FALLBACK}
              alt="Kerala backwaters houseboat journey"
              className="h-80 w-full object-cover sm:h-96"
            />
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-orange-600">
              Our Story & Mission
            </p>
            <h2 className="mt-2 text-3xl font-extrabold text-navy-900">
              Thoughtful Travel Planning Without the Stress
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-700">
              Planning a vacation should feel as exciting as the trip itself. At TravelEase, our mission is to bring clarity, comfort, and reliability to domestic holiday booking—combining handpicked stays, curated sightseeing routes, and upfront per-person pricing in one clean experience.
            </p>
            <p className="mt-3 text-base leading-relaxed text-slate-700">
              Whether you are unwinding along Goa&apos;s palm-fringed coast, cruising Kerala&apos;s emerald canals, or crossing high Himalayan passes in Ladakh, we ensure every detail is planned with care.
            </p>

            <div className="mt-8 grid grid-cols-3 gap-4 border-t border-slate-200 pt-6">
              <div>
                <p className="text-2xl font-extrabold text-navy-900">8+</p>
                <p className="text-xs font-medium text-slate-500">Top Destinations</p>
              </div>
              <div>
                <p className="text-2xl font-extrabold text-navy-900">12,000+</p>
                <p className="text-xs font-medium text-slate-500">Happy Travellers</p>
              </div>
              <div>
                <p className="text-2xl font-extrabold text-orange-600">4.8 / 5</p>
                <p className="text-xs font-medium text-slate-500">Average Rating</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="border-t border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-wider text-sky-600">
              Why Choose Us
            </p>
            <h2 className="mt-1.5 text-3xl font-extrabold text-navy-900">
              Built Around Trust, Value & Comfort
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 transition hover:bg-white hover:shadow-md"
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-sky-400">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-navy-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-navy-900 p-8 text-white">
            <div>
              <h3 className="text-xl font-bold">Ready to plan your next getaway?</h3>
              <p className="mt-1 text-sm text-slate-300">
                Explore curated packages across Goa, Manali, Kashmir, Kerala, Jaipur, and Ladakh.
              </p>
            </div>
            <Link
              to="/packages"
              className="rounded-xl bg-orange-500 px-6 py-3 text-sm font-bold text-white transition hover:bg-orange-600"
            >
              Browse Tour Packages
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
