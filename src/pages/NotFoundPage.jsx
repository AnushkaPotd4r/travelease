import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center">
      <p className="text-sm font-bold uppercase tracking-wider text-orange-600">
        404 Error
      </p>
      <h1 className="mt-2 text-3xl font-extrabold text-navy-900 sm:text-4xl">
        Page Not Found
      </h1>
      <p className="mt-3 text-base text-slate-600">
        The page you are looking for doesn&apos;t exist or may have moved.
      </p>
      <div className="mt-7 flex justify-center gap-3">
        <Link
          to="/"
          className="rounded-xl bg-navy-900 px-5 py-3 text-sm font-bold text-white transition hover:bg-navy-800"
        >
          Back to Home
        </Link>
        <Link
          to="/packages"
          className="rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-navy-900 transition hover:bg-slate-50"
        >
          Browse Packages
        </Link>
      </div>
    </div>
  );
}
