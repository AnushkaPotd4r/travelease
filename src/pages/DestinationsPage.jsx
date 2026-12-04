import { useState } from "react";
import { Search } from "lucide-react";
import DestinationCard from "../components/DestinationCard";
import { DESTINATIONS } from "../data/travelData";

const REGIONS = ["All", "North India", "South India", "West India", "Islands"];

export default function DestinationsPage() {
  const [region, setRegion] = useState("All");
  const [query, setQuery] = useState("");

  const filtered = DESTINATIONS.filter((d) => {
    const matchesRegion = region === "All" || d.region === region;
    const matchesQuery =
      !query.trim() ||
      d.name.toLowerCase().includes(query.toLowerCase()) ||
      d.shortDescription.toLowerCase().includes(query.toLowerCase());
    return matchesRegion && matchesQuery;
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <p className="text-xs font-bold uppercase tracking-wider text-sky-600">
          Explore India
        </p>
        <h1 className="mt-1.5 text-3xl font-extrabold text-navy-900 sm:text-4xl">
          Tourist Destinations
        </h1>
        <p className="mt-3 text-base text-slate-600">
          Browse coastal beaches, hill stations, desert heritage cities, and island getaways curated for unforgettable holidays.
        </p>
      </div>

      {/* Filters */}
      <div className="mt-8 flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by region">
          {REGIONS.map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRegion(r)}
              className={`rounded-xl px-3.5 py-2 text-sm font-semibold transition ${
                region === r
                  ? "bg-navy-900 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {r}
            </button>
          ))}
        </div>

        <search className="relative w-full sm:w-64">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search destinations..."
            aria-label="Search destinations"
            className="min-h-10 w-full rounded-xl border border-slate-300 bg-slate-50 pl-9 pr-3 text-sm text-slate-900 focus:border-sky-600 focus:bg-white focus:outline-none"
          />
        </search>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-12 rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <p className="text-base font-semibold text-navy-900">
            No destinations match your filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setRegion("All");
              setQuery("");
            }}
            className="mt-4 rounded-xl bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-700"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((dest) => (
            <DestinationCard key={dest.id} destination={dest} />
          ))}
        </div>
      )}
    </div>
  );
}
