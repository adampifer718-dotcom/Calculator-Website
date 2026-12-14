import { SITE } from "@/lib/site";

/**
 * Brand mark "/hr → /yr": a peach /hr pill, an arrow and a /yr pill (hourly
 * rate to yearly pay). On dark backgrounds (`tone="light"`) the arrow turns
 * peach and the /yr pill white, as in the logo kit's white variant.
 */
export function LogoMark({
  tone = "dark",
  className = "h-8",
}: {
  tone?: "dark" | "light";
  className?: string;
}) {
  const light = tone === "light";
  return (
    <svg
      viewBox="0 0 183.288 48"
      className={`w-auto shrink-0 ${className}`}
      aria-hidden="true"
    >
      <rect
        x="0.00"
        y="0.00"
        width="70.97"
        height="48.00"
        rx="24.00"
        fill="#EEB49F"
      />
      <path
        fill="#8A3B28"
        d="M17.652 34.524 25.572 14.723H29.460L21.540 34.524ZM31.260 31.644V13.475H34.860V19.74Q35.268 19.163 35.916 18.804Q36.924 18.252 38.292 18.252Q39.78 18.252 40.896 18.875Q42.012 19.5 42.636 20.616Q43.260 21.732 43.260 23.22V31.644H39.660V23.988Q39.660 23.22 39.36 22.668Q39.06 22.116 38.52 21.804Q37.980 21.491 37.260 21.491Q36.564 21.491 36.012 21.804Q35.460 22.116 35.160 22.668Q34.860 23.22 34.860 23.988V31.644ZM45.636 31.644V18.54H48.996V20.483Q49.428 19.427 50.196 18.971Q51.18 18.395 52.548 18.395H53.316V21.516H52.188Q50.868 21.516 50.052 22.32Q49.236 23.124 49.236 24.587V31.644Z"
      />
      <path
        d="M81.53 24.00H100.06"
        stroke={light ? "#EEB49F" : "#22395C"}
        strokeWidth="4.08"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M93.53 15.84L101.69 24.00L93.53 32.16"
        stroke={light ? "#EEB49F" : "#22395C"}
        strokeWidth="4.08"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <rect
        x="112.25"
        y="0.00"
        width="71.04"
        height="48.00"
        rx="24.00"
        fill={light ? "#FFFFFF" : "#22395C"}
      />
      <path
        fill={light ? "#22395C" : "#FFFFFF"}
        d="M129.9 32.7 137.820 12.899H141.708L133.788 32.7ZM145.548 35.1Q144.972 35.1 144.432 35.004Q143.892 34.908 143.484 34.692V31.740Q143.820 31.836 144.276 31.908Q144.732 31.98 145.116 31.98Q146.172 31.98 146.628 31.488Q147.084 30.996 147.372 30.372L147.612 29.82L142.452 16.716H146.316L149.412 25.14L152.508 16.716H156.372L150.756 31.044Q150.228 32.388 149.46 33.3Q148.692 34.212 147.720 34.656Q146.748 35.1 145.548 35.1ZM157.956 29.82V16.716H161.316V18.66Q161.748 17.604 162.516 17.148Q163.500 16.572 164.868 16.572H165.636V19.692H164.508Q163.188 19.692 162.372 20.496Q161.556 21.3 161.556 22.764V29.82Z"
      />
    </svg>
  );
}

/**
 * Square app icon from the logo kit (/yr on navy with a peach bar), used in
 * place of the wide mark on very narrow phones (below 375px). On dark
 * backgrounds a faint outline keeps the navy tile visible.
 */
export function LogoIcon({
  tone = "dark",
  className = "size-8",
}: {
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 512 512"
      className={`shrink-0 ${className}`}
      aria-hidden="true"
    >
      <rect width="512" height="512" rx="112" fill="#22395C" />
      {tone === "light" ? (
        <rect
          x="12"
          y="12"
          width="488"
          height="488"
          rx="100"
          fill="none"
          stroke="#fff"
          strokeOpacity="0.4"
          strokeWidth="24"
        />
      ) : null}
      <path
        fill="#FFFFFF"
        d="M69.875 322.625 152.375 116.375H192.875L110.375 322.625ZM232.875 347.625Q226.875 347.625 221.25 346.625Q215.625 345.625 211.375 343.375V312.625Q214.875 313.625 219.625 314.375Q224.375 315.125 228.375 315.125Q239.375 315.125 244.125 310.0Q248.875 304.875 251.875 298.375L254.375 292.625L200.625 156.125H240.875L273.125 243.875L305.375 156.125H345.625L287.125 305.375Q281.625 319.375 273.625 328.875Q265.625 338.375 255.5 343.0Q245.375 347.625 232.875 347.625ZM362.125 292.625V156.125H397.125V176.375Q401.625 165.375 409.625 160.625Q419.875 154.625 434.125 154.625H442.125V187.125H430.375Q416.625 187.125 408.125 195.5Q399.625 203.875 399.625 219.125V292.625Z"
      />
      <rect x="126" y="380" width="260" height="44" rx="22" fill="#EEB49F" />
    </svg>
  );
}

/**
 * Text wordmark "HourlyToSalaryCalculator.net". Always left-to-right, also on
 * Urdu and Arabic pages. Below the `sm` breakpoint it stacks on two lines so
 * it fits a small phone next to the menu and language buttons; below 375px
 * the wide /hr → /yr mark gives way to the square icon. `stacked` keeps the
 * two-line form at every width (the header, where the nav needs the room).
 */
export function Wordmark({
  tone = "dark",
  stacked = false,
  className = "",
}: {
  tone?: "dark" | "light";
  stacked?: boolean;
  className?: string;
}) {
  const strong = tone === "light" ? "text-white" : "text-ink-900";
  const soft = tone === "light" ? "text-brand-100" : "text-neutral-600";
  const tld = tone === "light" ? "text-accent-300" : "text-accent-700";
  return (
    <span
      dir="ltr"
      lang="en"
      className={`flex items-center gap-2 sm:gap-2.5 ${className}`}
    >
      <LogoIcon tone={tone} className="size-8 min-[375px]:hidden" />
      <LogoMark tone={tone} className="hidden h-6 min-[375px]:block sm:h-8" />
      <span className="sr-only">{SITE.name}</span>
      {stacked ? (
        <span
          aria-hidden="true"
          className="flex flex-col leading-none tracking-tight"
        >
          <span className={`text-[15px] font-extrabold sm:text-base ${strong}`}>
            HourlyToSalary
          </span>
          <span
            className={`mt-0.5 text-[12px] font-semibold sm:text-[13px] ${soft}`}
          >
            Calculator<span className={`font-bold ${tld}`}>.net</span>
          </span>
        </span>
      ) : (
        <span
          aria-hidden="true"
          className="flex flex-col leading-none tracking-tight sm:flex-row sm:items-baseline"
        >
          <span className={`text-[15px] font-extrabold sm:text-lg ${strong}`}>
            HourlyToSalary
          </span>
          <span
            className={`mt-0.5 text-[12px] font-semibold sm:mt-0 sm:text-lg sm:font-medium ${soft}`}
          >
            Calculator<span className={`font-bold ${tld}`}>.net</span>
          </span>
        </span>
      )}
    </span>
  );
}
