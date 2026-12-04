import { Link, useSearchParams } from "react-router-dom";
import { CheckCircle2, Clock, MapPin, Star } from "lucide-react";
import TravelImage from "./TravelImage";
import { formatINR } from "../utils/storage";

export default function PackageCard({ pkg }) {
  const [searchParams] = useSearchParams();
  const carryParams = new URLSearchParams();
  if (searchParams.get("date")) carryParams.set("date", searchParams.get("date"));
  if (searchParams.get("travellers")) {
    carryParams.set("travellers", searchParams.get("travellers"));
  }
  const querySuffix = carryParams.toString() ? `?${carryParams.toString()}` : "";

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
        <TravelImage
          src={pkg.image}
          fallbackSrc={pkg.fallbackImage}
          alt={`${pkg.name} - ${pkg.destination}`}
          lazy
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-navy-900/85 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
          <MapPin className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
          <span>{pkg.destination}</span>
        </div>
        <div className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-xs font-bold text-navy-900 shadow-sm">
          <Star className="h-3.5 w-3.5 fill-orange-500 text-orange-500" aria-hidden="true" />
          <span>{pkg.rating}</span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2 text-xs font-semibold text-sky-600">
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            {pkg.duration}
          </span>
          <span className="text-slate-500">{pkg.reviewsCount} reviews</span>
        </div>

        <h3 className="mt-2 text-lg font-bold text-navy-900">{pkg.name}</h3>

        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          {pkg.shortDescription}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {pkg.includes.map((inc) => (
            <span
              key={inc}
              className="inline-flex items-center gap-1 rounded-md bg-sky-50 px-2.5 py-1 text-xs font-medium text-navy-800"
            >
              <CheckCircle2 className="h-3 w-3 text-sky-600" aria-hidden="true" />
              {inc}
            </span>
          ))}
        </div>

        <div className="mt-5 flex items-end justify-between border-t border-slate-100 pt-4">
          <div>
            <p className="text-xs font-medium text-slate-500">Starting Price</p>
            <p className="text-xl font-extrabold text-navy-900">
              {formatINR(pkg.price)}
              <span className="text-xs font-medium text-slate-500"> / person</span>
            </p>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2.5">
          <Link
            to={`/packages/${pkg.id}${querySuffix}`}
            className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-semibold text-navy-900 transition hover:bg-slate-50"
          >
            View Details
          </Link>
          <Link
            to={`/book/${pkg.id}${querySuffix}`}
            className="inline-flex items-center justify-center rounded-xl bg-orange-500 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-orange-600"
          >
            Book Now
          </Link>
        </div>
      </div>
    </article>
  );
}
