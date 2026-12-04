import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, SlidersHorizontal } from "lucide-react";
import PackageCard from "../components/PackageCard";
import { DESTINATIONS, PACKAGES } from "../data/travelData";

export default function PackagesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialDest = searchParams.get("destination") || "";

  const [selectedDestination, setSelectedDestination] = useState(initialDest);
  const [keyword, setKeyword] = useState("");
  const [sortBy, setSortBy] = useState("featured");

  const filteredPackages = useMemo(() => {
    const list = PACKAGES.filter((pkg) => {
      const matchesDest =
        !selectedDestination ||
        pkg.destination.toLowerCase() === selectedDestination.toLowerCase();
      const q = keyword.trim().toLowerCase();
      const matchesKeyword =
        !q ||
        pkg.name.toLowerCase().includes(q) ||
        pkg.destination.toLowerCase().includes(q) ||
        pkg.shortDescription.toLowerCase().includes(q) ||
        pkg.includesSummary.toLowerCase().includes(q);
      return matchesDest && matchesKeyword;
    });

    if (sortBy === "price-asc") {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === "price-desc") {
      return [...list].sort((a, b) => b.price - a.price);
    }
    if (sortBy === "duration") {
      return [...list].sort((a, b) => a.days - b.days);
    }
    return list;
  }, [selectedDestination, keyword, sortBy]);

  const handleDestinationChange = (val) => {
    setSelectedDestination(val);
    const next = new URLSearchParams(searchParams);
    if (val) next.set("destination", val);
    else next.delete("destination");
    setSearchParams(next, { replace: true });
  };

  const resetAll = () => {
    setSelectedDestination("");
    setKeyword("");
    setSortBy("featured");
    setSearchParams({}, { replace: true });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <p className="text-xs font-bold uppercase tracking-wider text-orange-600">
          Curated Holiday Plans
        </p>
        <h1 className="mt-1.5 text-3xl font-extrabold text-navy-900 sm:text-4xl">
          Tour Packages
        </h1>
        <p className="mt-3 text-base text-slate-600">
          Compare transparent per-person packages with stays, meals, and sightseeing included. Select any package to inspect full details or book instantly.
        </p>
      </div>

      {/* Filter & Sort Controls */}
      <div className="mt-8 grid grid-cols-1 gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm md:grid-cols-3">
        <search className="relative">
          <label htmlFor="pkg-search" className="sr-only">
            Search tour packages
          </label>
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            id="pkg-search"
            type="search"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="Search Goa, houseboat, mountain..."
            className="min-h-11 w-full rounded-xl border border-slate-300 bg-slate-50 pl-10 pr-3 text-sm text-slate-900 focus:border-sky-600 focus:bg-white focus:outline-none"
          />
        </search>

        <div>
          <label htmlFor="pkg-dest-filter" className="sr-only">
            Filter by destination
          </label>
          <select
            id="pkg-dest-filter"
            value={selectedDestination}
            onChange={(e) => handleDestinationChange(e.target.value)}
            className="min-h-11 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 text-sm font-medium text-navy-900 focus:border-sky-600 focus:bg-white focus:outline-none"
          >
            <option value="">All Destinations</option>
            {DESTINATIONS.map((d) => (
              <option key={d.id} value={d.name}>
                {d.name}
              </option>
            ))}
          </select>
        </div>

        <div className="relative flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
          <label htmlFor="pkg-sort" className="sr-only">
            Sort packages
          </label>
          <select
            id="pkg-sort"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="min-h-11 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 text-sm font-medium text-navy-900 focus:border-sky-600 focus:bg-white focus:outline-none"
          >
            <option value="featured">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="duration">Duration: Shortest First</option>
          </select>
        </div>
      </div>

      {/* Result Count */}
      <div className="mt-6 flex items-center justify-between text-sm text-slate-600">
        <p>
          Showing <span className="font-bold text-navy-900">{filteredPackages.length}</span>{" "}
          {filteredPackages.length === 1 ? "package" : "packages"}
          {selectedDestination ? ` for ${selectedDestination}` : ""}
        </p>
        {(selectedDestination || keyword || sortBy !== "featured") && (
          <button
            type="button"
            onClick={resetAll}
            className="font-semibold text-sky-600 hover:underline"
          >
            Clear filters
          </button>
        )}
      </div>

      {filteredPackages.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <p className="text-base font-semibold text-navy-900">
            No packages matched your search criteria.
          </p>
          <button
            type="button"
            onClick={resetAll}
            className="mt-4 rounded-xl bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-800"
          >
            Show All Packages
          </button>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredPackages.map((pkg) => (
            <PackageCard key={pkg.id} pkg={pkg} />
          ))}
        </div>
      )}
    </div>
  );
}
