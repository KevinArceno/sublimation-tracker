import {
  CheckCircle2,
  ClipboardCheck,
  PackageCheck,
  ShieldCheck,
  Shirt,
  Sparkles,
} from "lucide-react";

import TrackingExperience from "./tracking-experience";

const highlights = [
  "Live production status",
  "Just your order number",
  "Pickup-ready notifications",
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#f5f7fb] text-slate-950">
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-950 text-white shadow-sm">
              <Shirt size={21} strokeWidth={2.2} />
            </div>
            <div className="leading-none">
              <p className="text-[15px] font-black tracking-[-0.03em] text-slate-950">
                SUBLI<span className="text-blue-600">TRACK</span>
              </p>
              <p className="mt-1 text-[9px] font-bold uppercase tracking-[0.18em] text-slate-400">
                CIAGARS tracking portal
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-2 text-[11px] font-bold text-emerald-700 sm:px-4">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-50" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span className="hidden sm:inline">CIAGARS Tracking system</span>
            <span className="sm:hidden">Online</span>
          </div>
        </div>
      </header>

      <section className="subli-hero relative isolate overflow-hidden bg-slate-950">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_20%,rgba(37,99,235,0.28),transparent_30%),radial-gradient(circle_at_85%_70%,rgba(14,165,233,0.18),transparent_28%)]" />
        <div className="subli-grid absolute inset-0 -z-10 opacity-30" />

        <div className="mx-auto grid max-w-7xl gap-12 px-4 pb-24 pt-14 sm:px-6 sm:pb-28 sm:pt-20 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:px-8 lg:pb-32 lg:pt-24">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.07] px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.14em] text-blue-100 shadow-sm backdrop-blur">
              <Sparkles size={14} className="text-blue-300" />
              Production visibility made simple
            </div>

            <h1 className="mt-6 max-w-3xl text-4xl font-black leading-[1.04] tracking-[-0.045em] text-white sm:text-5xl lg:text-6xl">
              Track every stage.
              <span className="block text-blue-400">Stay ready for pickup.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
              See where your sublimation order is in production—from design and approval to printing, sewing, quality checking, and completion.
            </p>

            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
              {highlights.map((highlight) => (
                <span key={highlight} className="flex items-center gap-2 text-sm font-semibold text-slate-300">
                  <CheckCircle2 size={17} className="text-blue-400" />
                  {highlight}
                </span>
              ))}
            </div>
          </div>

          <div className="relative mx-auto hidden w-full max-w-lg lg:block">
            <div className="absolute -inset-5 -z-10 rounded-[2.25rem] bg-blue-500/10 blur-2xl" />
            <div className="rounded-[2rem] border border-white/10 bg-white/[0.07] p-4 shadow-2xl shadow-black/30 backdrop-blur-xl">
              <div className="rounded-[1.5rem] bg-white p-5 shadow-xl">
                <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-5">
                  <div>
                    <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-slate-400">Production overview</p>
                    <p className="mt-1 text-base font-extrabold tracking-tight text-slate-950">A clearer order journey</p>
                  </div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <ClipboardCheck size={21} />
                  </div>
                </div>

                <div className="mt-5 space-y-3">
                  <div className="flex items-center gap-3 rounded-xl bg-emerald-50 px-4 py-3.5">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-600 text-white">
                      <CheckCircle2 size={17} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-extrabold text-emerald-900">Design approved</p>
                      <p className="mt-0.5 text-[11px] text-emerald-700">Completed stage</p>
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-wide text-emerald-700">Done</span>
                  </div>

                  <div className="flex items-center gap-3 rounded-xl border border-blue-200 bg-blue-50 px-4 py-3.5 shadow-sm shadow-blue-100">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-white">
                      <Shirt size={16} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-extrabold text-blue-950">Printing</p>
                      <p className="mt-0.5 text-[11px] text-blue-700">Current production stage</p>
                    </div>
                    <span className="rounded-full bg-blue-600 px-2.5 py-1 text-[9px] font-black uppercase tracking-wide text-white">Live</span>
                  </div>

                  <div className="flex items-center gap-3 rounded-xl bg-slate-50 px-4 py-3.5">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-200 text-slate-500">
                      <PackageCheck size={17} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-extrabold text-slate-700">Ready for pickup</p>
                      <p className="mt-0.5 text-[11px] text-slate-500">Upcoming stage</p>
                    </div>
                  </div>
                </div>

                <div className="mt-5 rounded-xl bg-slate-950 p-4 text-white">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span>Overall progress</span>
                    <span className="text-blue-300">50%</span>
                  </div>
                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
                    <div className="h-full w-1/2 rounded-full bg-blue-500" />
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-5 -left-6 flex items-center gap-3 rounded-2xl border border-white/70 bg-white px-4 py-3 shadow-xl">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <ShieldCheck size={19} />
              </div>
              <div>
                <p className="text-[11px] font-extrabold text-slate-900">One-step tracking</p>
                <p className="text-[10px] text-slate-500">Only your order number needed</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="relative z-10 -mt-14 sm:-mt-16">
        <TrackingExperience />
      </div>

      <section className="mx-auto max-w-7xl px-4 pb-8 pt-16 sm:px-6 lg:px-8">
        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <ClipboardCheck size={20} />
            </div>
            <h2 className="mt-4 text-sm font-extrabold text-slate-950">Clear production stages</h2>
            <p className="mt-2 text-sm leading-6 text-slate-500">Know exactly whether your order is in design, printing, sewing, quality check, or ready for pickup.</p>
          </div>
          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
              <Shirt size={20} />
            </div>
            <h2 className="mt-4 text-sm font-extrabold text-slate-950">Order details in one place</h2>
            <p className="mt-2 text-sm leading-6 text-slate-500">Review your ordered products, sizes, quantities, target completion date, and latest production activity.</p>
          </div>
          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <ShieldCheck size={20} />
            </div>
            <h2 className="mt-4 text-sm font-extrabold text-slate-950">Simple order lookup</h2>
            <p className="mt-2 text-sm leading-6 text-slate-500">Simply enter your order number to view the latest production status. No separate tracking code is needed.</p>
          </div>
        </div>
      </section>

      <footer className="mt-12 border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-7 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <div className="flex items-center gap-2.5 text-sm font-black tracking-tight text-slate-900">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-950 text-white">
              <Shirt size={16} />
            </span>
            SUBLI<span className="-ml-2.5 text-blue-600">TRACK</span>
          </div>
          <p className="text-xs text-slate-400">© {new Date().getFullYear()} CIAGARS Order Tracking System</p>
          <div className="flex flex-col items-center gap-1 text-xs text-slate-500 sm:items-end">
            <span className="font-semibold text-slate-700">
              Developed by Mackenry Kevin Arceno
            </span>
            <a
              href="https://mackevinry-arceno-portfolio-mkba.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-blue-600 underline-offset-4 transition hover:text-blue-700 hover:underline focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              PORTFOLIO
            </a>
          </div>
          <div className="flex flex-col items-center gap-1 text-xs text-slate-500 sm:items-end">
            <a
              href="https://github.com/KevinArceno/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-blue-600 underline-offset-4 transition hover:text-blue-700 hover:underline focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              Github 👈
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
