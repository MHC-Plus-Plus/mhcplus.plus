import { EBOARD_APPLY_URL } from "@/lib/links";

const MESSAGE = "MHC++ E-board applications are open! Apply now to be a part of the team!";

// How many times the message repeats in each half of the loop, so one half
// is always wider than the viewport.
const REPEATS = 3;

// Orange scrolling banner at the top of the home page. Remove it (and its use
// in src/app/page.tsx) when eboard applications close.
export function EboardBanner() {
  return (
    <a
      href={EBOARD_APPLY_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${MESSAGE} (opens in a new tab)`}
      className="group block overflow-hidden bg-accent text-bg focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-bg"
    >
      <div className="ticker-viewport overflow-x-hidden">
        <div
          className="ticker-track flex w-max will-change-transform group-hover:[animation-play-state:paused] group-focus-visible:[animation-play-state:paused]"
          style={{ "--duration": "40s" } as React.CSSProperties}
        >
          <BannerHalf />
          <BannerHalf duplicate />
        </div>
      </div>
    </a>
  );
}

// The link's aria-label is its accessible name, so the visible text is not
// read twice. The duplicate half is marked aria-hidden so the shared
// reduced-motion CSS in globals.css drops it and stops the scroll.
function BannerHalf({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <div
      aria-hidden={duplicate || undefined}
      className="flex min-w-[100vw] flex-none items-center justify-around gap-10 px-5 py-3.5"
    >
      {Array.from({ length: REPEATS }, (_, i) => (
        <span key={i} className="flex flex-none items-center gap-10 whitespace-nowrap">
          <span className="font-heading text-lg font-semibold tracking-[-0.02em] underline-offset-4 group-hover:underline">
            {MESSAGE}
          </span>
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.08em]">
            Apply →
          </span>
        </span>
      ))}
    </div>
  );
}
