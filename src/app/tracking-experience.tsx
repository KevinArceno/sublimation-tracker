"use client";

import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";
import {
  AlertTriangle,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Circle,
  Clock3,
  Eye,
  EyeOff,
  Hash,
  Layers3,
  LockKeyhole,
  PackageCheck,
  RotateCcw,
  Search,
  ShieldCheck,
  Shirt,
} from "lucide-react";

import { trackOrder, type TrackingState } from "./actions";

const initialTrackingState: TrackingState = {
  error: "",
  order: null,
};

const stages = [
  { value: "received", label: "Order Received", description: "Your order has been recorded." },
  { value: "designing", label: "Designing", description: "The design is being prepared for your order." },
  { value: "for_approval", label: "For Approval", description: "The design is waiting for approval." },
  { value: "approved", label: "Design Approved", description: "The design has been approved for production." },
  { value: "printing", label: "Printing", description: "Your design is being printed on production material." },
  { value: "cutting", label: "Cutting", description: "Printed materials are being prepared for assembly." },
  { value: "sewing", label: "Sewing", description: "Your garments are being assembled." },
  { value: "quality_check", label: "Quality Check", description: "Finished items are being checked before release." },
  { value: "ready_for_pickup", label: "Ready for Pickup", description: "Your order is finished and ready for collection." },
  { value: "completed", label: "Completed", description: "Your order has been completed." },
] as const;

function formatDate(value: string | null) {
  if (!value) return "Not yet scheduled";

  const date = new Date(`${value.slice(0, 10)}T12:00:00Z`);
  if (Number.isNaN(date.getTime())) return "Not available";

  return date.toLocaleDateString("en-PH", {
    timeZone: "UTC",
    month: "short",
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

function statusLabel(status: string) {
  if (status === "cancelled") return "Cancelled";
  return stages.find((stage) => stage.value === status)?.label ?? status.replaceAll("_", " ");
}

function TrackingButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="group inline-flex min-h-14 w-full items-center justify-center gap-2.5 rounded-xl bg-blue-600 px-5 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-200 disabled:cursor-wait disabled:opacity-70 md:w-auto md:min-w-52"
    >
      {pending ? (
        <>
          <RotateCcw size={18} className="animate-spin" />
          Checking order…
        </>
      ) : (
        <>
          <Search size={18} />
          Track order
          <ArrowRight size={17} className="transition-transform group-hover:translate-x-0.5" />
        </>
      )}
    </button>
  );
}

export default function TrackingExperience() {
  const [state, formAction] = useActionState(trackOrder, initialTrackingState);
  const [showCode, setShowCode] = useState(false);

  const order = state.order;
  const isCancelled = order?.status === "cancelled";
  const isCompleted = order?.status === "completed";
  const isReady = order?.status === "ready_for_pickup";
  const currentIndex = order ? stages.findIndex((stage) => stage.value === order.status) : -1;
  const currentStage = currentIndex >= 0 ? stages[currentIndex] : null;
  const nextStage = currentIndex >= 0 && currentIndex < stages.length - 1 ? stages[currentIndex + 1] : null;
  const progress = currentIndex >= 0 ? Math.round(((currentIndex + 1) / stages.length) * 100) : 0;
  const totalUnits = order?.items.reduce((sum, item) => sum + item.quantity, 0) ?? 0;
  const history = order
    ? [...order.history].sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
    : [];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <section className="rounded-[1.75rem] border border-slate-200/70 bg-white p-5 shadow-[0_20px_60px_-25px_rgba(15,23,42,0.30)] sm:p-7 lg:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.14em] text-blue-600">
              <ShieldCheck size={15} />
              Secure order lookup
            </div>
            <h2 className="mt-2 text-2xl font-black tracking-[-0.03em] text-slate-950 sm:text-3xl">Find your production status</h2>
            <p className="mt-2 text-sm leading-6 text-slate-500">Use the order number and private tracking code provided with your order.</p>
          </div>

          <div className="hidden rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs text-slate-500 lg:block">
            <span className="font-bold text-slate-700">Tip:</span> Copy the details exactly as provided by the shop.
          </div>
        </div>

        <form action={formAction} className="mt-7 grid gap-4 md:grid-cols-[1fr_1fr_auto] md:items-end">
          <div>
            <label htmlFor="order_number" className="mb-2 block text-xs font-extrabold text-slate-700">
              Order number
            </label>
            <div className="relative">
              <Hash size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                id="order_number"
                name="order_number"
                type="text"
                required
                maxLength={50}
                autoComplete="off"
                autoCapitalize="characters"
                placeholder="SUB-XXXXXXXXXXXX"
                className="min-h-14 w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-11 pr-4 text-sm font-semibold uppercase tracking-wide text-slate-950 outline-none transition placeholder:normal-case placeholder:tracking-normal placeholder:text-slate-400 hover:border-slate-300 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
              />
            </div>
          </div>

          <div>
            <label htmlFor="tracking_code" className="mb-2 block text-xs font-extrabold text-slate-700">
              Private tracking code
            </label>
            <div className="relative">
              <LockKeyhole size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                id="tracking_code"
                name="tracking_code"
                type={showCode ? "text" : "password"}
                required
                maxLength={100}
                autoComplete="off"
                spellCheck={false}
                placeholder="Enter your tracking code"
                className="min-h-14 w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-11 pr-12 text-sm font-semibold text-slate-950 outline-none transition placeholder:font-normal placeholder:text-slate-400 hover:border-slate-300 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
              />
              <button
                type="button"
                onClick={() => setShowCode((value) => !value)}
                aria-label={showCode ? "Hide tracking code" : "Show tracking code"}
                aria-pressed={showCode}
                className="absolute right-2.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300"
              >
                {showCode ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <TrackingButton />
        </form>

        <div className="mt-4 flex items-center gap-2 text-xs text-slate-400">
          <LockKeyhole size={14} />
          Your tracking code is required before any order details are displayed.
        </div>

        {state.error && (
          <div role="alert" aria-live="polite" className="mt-5 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3.5 text-sm text-red-800">
            <AlertTriangle size={19} className="mt-0.5 shrink-0 text-red-600" />
            <div>
              <p className="font-extrabold">We couldn’t open that order</p>
              <p className="mt-0.5 leading-6 text-red-700">{state.error}</p>
            </div>
          </div>
        )}
      </section>

      {order && (
        <section aria-live="polite" className="scroll-mt-24 space-y-5 pb-2 pt-7 sm:space-y-6 sm:pt-8">
          <div className="overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-sm">
            <div className="relative overflow-hidden bg-slate-950 px-5 py-6 sm:px-7 sm:py-7 lg:px-8">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_20%,rgba(37,99,235,0.24),transparent_28%)]" />
              <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <p className="text-[10px] font-black uppercase tracking-[0.18em] text-blue-300">Order found</p>
                  <p className="mt-1 break-all text-xl font-black tracking-[-0.02em] text-white sm:text-2xl">{order.order_number}</p>
                  <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-300">
                    {isCancelled
                      ? "This order is no longer active. Review the details below and contact the shop if you need assistance."
                      : currentStage?.description ?? "Your order status is available below."}
                  </p>
                </div>

                <span
                  className={
                    "inline-flex w-fit shrink-0 items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-extrabold " +
                    (isCancelled
                      ? "border-red-400/20 bg-red-400/10 text-red-200"
                      : isCompleted || isReady
                        ? "border-emerald-400/20 bg-emerald-400/10 text-emerald-200"
                        : "border-blue-400/20 bg-blue-400/10 text-blue-200")
                  }
                >
                  {isCancelled ? <Circle size={15} /> : isCompleted || isReady ? <CheckCircle2 size={15} /> : <Clock3 size={15} />}
                  {statusLabel(order.status)}
                </span>
              </div>
            </div>

            <div className="grid divide-y divide-slate-100 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
              <SummaryItem icon={<Clock3 size={19} />} label="Current stage" value={statusLabel(order.status)} />
              <SummaryItem icon={<CalendarDays size={19} />} label="Order date" value={formatDate(order.order_date)} />
              <SummaryItem icon={<PackageCheck size={19} />} label="Target completion" value={formatDate(order.due_date)} />
              <SummaryItem icon={<Layers3 size={19} />} label="Order quantity" value={`${totalUnits} ${totalUnits === 1 ? "piece" : "pieces"}`} />
            </div>
          </div>

          <div className="grid gap-5 lg:grid-cols-[minmax(0,1.25fr)_minmax(320px,0.75fr)] lg:gap-6">
            <div className="rounded-[1.75rem] border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.16em] text-slate-400">Production journey</p>
                  <h3 className="mt-1 text-xl font-black tracking-[-0.025em] text-slate-950">Order progress</h3>
                </div>
                {!isCancelled && (
                  <div className="text-right">
                    <p className="text-2xl font-black tracking-tight text-blue-600">{progress}%</p>
                    <p className="text-[10px] font-bold uppercase tracking-wide text-slate-400">Complete</p>
                  </div>
                )}
              </div>

              {isCancelled ? (
                <div className="mt-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
                  <AlertTriangle size={19} className="mt-0.5 shrink-0" />
                  <div>
                    <p className="font-extrabold">Production stopped</p>
                    <p className="mt-1 leading-6 text-red-700">This order has been cancelled. Please coordinate with the shop for assistance.</p>
                  </div>
                </div>
              ) : (
                <>
                  <div className="mt-6 h-2.5 overflow-hidden rounded-full bg-slate-100" role="progressbar" aria-label="Production progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress}>
                    <div className="h-full rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 transition-[width] duration-700" style={{ width: `${progress}%` }} />
                  </div>

                  <ol className="mt-7">
                    {stages.map((stage, index) => {
                      const done = index < currentIndex;
                      const current = index === currentIndex;
                      const upcoming = index > currentIndex;

                      return (
                        <li key={stage.value} aria-current={current ? "step" : undefined} className="relative flex gap-4 pb-5 last:pb-0">
                          {index !== stages.length - 1 && (
                            <div className={"absolute left-[17px] top-9 h-[calc(100%-1rem)] w-px " + (done ? "bg-emerald-300" : "bg-slate-200")} />
                          )}
                          <div
                            className={
                              "relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-4 border-white shadow-sm " +
                              (done
                                ? "bg-emerald-600 text-white"
                                : current
                                  ? "bg-blue-600 text-white ring-4 ring-blue-100"
                                  : "bg-slate-100 text-slate-400")
                            }
                          >
                            {done ? <CheckCircle2 size={18} /> : current ? <Clock3 size={17} /> : <Circle size={14} />}
                          </div>
                          <div className={"min-w-0 flex-1 rounded-xl px-3 py-2.5 -mt-1 " + (current ? "border border-blue-100 bg-blue-50" : "") }>
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <p className={"text-sm font-extrabold " + (current ? "text-blue-950" : done ? "text-slate-800" : "text-slate-500")}>{stage.label}</p>
                              {current && <span className="rounded-full bg-blue-600 px-2 py-1 text-[9px] font-black uppercase tracking-wide text-white">Current</span>}
                              {done && <span className="text-[10px] font-bold uppercase tracking-wide text-emerald-600">Completed</span>}
                            </div>
                            <p className={"mt-1 text-xs leading-5 " + (upcoming ? "text-slate-400" : "text-slate-500")}>{stage.description}</p>
                          </div>
                        </li>
                      );
                    })}
                  </ol>
                </>
              )}
            </div>

            <div className="space-y-5 sm:space-y-6">
              {!isCancelled && (
                <div className="rounded-[1.75rem] bg-blue-600 p-5 text-white shadow-lg shadow-blue-600/15 sm:p-6">
                  <p className="text-[10px] font-black uppercase tracking-[0.16em] text-blue-100">Right now</p>
                  <h3 className="mt-2 text-2xl font-black tracking-[-0.03em]">{currentStage?.label ?? statusLabel(order.status)}</h3>
                  <p className="mt-2 text-sm leading-6 text-blue-100">{currentStage?.description ?? "Your order is currently being processed."}</p>
                  <div className="mt-5 border-t border-white/15 pt-4">
                    <p className="text-[10px] font-black uppercase tracking-[0.14em] text-blue-200">What’s next</p>
                    <p className="mt-1 text-sm font-bold text-white">{nextStage ? nextStage.label : "Order journey complete"}</p>
                  </div>
                </div>
              )}

              <div className="rounded-[1.75rem] border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-[0.16em] text-slate-400">Order contents</p>
                    <h3 className="mt-1 text-lg font-black tracking-tight text-slate-950">Products</h3>
                  </div>
                  <span className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-extrabold text-slate-600">{order.items.length} {order.items.length === 1 ? "item" : "items"}</span>
                </div>

                <div className="mt-5 space-y-3">
                  {order.items.map((item, index) => (
                    <div key={`${item.product_name}-${item.size ?? "na"}-${index}`} className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50 p-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm">
                        <Shirt size={19} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-extrabold text-slate-900">{item.product_name}</p>
                        <p className="mt-0.5 text-xs text-slate-500">Size: {item.size || "Not specified"}</p>
                      </div>
                      <span className="shrink-0 rounded-lg bg-white px-2.5 py-1.5 text-xs font-extrabold text-slate-700 shadow-sm">× {item.quantity}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-[1.75rem] border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-slate-700">
                <Clock3 size={21} />
              </div>
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.16em] text-slate-400">Recorded activity</p>
                <h3 className="mt-0.5 text-lg font-black tracking-tight text-slate-950">Order timeline</h3>
              </div>
            </div>

            {history.length === 0 ? (
              <div className="mt-6 rounded-xl bg-slate-50 p-4 text-sm text-slate-500">No production updates have been recorded yet.</div>
            ) : (
              <ol className="mt-6 grid gap-3 md:grid-cols-2">
                {history.map((entry, index) => (
                  <li key={`${entry.status}-${entry.created_at}-${index}`} className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50 p-4">
                    <div className={"mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full " + (index === 0 ? "bg-blue-600 text-white" : "bg-emerald-100 text-emerald-700")}>
                      <CheckCircle2 size={16} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="text-sm font-extrabold text-slate-900">{statusLabel(entry.status)}</p>
                        {index === 0 && <span className="rounded-full bg-blue-50 px-2 py-1 text-[9px] font-black uppercase tracking-wide text-blue-600">Latest</span>}
                      </div>
                      <p className="mt-1 text-xs text-slate-500">{formatTimestamp(entry.created_at)}</p>
                    </div>
                  </li>
                ))}
              </ol>
            )}
          </div>

          {(isCompleted || isReady) && (
            <div className="flex items-start gap-4 rounded-[1.5rem] border border-emerald-200 bg-emerald-50 p-5 text-emerald-900 sm:p-6">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white">
                <CheckCircle2 size={23} />
              </div>
              <div>
                <p className="text-base font-black">{isReady ? "Your order is ready for pickup." : "Your order is completed."}</p>
                <p className="mt-1 text-sm leading-6 text-emerald-700">{isReady ? "Please coordinate with the shop for collection details." : "Thank you for choosing our sublimation services."}</p>
              </div>
            </div>
          )}
        </section>
      )}
    </div>
  );
}

function SummaryItem({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-start gap-3 px-5 py-5 sm:px-6 lg:px-7">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">{icon}</div>
      <div className="min-w-0">
        <p className="text-[10px] font-black uppercase tracking-[0.12em] text-slate-400">{label}</p>
        <p className="mt-1 text-sm font-extrabold leading-5 text-slate-900">{value}</p>
      </div>
    </div>
  );
}
