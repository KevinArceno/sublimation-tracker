
"use client";

import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";
import {
  Search,
  Package,
  Shirt,
  Truck,
  CheckCircle2,
  Circle,
  Clock3,
  CalendarDays,
  ShieldCheck,
  ArrowRight,
  Eye,
  EyeOff,
  RotateCcw,
  Sparkles,
  ChevronRight,
  MapPin,
  LockKeyhole,
} from "lucide-react";

import {
  trackOrder,
  type TrackingState,
} from "./actions";

const initialTrackingState: TrackingState = {
  error: "",
  order: null,
};

const stages = [
  { value: "received", label: "Order Received", description: "Your order has been recorded." },
  { value: "designing", label: "Designing", description: "Our team is preparing your design." },
  { value: "for_approval", label: "For Approval", description: "Your design is awaiting approval." },
  { value: "approved", label: "Design Approved", description: "Your design has been approved." },
  { value: "printing", label: "Printing", description: "Your design is being printed." },
  { value: "cutting", label: "Cutting", description: "Printed materials are being cut." },
  { value: "sewing", label: "Sewing", description: "Your garments are being assembled." },
  { value: "quality_check", label: "Quality Check", description: "We're checking the finished items." },
  { value: "ready_for_pickup", label: "Ready for Pickup", description: "Your order is ready for collection." },
  { value: "completed", label: "Completed", description: "Your order has been completed." },
];

function formatDate(value: string | null) {
  if (!value) return "Not yet scheduled";

  const date = new Date(`${value.slice(0, 10)}T12:00:00Z`);

  if (Number.isNaN(date.getTime())) return "Not available";

  return date.toLocaleDateString("en-PH", {
    timeZone: "UTC",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

function formatTimestamp(value: string) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "Not available";

  return date.toLocaleString("en-PH", {
    timeZone: "Asia/Manila",
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

function TrackingButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="group flex w-full items-center justify-center gap-3 rounded-xl bg-blue-700 px-6 py-4 text-sm font-bold text-white shadow-lg shadow-blue-700/20 transition-all hover:-translate-y-0.5 hover:bg-blue-800 disabled:cursor-wait disabled:opacity-70"
    >
      {pending ? (
        <>
          <RotateCcw size={19} className="animate-spin" />
          Checking your order...
        </>
      ) : (
        <>
          <Search size={19} />
          Track My Order
          <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
        </>
      )}
    </button>
  );
}

export default function Home() {
  const [state, formAction] = useActionState(
    trackOrder,
    initialTrackingState
  );

  const [showCode, setShowCode] = useState(false);

  const order = state.order;
  const isCancelled = order?.status === "cancelled";
  const isCompleted = order?.status === "completed";
  const isReady = order?.status === "ready_for_pickup";

  const currentIndex = order
    ? stages.findIndex((stage) => stage.value === order.status)
    : -1;

  const currentStage = stages[currentIndex];

  const progress =
    currentIndex >= 0
      ? Math.round(((currentIndex + 1) / stages.length) * 100)
      : 0;

  const history = order
    ? [...order.history].sort(
        (a, b) =>
          new Date(b.created_at).getTime() -
          new Date(a.created_at).getTime()
      )
    : [];

  return (
    <main className="min-h-screen bg-[#f4f7fc] text-slate-900">

      {/* NAVIGATION */}
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-700 text-white shadow-md shadow-blue-700/20">
              <Shirt size={23} strokeWidth={2.3} />
            </div>

            <div>
              <h1 className="text-lg font-black tracking-tight text-slate-900">
                SUBLI<span className="text-blue-700">TRACK</span>
              </h1>
              <p className="text-[11px] font-medium tracking-wide text-slate-500">
                SUBLIMATION ORDER TRACKING
              </p>
            </div>
          </div>

          <div className="hidden items-center gap-2 rounded-full bg-green-50 px-4 py-2 text-xs font-semibold text-green-700 sm:flex">
            <span className="h-2 w-2 rounded-full bg-green-500" />
            Online Order Tracking
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#0f2450]">
        <div className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full bg-blue-500/15 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 left-1/4 h-56 w-56 rounded-full bg-cyan-400/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 md:grid-cols-2 md:py-20">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-400/10 px-4 py-2 text-xs font-semibold text-blue-200">
              <Sparkles size={14} />
              SIMPLE • FAST • RELIABLE
            </div>

            <h2 className="max-w-xl text-4xl font-black leading-tight tracking-tight text-white sm:text-5xl">
              Your order.
              <br />
              Every step of the
              <span className="text-blue-400"> way.</span>
            </h2>

            <p className="mt-5 max-w-lg text-base leading-8 text-slate-300">
              Stay updated on your custom sublimation orders,
              from design and printing to sewing and pickup.
              Track your production progress anytime.
            </p>

            <div className="mt-8 flex flex-wrap gap-5 text-sm text-slate-300">
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-blue-400" />
                Production Updates
              </span>
              <span className="flex items-center gap-2">
                <ShieldCheck size={17} className="text-blue-400" />
                Private Tracking
              </span>
            </div>
          </div>

          {/* HERO ILLUSTRATION */}
          <div className="hidden justify-center md:flex">
            <div className="relative flex h-72 w-72 items-center justify-center rounded-[3rem] border border-white/10 bg-white/5 shadow-2xl backdrop-blur-sm">
              <div className="absolute -left-8 top-10 rounded-xl border border-white/10 bg-white/15 p-4 text-white shadow-xl backdrop-blur-md">
                <CheckCircle2 size={27} className="text-green-400" />
              </div>

              <Shirt
                size={155}
                strokeWidth={1.2}
                className="text-blue-200"
              />

              <div className="absolute -bottom-5 right-0 flex items-center gap-3 rounded-2xl bg-white p-4 shadow-2xl">
                <div className="rounded-lg bg-green-100 p-2 text-green-700">
                  <Package size={23} />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900">
                    Order Tracking
                  </p>
                  <p className="text-xs text-green-600">
                    Stay updated
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRACKING FORM */}
      <section className="relative z-10 mx-auto -mt-7 max-w-4xl px-4">
        <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-xl shadow-slate-200/80 sm:p-9">
          <div className="mb-7 flex items-start gap-4">
            <div className="rounded-2xl bg-blue-50 p-3 text-blue-700">
              <Search size={25} />
            </div>
            <div>
              <h3 className="text-xl font-extrabold text-slate-900">
                Track Your Order
              </h3>
              <p className="mt-1 text-sm leading-6 text-slate-500">
                Enter your order details below to check your
                latest production status.
              </p>
            </div>
          </div>

          <form action={formAction} className="space-y-5">
            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label
                  htmlFor="order_number"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Order Number
                </label>
                <div className="relative">
                  <Package
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    id="order_number"
                    name="order_number"
                    type="text"
                    required
                    maxLength={50}
                    autoComplete="off"
                    placeholder="SUB-XXXXXXXXXXXXXXXX"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 py-4 pl-12 pr-4 text-sm font-medium text-slate-900 outline-none transition focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-100"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="tracking_code"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Private Tracking Code
                </label>
                <div className="relative">
                  <LockKeyhole
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    id="tracking_code"
                    name="tracking_code"
                    type={showCode ? "text" : "password"}
                    required
                    maxLength={100}
                    autoComplete="off"
                    spellCheck={false}
                    placeholder="Enter your tracking code"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 py-4 pl-12 pr-12 text-sm font-medium text-slate-900 outline-none transition focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-100"
                  />
                  <button
                    type="button"
                    onClick={() => setShowCode(!showCode)}
                    aria-label={showCode ? "Hide tracking code" : "Show tracking code"}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-blue-700"
                  >
                    {showCode ? <EyeOff size={19} /> : <Eye size={19} />}
                  </button>
                </div>
              </div>
            </div>

            <TrackingButton />
          </form>

          {state.error && (
            <div
              role="alert"
              className="mt-5 rounded-xl border border-red-200 bg-red-50 px-5 py-4 text-sm font-medium text-red-700"
            >
              {state.error}
            </div>
          )}

          <div className="mt-6 flex items-center justify-center gap-2 border-t border-slate-100 pt-5 text-center text-xs text-slate-400">
            <ShieldCheck size={16} />
            Your tracking code is private and required to view order details.
          </div>
        </div>
      </section>

      {/* ORDER RESULTS */}
      {order && (
        <section className="mx-auto max-w-4xl space-y-6 px-4 pb-12 pt-8">

          {/* ORDER CARD */}
          <div className="overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 p-6 sm:p-8">
              <div>
                <p className="mb-1 text-xs font-bold uppercase tracking-widest text-slate-400">
                  Order Reference
                </p>
                <h3 className="break-all text-xl font-black text-slate-900">
                  {order.order_number}
                </h3>
              </div>

              <span
                className={
                  "inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold " +
                  (isCancelled
                    ? "bg-red-100 text-red-700"
                    : isCompleted || isReady
                      ? "bg-green-100 text-green-700"
                      : "bg-blue-100 text-blue-700")
                }
              >
                {isCompleted || isReady ? (
                  <CheckCircle2 size={17} />
                ) : isCancelled ? (
                  <Circle size={17} />
                ) : (
                  <Clock3 size={17} />
                )}
                {isCancelled
                  ? "Cancelled"
                  : currentStage?.label ?? order.status}
              </span>
            </div>

            <div className="grid gap-6 p-6 sm:grid-cols-2 sm:p-8">
              <div className="flex gap-3">
                <div className="rounded-xl bg-blue-50 p-3 text-blue-700 self-start">
                  <CalendarDays size={21} />
                </div>
                <div>
                  <p className="text-xs text-slate-500">
                    Date Ordered
                  </p>
                  <p className="mt-1 font-bold text-slate-900">
                    {formatDate(order.order_date)}
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="rounded-xl bg-blue-50 p-3 text-blue-700 self-start">
                  <Clock3 size={21} />
                </div>
                <div>
                  <p className="text-xs text-slate-500">
                    Estimated Completion
                  </p>
                  <p className="mt-1 font-bold text-slate-900">
                    {formatDate(order.due_date)}
                  </p>
                </div>
              </div>
            </div>

            <div className="mx-6 border-t border-slate-100 sm:mx-8" />

            <div className="p-6 sm:p-8">
              <h4 className="mb-4 font-bold text-slate-900">
                Ordered Products
              </h4>

              <div className="space-y-3">
                {order.items.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between gap-4 rounded-xl bg-slate-50 p-4"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="rounded-lg bg-white p-3 text-blue-700 shadow-sm">
                        <Shirt size={21} />
                      </div>

                      <div>
                        <p className="font-bold text-slate-900">
                          {item.product_name}
                        </p>
                        <p className="text-xs text-slate-500">
                          Size: {item.size || "Not specified"}
                        </p>
                      </div>
                    </div>

                    <span className="shrink-0 rounded-lg bg-white px-3 py-2 text-sm font-bold text-slate-700">
                      {item.quantity} pcs
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* PROGRESS CARD */}
          <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-xl font-extrabold text-slate-900">
                  Production Progress
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Follow each stage of your order.
                </p>
              </div>
              {!isCancelled && (
                <span className="rounded-xl bg-blue-50 px-4 py-2 text-lg font-black text-blue-700">
                  {progress}%
                </span>
              )}
            </div>

            {isCancelled ? (
              <div className="mt-6 rounded-xl border border-red-100 bg-red-50 p-5 text-sm text-red-700">
                This order has been cancelled. Please contact the shop for assistance.
              </div>
            ) : (
              <>
                <div
                  className="mt-6 h-3 overflow-hidden rounded-full bg-slate-100"
                  role="progressbar"
                  aria-label="Production stage progress"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={progress}
                >
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-blue-700 to-cyan-500 transition-all duration-700"
                    style={{ width: `${progress}%` }}
                  />
                </div>

                <p className="mt-2 text-xs text-slate-400">
                  Based on production stages completed
                </p>

                <div className="mt-9 grid gap-3 sm:grid-cols-2">
                  {stages.map((stage, index) => {
                    const done = index < currentIndex;
                    const current = index === currentIndex;

                    return (
                      <div
                        key={stage.value}
                        className={
                          "flex items-start gap-3 rounded-xl border p-4 " +
                          (current
                            ? "border-blue-200 bg-blue-50"
                            : done
                              ? "border-green-100 bg-green-50/60"
                              : "border-slate-100 bg-slate-50")
                        }
                      >
                        <div
                          className={
                            "flex h-9 w-9 shrink-0 items-center justify-center rounded-full " +
                            (done
                              ? "bg-green-600 text-white"
                              : current
                                ? "bg-blue-700 text-white"
                                : "bg-slate-200 text-slate-400")
                          }
                        >
                          {done ? (
                            <CheckCircle2 size={20} />
                          ) : current ? (
                            <Clock3 size={19} />
                          ) : (
                            <Circle size={17} />
                          )}
                        </div>

                        <div className="min-w-0">
                          <p
                            className={
                              "text-sm font-bold " +
                              (current
                                ? "text-blue-800"
                                : done
                                  ? "text-green-800"
                                  : "text-slate-400")
                            }
                          >
                            {stage.label}
                          </p>

                          <p className="mt-1 text-xs leading-5 text-slate-500">
                            {stage.description}
                          </p>

                          {current && (
                            <span className="mt-2 inline-block rounded-full bg-blue-700 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-white">
                              Current Stage
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </>
            )}
          </div>

          {/* PRODUCTION HISTORY */}
          <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-blue-50 p-3 text-blue-700">
                <Clock3 size={23} />
              </div>

              <div>
                <h3 className="text-xl font-extrabold text-slate-900">
                  Order Timeline
                </h3>
                <p className="text-sm text-slate-500">
                  Recent production updates
                </p>
              </div>
            </div>

            <div className="mt-8">
              {history.length === 0 ? (
                <p className="text-sm text-slate-500">
                  No production updates have been recorded yet.
                </p>
              ) : (
                <ol className="space-y-0">
                  {history.map((entry, index) => {
                    const label =
                      stages.find(
                        (stage) => stage.value === entry.status
                      )?.label ??
                      (entry.status === "cancelled"
                        ? "Cancelled"
                        : entry.status);

                    return (
                      <li key={`${entry.status}-${entry.created_at}-${index}`} className="relative flex gap-4 pb-8 last:pb-0">
                        {index !== history.length - 1 && (
                          <div className="absolute bottom-0 left-[17px] top-9 w-0.5 bg-slate-200" />
                        )}

                        <div
                          className={
                            "relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full " +
                            (index === 0
                              ? "bg-blue-700 text-white"
                              : "bg-green-100 text-green-700")
                          }
                        >
                          <CheckCircle2 size={19} />
                        </div>

                        <div className="flex-1 pt-1">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <p className="font-bold text-slate-900">
                              {label}
                            </p>

                            {index === 0 && (
                              <span className="rounded-full bg-blue-50 px-3 py-1 text-[10px] font-bold uppercase text-blue-700">
                                Latest Update
                              </span>
                            )}
                          </div>

                          <p className="mt-1 text-xs text-slate-500">
                            {formatTimestamp(entry.created_at)}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              )}
            </div>
          </div>

          {/* STATUS MESSAGE */}
          {(isCompleted || isReady) && (
            <div className="flex items-start gap-4 rounded-2xl border border-green-200 bg-green-50 p-6 text-green-800">
              <CheckCircle2 size={28} className="shrink-0" />

              <div>
                <p className="font-extrabold">
                  {isReady
                    ? "Your order is ready for pickup!"
                    : "Your order is completed!"}
                </p>

                <p className="mt-1 text-sm leading-6 text-green-700">
                  {isReady
                    ? "Please coordinate with the shop for collection."
                    : "Thank you for choosing our sublimation services."}
                </p>
              </div>
            </div>
          )}
        </section>
      )}

      {/* FOOTER */}
      <footer className="mt-16 border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-center sm:flex-row sm:text-left">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-800">
            <Shirt size={19} className="text-blue-700" />
            SUBLITRACK
          </div>

          <p className="text-xs text-slate-400">
            © {new Date().getFullYear()} Sublimation Order Tracking System
          </p>

          <span className="flex items-center gap-1 text-xs text-slate-500">
            <ShieldCheck size={15} className="text-green-600" />
            Private Order Tracking
          </span>
        </div>
      </footer>
    </main>
  );
}
