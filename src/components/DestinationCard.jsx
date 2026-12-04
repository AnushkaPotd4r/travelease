import { Link } from "react-router-dom";
import { ArrowRight, MapPin } from "lucide-react";
import TravelImage from "./TravelImage";
import { formatINR } from "../utils/storage";

export default function DestinationCard({ destination }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
        <TravelImage
          src={destination.image}
          fallbackSrc={destination.fallbackImage}
          alt={`${destination.name} travel destination`}
          lazy
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-navy-900/85 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-sm">
          <MapPin className="h-3 w-3 text-sky-400" aria-hidden="true" />
          {destination.region}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="text-lg font-bold text-navy-900">{destination.name}</h3>
          <span className="shrink-0 text-xs font-semibold text-sky-600">
            From {formatINR(destination.startingPrice)}
          </span>
        </div>

        <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
          {destination.shortDescription}
        </p>

        <div className="mt-5">
          <Link
            to={`/destinations/${destination.slug}`}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-navy-900/15 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-navy-900 transition hover:border-navy-900 hover:bg-navy-900 hover:text-white"
          >
            <span>Explore More</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
