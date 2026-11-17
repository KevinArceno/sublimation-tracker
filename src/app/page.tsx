import { ArrowUpRight, Check, Search, Shirt } from "lucide-react";
import { Oswald, Instrument_Sans } from "next/font/google";

import TrackingExperience from "./tracking-experience";

/* Jersey lettering for headlines, a plain humanist sans for everything else. */
const display = Oswald({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});
const body = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const highlights = [
  "Live production status",
  "Just your order number",
  "Pickup-ready notifications",
];

const stages = [
  { name: "Design", note: "Your layout, names, and numbers are prepared." },
  { name: "Approval", note: "You confirm the final design before anything is printed." },
  { name: "Printing", note: "The design is printed and heat-pressed onto the fabric." },
  { name: "Sewing", note: "Printed panels are sewn into finished garments." },
  { name: "Quality check", note: "Each piece is inspected before it is packed." },
  { name: "Ready for pickup", note: "Your order is waiting for you. We’ll notify you when it is." },
];

const onTrackingPage = [
  "Ordered products, sizes, and quantities",
  "Target completion date",
  "Latest production activity",
];

const JERSEY =
  "M58 6H80C84 46 116 46 120 6H142C146 40 160 60 172 70L176 228Q100 236 24 228L28 70C40 60 54 40 58 6Z";

/* Print-shop styling: a CMYK control strip, pattern-drafting dot paper,
   and a single page-load "print" reveal on the sample jersey. */
const css = `
.st-root{font-family:var(--font-body),ui-sans-serif,system-ui,sans-serif}
.st-display{font-family:var(--font-display),"Arial Narrow",Impact,sans-serif}
.st-strip{background:linear-gradient(90deg,#00aeef 0 12.5%,#ec008c 12.5% 25%,#ffd23f 25% 37.5%,#15171a 37.5% 50%,#80d6f7 50% 62.5%,#f58ac6 62.5% 75%,#ffe99f 75% 87.5%,#8b8c8d 87.5% 100%)}
.st-dots{background-image:radial-gradient(rgba(21,23,26,.14) 1px,transparent 1.2px);background-size:22px 22px;-webkit-mask-image:linear-gradient(to bottom,#000 25%,transparent 95%);mask-image:linear-gradient(to bottom,#000 25%,transparent 95%)}
.st-live{background:repeating-linear-gradient(135deg,#00aeef 0 5px,#0097d7 5px 10px)}
.st-print{animation:st-print 1.6s cubic-bezier(.2,.7,.2,1) .25s both}
@keyframes st-print{from{clip-path:inset(0 0 100% 0)}to{clip-path:inset(0 0 0 0)}}
@media (prefers-reduced-motion:reduce){.st-print{animation:none}}
`;

function RegMark({ className }: { className: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 28 28"
      className={`absolute h-7 w-7 text-zinc-900/70 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
    >
      <circle cx="14" cy="14" r="6" />
      <path d="M14 0v28M0 14h28" />
    </svg>
  );
}

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900";

export default function Home() {
  return (
    <main
      className={`${display.variable} ${body.variable} st-root min-h-screen overflow-x-clip bg-[#f4f6f8] text-zinc-900`}
    >
      <style>{css}</style>

      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-md bg-zinc-900 text-white">
              <Shirt size={21} strokeWidth={2.2} />
            </div>
            <div>
              <p className="st-display text-2xl font-black uppercase leading-none tracking-wide text-zinc-900">
                Subli<span className="text-[#0077b6]">track</span>
              </p>
              <p className="mt-1 text-xs text-zinc-500">CIAGARS tracking portal</p>
            </div>
          </div>

          <div className="flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <span className="hidden sm:inline">System online</span>
            <span className="sm:hidden">Online</span>
          </div>
        </div>
        <div aria-hidden="true" className="st-strip h-1" />
      </header>

      {/* Hero */}
      <section className="relative isolate overflow-hidden">
        <div aria-hidden="true" className="st-dots absolute inset-0 -z-10" />

        <div className="mx-auto grid max-w-7xl gap-14 px-4 pb-24 pt-12 sm:px-6 sm:pt-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:px-8 lg:pb-28 lg:pt-20">
          <div>
            <h1 className="st-display text-[2.9rem] font-black uppercase leading-[0.9] tracking-tight text-zinc-900 sm:text-7xl lg:text-[5rem]">
              <span className="block">Your order,</span>
              <span className="block">stage by stage.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-7 text-zinc-600 sm:text-lg sm:leading-8">
              Enter your order number to see whether your sublimation order is being designed, printed, sewn, checked, or ready for pickup.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <a
                href="#track"
                className={`inline-flex items-center gap-2 rounded-md bg-zinc-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-zinc-700 ${focusRing}`}
              >
                <Search size={16} />
                Track my order
              </a>
              <a
                href="#stages"
                className={`text-sm font-semibold text-zinc-700 underline decoration-zinc-300 underline-offset-4 hover:decoration-zinc-900 ${focusRing}`}
              >
                What each stage means
              </a>
            </div>

            <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-zinc-700">
              {highlights.map((highlight) => (
                <li key={highlight} className="flex items-center gap-2">
                  <Check size={16} strokeWidth={3} className="text-[#0077b6]" />
                  {highlight}
                </li>
              ))}
            </ul>
          </div>

          {/* Sample order: a transfer sheet with registration marks and a cut line */}
          <div
            aria-hidden="true"
            className="relative mx-auto hidden w-full max-w-[24rem] lg:block"
          >
            <RegMark className="-left-3.5 -top-3.5" />
            <RegMark className="-right-3.5 -top-3.5" />
            <RegMark className="-bottom-3.5 -left-3.5" />
            <RegMark className="-bottom-3.5 -right-3.5" />

            <div className="rounded-lg border border-zinc-200 bg-white p-5 shadow-[0_28px_50px_-28px_rgba(21,23,26,0.4)]">
              <div className="flex items-baseline justify-between">
                <p className="st-display text-2xl font-black uppercase leading-none">Example order</p>
                <span className="text-xs text-zinc-500">Sample only</span>
              </div>

              <div className="mt-3 flex justify-center">
                <div className="st-print">
                  <svg viewBox="-10 -14 220 266" className="h-auto w-56">
                    <defs>
                      <clipPath id="st-jersey">
                        <path d={JERSEY} />
                      </clipPath>
                    </defs>
                    <g clipPath="url(#st-jersey)">
                      <rect x="-10" y="-10" width="220" height="260" fill="#00aeef" />
                      <polygon points="-10,168 210,138 210,168 -10,198" fill="#ec008c" />
                      <polygon points="-10,204 210,174 210,180 -10,210" fill="#ffd23f" />
                      <polygon points="-10,216 210,186 210,250 -10,250" fill="#15171a" />
                    </g>
                    <path d={JERSEY} fill="none" stroke="#15171a" strokeWidth="2.5" strokeLinejoin="round" />
                    <text
                      x="100"
                      y="128"
                      textAnchor="middle"
                      fontSize="76"
                      fill="#fff"
                      stroke="#15171a"
                      strokeWidth="3"
                      paintOrder="stroke"
                      style={{ fontFamily: "var(--font-display)", fontWeight: 900 }}
                    >
                      24
                    </text>
                    <path
                      d={JERSEY}
                      transform="translate(-6 -7.2) scale(1.06)"
                      fill="none"
                      stroke="#ec008c"
                      strokeWidth="1.2"
                      strokeDasharray="5 4"
                    />
                  </svg>
                </div>
              </div>

              <div className="mt-4">
                <div className="flex items-end justify-between">
                  <p className="text-sm font-semibold text-zinc-900">Printing</p>
                  <p className="text-xs text-zinc-500">Stage 3 of 6</p>
                </div>
                <div className="mt-2 grid grid-cols-6 gap-1">
                  {stages.map((stage, i) => (
                    <span
                      key={stage.name}
                      className={`h-2 rounded-[2px] ${
                        i < 2 ? "bg-zinc-900" : i === 2 ? "st-live" : "bg-zinc-200"
                      }`}
                    />
                  ))}
                </div>
              </div>

              <dl className="mt-5 grid grid-cols-3 gap-3 border-t border-zinc-200 pt-4 text-xs">
                <div>
                  <dt className="text-zinc-500">Items</dt>
                  <dd className="mt-0.5 font-semibold text-zinc-900">Jersey set</dd>
                </div>
                <div>
                  <dt className="text-zinc-500">Quantity</dt>
                  <dd className="mt-0.5 font-semibold text-zinc-900">24 pieces</dd>
                </div>
                <div>
                  <dt className="text-zinc-500">Target date</dt>
                  <dd className="mt-0.5 font-semibold text-zinc-900">In 5 days</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Tracker */}
      <div id="track" className="relative z-10 -mt-12 scroll-mt-24 sm:-mt-14">
        <TrackingExperience />
      </div>

      {/* Stages */}
      <section
        id="stages"
        className="mx-auto max-w-7xl scroll-mt-24 px-4 pb-20 pt-20 sm:px-6 lg:px-8 lg:pt-28"
      >
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2 className="st-display text-4xl font-black uppercase leading-[0.95] text-zinc-900 sm:text-5xl">
              What each stage means
            </h2>
            <p className="mt-5 max-w-md text-base leading-7 text-zinc-600">
              Every order moves through the same six stages. Your tracking page shows which one your order is in now.
            </p>

            <h3 className="mt-10 text-sm font-semibold text-zinc-900">
              Along with the stage, you can review
            </h3>
            <ul className="mt-3 max-w-md divide-y divide-zinc-200 border-y border-zinc-200">
              {onTrackingPage.map((item) => (
                <li key={item} className="py-3 text-sm text-zinc-600">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <ol className="relative ml-4 border-l-2 border-zinc-200 sm:ml-5">
            {stages.map((stage, i) => {
              const isLast = i === stages.length - 1;
              return (
                <li key={stage.name} className="relative pb-10 pl-8 last:pb-0 sm:pl-10">
                  <span
                    className={`absolute -left-[17px] top-0 flex h-8 w-8 items-center justify-center rounded-md text-sm font-bold ${
                      isLast ? "bg-[#00aeef] text-zinc-900" : "bg-zinc-900 text-white"
                    }`}
                  >
                    {i + 1}
                  </span>
                  <h3 className="st-display text-2xl font-black uppercase leading-8 text-zinc-900">
                    {stage.name}
                  </h3>
                  <p className="mt-2 max-w-md text-[15px] leading-7 text-zinc-600">{stage.note}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-zinc-900 text-zinc-300">
        <div aria-hidden="true" className="st-strip h-1.5" />
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-8 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-md bg-white text-zinc-900">
              <Shirt size={18} />
            </span>
            <span className="st-display text-2xl font-black uppercase leading-none tracking-wide text-white">
              Subli<span className="text-[#00aeef]">track</span>
            </span>
          </div>

          <p className="text-sm text-zinc-400">
            © {new Date().getFullYear()} CIAGARS Order Tracking System
          </p>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
            <span>
              Developed by <span className="font-semibold text-white">Mackenry Kevin Arceno</span>
            </span>
            <a
              href="https://mackevinry-arceno-portfolio-mkba.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-sky-300 underline-offset-4 hover:underline focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
            >
              Portfolio
              <ArrowUpRight size={14} />
            </a>
            <a
              href="https://github.com/KevinArceno/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-sky-300 underline-offset-4 hover:underline focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
            >
              GitHub
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
