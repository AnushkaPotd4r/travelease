export default function BrandLogo({ darkText = true, size = "md" }) {
  const iconSize = size === "sm" ? "h-8 w-8" : "h-9 w-9";
  const textSize = size === "sm" ? "text-lg" : "text-xl";

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <span
        className={`${iconSize} inline-flex items-center justify-center rounded-xl bg-navy-900 text-white shadow-sm ring-1 ring-white/15`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 32 32"
          fill="none"
          className="h-5 w-5"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M5 18.5L26.5 6.5L20 26.5L15.5 18.5L5 18.5Z"
            stroke="#38BDF8"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <circle cx="24" cy="8" r="2.5" fill="#F97316" />
        </svg>
      </span>
      <span
        className={`${textSize} font-extrabold tracking-tight ${
          darkText ? "text-navy-900" : "text-white"
        }`}
        style={{ fontFamily: "var(--font-display)" }}
      >
        Travel<span className="text-orange-500">Ease</span>
      </span>
    </span>
  );
}
