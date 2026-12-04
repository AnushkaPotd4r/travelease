import { Link } from "react-router-dom";
import { Mail, MapPin, Phone } from "lucide-react";
import BrandLogo from "./BrandLogo";
import { DESTINATIONS } from "../data/travelData";

export default function Footer() {
  return (
    <footer className="bg-navy-900 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div>
            <Link to="/" aria-label="TravelEase Home">
              <BrandLogo darkText={false} />
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              Your trusted Indian holiday planner for curated mountain escapes,
              coastal retreats, heritage trails, and seamless family journeys.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="TravelEase on Instagram"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-navy-800 text-slate-300 transition hover:bg-sky-600 hover:text-white"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="TravelEase on Facebook"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-navy-800 text-slate-300 transition hover:bg-sky-600 hover:text-white"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                aria-label="TravelEase on X"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-navy-800 text-slate-300 transition hover:bg-sky-600 hover:text-white"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M4 4l16 16M20 4L4 20" />
                </svg>
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                aria-label="TravelEase on YouTube"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-navy-800 text-slate-300 transition hover:bg-sky-600 hover:text-white"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
                  <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/" className="transition hover:text-sky-400">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/destinations" className="transition hover:text-sky-400">
                  Destinations
                </Link>
              </li>
              <li>
                <Link to="/packages" className="transition hover:text-sky-400">
                  Tour Packages
                </Link>
              </li>
              <li>
                <Link to="/my-bookings" className="transition hover:text-sky-400">
                  My Bookings
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition hover:text-sky-400">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition hover:text-sky-400">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Popular Destinations */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Popular Destinations
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
              {DESTINATIONS.map((dest) => (
                <li key={dest.id}>
                  <Link
                    to={`/destinations/${dest.slug}`}
                    className="transition hover:text-sky-400"
                  >
                    {dest.id === "andaman" ? "Andaman Islands" : dest.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Contact Information
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-orange-400" aria-hidden="true" />
                <span>
                  402 Horizon Plaza, FC Road, Shivajinagar, Pune, Maharashtra 411004
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-orange-400" aria-hidden="true" />
                <a href="tel:+919820451234" className="transition hover:text-sky-400">
                  +91 98204 51234
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-orange-400" aria-hidden="true" />
                <a
                  href="mailto:support@travelease-demo.in"
                  className="transition hover:text-sky-400"
                >
                  support@travelease-demo.in
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row">
          <p>
            © {new Date().getFullYear()} TravelEase Holidays Pvt. Ltd. All rights
            reserved.
          </p>
          <p>
            Educational Demo Project — Bookings & accounts are stored locally in your browser.
          </p>
        </div>
      </div>
    </footer>
  );
}
