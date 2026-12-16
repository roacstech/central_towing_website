"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import {
  ArrowRight, BatteryCharging, Bike, Car, Check, KeyRound,
  LifeBuoy, Loader2, LocateFixed, PhoneCall, Truck, X,
} from "lucide-react";
import { CENTRAL_TOWING_INFO, SERVICES_LIST } from "@/data/centralTowingContent";

// Pages that already have a full form
const HIDDEN_ON = ["/contact"];
const AUTO_POPUP_KEY = "central_towing_booking_popup_shown";
const AUTO_POPUP_DELAY_MS = 7000;

const SERVICES = [
  { title: "Light-Duty Towing", icon: Car },
  { title: "Medium-Duty Towing", icon: Truck },
  { title: "Accident Recovery & Winch-Outs", icon: LifeBuoy },
  { title: "Jump-Starts & Tire Changes", icon: BatteryCharging },
  { title: "Lockouts & Fuel Delivery", icon: KeyRound },
  { title: "Motorcycle Towing", icon: Bike },
];

const EMPTY = { name: "", phone: "", location: "", service: SERVICES[0].title, website: "" };

const FOCUS = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F95E17]";
const FIELD = "block rounded-2xl border border-slate-200 bg-white px-4 pb-2.5 pt-2 transition focus-within:border-[#1C272B] focus-within:ring-4 focus-within:ring-[#1C272B]/10";
const LABEL = "block text-xs font-semibold text-slate-500";
const INPUT = "w-full bg-transparent text-[16px] text-[#1C272B] placeholder:text-slate-300 focus:outline-none";

function formatPhone(value: string) {
  const d = value.replace(/\D/g, "").replace(/^1/, "").slice(0, 10);
  if (d.length < 4) return d;
  if (d.length < 7) return `(${d.slice(0, 3)}) ${d.slice(3)}`;
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`;
}

export function QuickActionForm() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "success">("idle");
  const [error, setError] = useState("");
  const [locating, setLocating] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const closeRef = useRef<HTMLButtonElement>(null);

  const set = (key: keyof typeof EMPTY, value: string) => setForm((f) => ({ ...f, [key]: value }));

  const markPopupHandled = () => {
    try {
      sessionStorage.setItem(AUTO_POPUP_KEY, "1");
    } catch {
      // ignore storage errors
    }
  };

  const openPanel = () => {
    markPopupHandled();
    // On a service page, preselect that service
    const current = SERVICES_LIST.find((s) => pathname === `/services/${s.slug}`);
    if (current && SERVICES.some((s) => s.title === current.title)) set("service", current.title);
    setOpen(true);
  };

  const closePanel = () => {
    markPopupHandled();
    setOpen(false);
  };

  useEffect(() => {
    if (HIDDEN_ON.includes(pathname)) return;
    try {
      if (sessionStorage.getItem(AUTO_POPUP_KEY) === "1") return;
    } catch {
      // ignore storage errors
    }

    const timer = setTimeout(() => {
      markPopupHandled();
      const current = SERVICES_LIST.find((s) => pathname === `/services/${s.slug}`);
      if (current && SERVICES.some((s) => s.title === current.title)) {
        setForm((f) => ({ ...f, service: current.title }));
      }
      setOpen(true);
    }, AUTO_POPUP_DELAY_MS);

    return () => clearTimeout(timer);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const opener = document.activeElement as HTMLElement | null;
    const prev = document.body.style.overflow;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    const t = setTimeout(() => closeRef.current?.focus(), 100);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      clearTimeout(t);
      opener?.focus();
    };
  }, [open]);

  useEffect(() => setOpen(false), [pathname]);

  if (HIDDEN_ON.includes(pathname)) return null;

  const locate = () => {
    if (!navigator.geolocation) return setError("Location isn’t available. Please type your address.");
    setLocating(true);
    setError("");
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        set("location", `${coords.latitude.toFixed(5)}, ${coords.longitude.toFixed(5)} (shared from phone)`);
        setLocating(false);
      },
      () => {
        setError("We couldn’t get your location. Please type your address.");
        setLocating(false);
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!form.name.trim()) return setError("Please enter your name.");
    if (form.phone.replace(/\D/g, "").length < 10) return setError("Enter a 10-digit number we can call back.");
    if (!form.location.trim()) return setError("Tell us where you are.");

    setStatus("sending");
    try {
      const res = await fetch("/api/contact/quick-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, page: pathname }),
      });
      if (!res.ok) throw new Error();
      setStatus("success");
    } catch {
      setStatus("idle");
      setError(`Your request didn’t send. Please call ${CENTRAL_TOWING_INFO.phoneDisplay}.`);
    }
  };

  const reset = () => {
    setForm(EMPTY);
    setStatus("idle");
    setError("");
  };

  return (
    <>
      {/* Launcher */}
      <button
        type="button"
        onClick={openPanel}
        aria-haspopup="dialog"
        aria-label="Request a tow"
        className={`group fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-4 z-40 flex items-center gap-3 rounded-full bg-[#1C272B] p-1.5 text-white shadow-[0_18px_36px_-12px_rgba(28,39,43,0.6)] transition-all duration-300 hover:-translate-y-1 md:pl-5 ${FOCUS} ${open ? "invisible opacity-0" : ""}`}
      >
        <span className="hidden text-sm font-semibold md:inline">Request a tow</span>
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F95E17] md:h-10 md:w-10">
          <Truck className="h-5 w-5 transition-transform group-hover:translate-x-0.5" />
        </span>
      </button>

      {/* Backdrop + Compact Popover Expanding From Bottom-Right Button (Zero Scroll) */}
      <div
        onClick={closePanel}
        aria-hidden="true"
        className={`fixed inset-0 z-40 cursor-pointer bg-[#141C20]/35 backdrop-blur-[2px] transition-opacity duration-300 ${open ? "visible opacity-100" : "invisible opacity-0 pointer-events-none"}`}
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Request a tow"
        className={`fixed bottom-5 right-4 left-4 z-50 sm:left-auto sm:right-5 sm:w-[410px] origin-bottom-right rounded-2xl border border-slate-200 bg-white shadow-[0_24px_60px_-15px_rgba(15,23,42,0.35)] transition-all duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
          open
            ? "visible scale-100 translate-y-0 opacity-100"
            : "invisible scale-[0.2] translate-y-6 opacity-0 pointer-events-none"
        }`}
      >
        {/* Compact Header */}
        <div className="relative flex items-center justify-between rounded-t-2xl bg-gradient-to-r from-[#141C20] to-[#1C2A3B] px-5 py-3.5 text-white">
          <div>
            <div className="flex items-center gap-2 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-slate-300">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F95E17]" />
              <span>24/7 Live Dispatch</span>
            </div>
            <h2 className="mt-0.5 font-heading text-lg font-bold tracking-tight">Request a Tow</h2>
          </div>
          <button ref={closeRef} type="button" onClick={closePanel} aria-label="Close" className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition hover:rotate-90 hover:bg-[#F95E17] ${FOCUS}`}>
            <X className="h-4 w-4" />
          </button>
        </div>

        {status === "success" ? (
          <div aria-live="polite" className="flex flex-col items-center justify-center p-7 text-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#1C272B] text-white">
              <Check className="h-6 w-6" />
            </span>
            <h3 className="mt-4 font-heading text-xl font-bold text-[#1C272B]">Request received</h3>
            <p className="mt-1.5 text-sm text-slate-600">Dispatch will call {form.phone} shortly.</p>
            <button type="button" onClick={reset} className={`mt-5 cursor-pointer text-sm font-semibold text-[#F95E17] underline underline-offset-4 ${FOCUS}`}>Send another request</button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="space-y-3 p-4 sm:p-5">
            <fieldset>
              <legend className="mb-1.5 text-[11px] font-bold uppercase tracking-[0.08em] text-slate-500">Select Service</legend>
              <div className="grid grid-cols-2 gap-1.5">
                {SERVICES.map(({ title, icon: Icon }) => {
                  const on = form.service === title;
                  return (
                    <button key={title} type="button" aria-pressed={on} onClick={() => set("service", title)} className={`flex cursor-pointer items-center gap-2 rounded-xl border px-2.5 py-2 text-left text-[11.5px] font-semibold leading-tight transition-all duration-200 active:scale-95 ${FOCUS} ${on ? "border-[#F95E17] bg-[#1C2A3B] text-white shadow-sm" : "border-slate-200 bg-[#F8FAFC] text-slate-700 hover:border-slate-300 hover:bg-white"}`}>
                      <Icon className={`h-3.5 w-3.5 shrink-0 ${on ? "text-[#F95E17]" : "text-slate-500"}`} />
                      <span className="line-clamp-1">{title}</span>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <div className="grid grid-cols-2 gap-2.5">
              <label className={FIELD}>
                <span className={LABEL}>Your name</span>
                <input autoComplete="name" value={form.name} onChange={(e) => set("name", e.target.value)} placeholder="Jane Smith" className={INPUT} />
              </label>
              <label className={FIELD}>
                <span className={LABEL}>Phone number</span>
                <input type="tel" autoComplete="tel" value={form.phone} onChange={(e) => set("phone", formatPhone(e.target.value))} placeholder="(320) 555-0123" className={INPUT} />
              </label>
            </div>

            <div className={`${FIELD} flex items-center gap-2.5`}>
              <label className="min-w-0 flex-1">
                <span className={LABEL}>Where are you?</span>
                <input value={form.location} onChange={(e) => set("location", e.target.value)} placeholder="Street or landmark" className={INPUT} />
              </label>
              <button type="button" onClick={locate} disabled={locating} aria-label="Use my location" title="Use my location" className={`flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg bg-[#1C272B] text-white transition hover:bg-[#F95E17] ${FOCUS}`}>
                {locating ? <Loader2 className="h-4 w-4 animate-spin" /> : <LocateFixed className="h-4 w-4" />}
              </button>
            </div>

            {/* honeypot */}
            <input tabIndex={-1} autoComplete="off" aria-hidden="true" value={form.website} onChange={(e) => set("website", e.target.value)} className="absolute left-[-9999px] opacity-0" />

            {error && <p role="alert" className="rounded-xl bg-red-50 px-3 py-2 text-xs text-red-700">{error}</p>}

            <button type="submit" disabled={status === "sending"} className={`btn-inter group flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#F95E17] py-3 text-[14px] font-semibold text-white shadow-[0_10px_20px_-8px_rgba(249,94,23,0.5)] transition-all hover:bg-[#DF4C09] disabled:cursor-wait disabled:opacity-70 ${FOCUS}`}>
              {status === "sending" ? "Sending…" : "Send request"}
              {status === "sending" ? <Loader2 className="h-4 w-4 animate-spin" /> : <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />}
            </button>

            <a href={CENTRAL_TOWING_INFO.phoneHref} className={`flex cursor-pointer items-center justify-center gap-2 pt-1 text-[12.5px] font-semibold text-slate-600 transition hover:text-[#F95E17] ${FOCUS}`}>
              <PhoneCall className="h-3.5 w-3.5 text-[#F95E17]" />
              <span>Or call 24/7: {CENTRAL_TOWING_INFO.phoneDisplay}</span>
            </a>
          </form>
        )}
      </aside>
    </>
  );
}