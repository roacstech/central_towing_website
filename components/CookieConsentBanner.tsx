"use client";

/**
 * Cookie consent bar (v3): full width, light, minimal.
 * Consent logic, storage key and cookie name are unchanged.
 *
 *  - Full-width bar pinned to the bottom, neutral palette, no heavy color
 *  - Accept all and Reject all have equal size and weight
 *  - "Customize" expands the preferences inside the same bar
 *  - A small confirmation appears after saving, so the choice feels acknowledged
 *  - Re-open from anywhere (for example a footer link):
 *      window.dispatchEvent(new Event("central-towing:open-cookie-settings"))
 *  - Slides in once; reduced motion is respected
 */

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Check, Cookie, SlidersHorizontal } from "lucide-react";

const STORAGE_KEY = "central_towing_cookie_consent";
const OPEN_EVENT = "central-towing:open-cookie-settings";

const FOCUS =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8500C]";

interface CookiePreferences {
  essential: true;
  analytics: boolean;
  updatedAt: string;
}

function saveConsent(prefs: CookiePreferences) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    const maxAge = 60 * 60 * 24 * 180;
    document.cookie = `ct_cookie_consent=${prefs.analytics ? "accepted" : "rejected"}; path=/; max-age=${maxAge}; SameSite=Lax`;
  } catch {
    // ignore storage errors in restricted browsing modes
  }
}

function readConsent(): CookiePreferences | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as CookiePreferences) : null;
  } catch {
    return null;
  }
}

const styles = `
  .cookie-in { animation: cookieIn 0.6s cubic-bezier(0.22, 1, 0.36, 1) 0.3s both; }
  @keyframes cookieIn { from { opacity: 0; transform: translateY(16px); } }
  @media (prefers-reduced-motion: reduce) { .cookie-in { animation: none; } }
`;

export function CookieConsentBanner() {
  const [visible, setVisible] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(true);
  const [saved, setSaved] = useState(false);

  /* First visit: show the bar. Later visits: stay quiet. */
  useEffect(() => {
    try {
      if (!localStorage.getItem(STORAGE_KEY)) setVisible(true);
    } catch {
      setVisible(true);
    }
  }, []);

  /* Let any link on the site re-open the settings */
  useEffect(() => {
    const reopen = () => {
      const current = readConsent();
      if (current) setAnalyticsEnabled(current.analytics);
      setSaved(false);
      setShowSettings(true);
      setVisible(true);
    };
    window.addEventListener(OPEN_EVENT, reopen);
    return () => window.removeEventListener(OPEN_EVENT, reopen);
  }, []);

  /* Confirmation fades away on its own */
  useEffect(() => {
    if (!saved) return;
    const t = window.setTimeout(() => setSaved(false), 3500);
    return () => window.clearTimeout(t);
  }, [saved]);

  const commit = (analytics: boolean) => {
    saveConsent({
      essential: true,
      analytics,
      updatedAt: new Date().toISOString(),
    });
    setAnalyticsEnabled(analytics);
    setShowSettings(false);
    setVisible(false);
    setSaved(true);
  };

  if (!visible) {
    return saved ? (
      <div className="pointer-events-none fixed inset-x-0 bottom-4 z-50 flex justify-center px-4">
        <div
          role="status"
          className="cookie-in pointer-events-auto flex items-center gap-2.5 rounded-full border border-neutral-200 bg-white py-2 pl-2.5 pr-4 text-[13.5px] font-medium text-neutral-800 shadow-[0_12px_32px_-12px_rgba(0,0,0,0.25)]"
        >
          <span className="grid h-5 w-5 place-items-center rounded-full bg-neutral-900 text-white">
            <Check className="h-3 w-3" />
          </span>
          Cookie preferences saved
        </div>
        <style>{styles}</style>
      </div>
    ) : null;
  }

  return (
    <aside
      role="dialog"
      aria-labelledby="cookie-title"
      aria-describedby="cookie-desc"
      className="cookie-in fixed inset-x-0 bottom-0 z-50 border-t border-neutral-200 bg-white/95 shadow-[0_-16px_48px_-24px_rgba(0,0,0,0.25)] backdrop-blur-xl"
    >
      <div className="mx-auto max-w-7xl px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-4 sm:px-6 sm:pt-5">
        {/* Preferences: open inside the same bar */}
        <div
          aria-hidden={!showSettings}
          className={`grid transition-[grid-template-rows,opacity,margin] duration-300 ease-out ${
            showSettings ? "mb-4 grid-rows-[1fr] opacity-100" : "mb-0 grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="overflow-hidden">
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="flex items-center justify-between gap-4 rounded-xl border border-neutral-200 bg-neutral-50 p-4">
                <div>
                  <div className="text-[14px] font-semibold text-neutral-900">Essential</div>
                  <div className="mt-0.5 text-[13px] leading-snug text-neutral-500">
                    Keeps navigation and quote requests working.
                  </div>
                </div>
                <span className="shrink-0 rounded-md border border-neutral-300 px-2.5 py-1 text-xs font-medium text-neutral-600">
                  Always on
                </span>
              </div>

              <div className="flex items-center justify-between gap-4 rounded-xl border border-neutral-200 bg-neutral-50 p-4">
                <div>
                  <div id="analytics-label" className="text-[14px] font-semibold text-neutral-900">
                    Analytics
                  </div>
                  <div className="mt-0.5 text-[13px] leading-snug text-neutral-500">
                    Shows us which pages help and which don&apos;t.
                  </div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={analyticsEnabled}
                  aria-labelledby="analytics-label"
                  tabIndex={showSettings ? 0 : -1}
                  onClick={() => setAnalyticsEnabled((v) => !v)}
                  className={`relative h-6 w-11 shrink-0 rounded-full transition-colors duration-200 ${FOCUS} ${
                    analyticsEnabled ? "bg-neutral-900" : "bg-neutral-300"
                  }`}
                >
                  <span
                    className={`absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform duration-200 ${
                      analyticsEnabled ? "translate-x-5" : "translate-x-0"
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Message and actions */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
          <div className="flex items-start gap-3.5">
            <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-neutral-100 text-neutral-700">
              <Cookie className="h-[18px] w-[18px]" />
            </span>
            <div className="max-w-3xl">
              <h2 id="cookie-title" className="font-heading text-[15px] font-semibold text-neutral-900">
                Cookies on this site
              </h2>
              <p id="cookie-desc" className="mt-1 text-[14px] leading-relaxed text-neutral-600">
                We use essential cookies to keep our dispatch and quote forms working. Optional
                analytics cookies help us improve the site.{" "}
                <Link
                  href="/privacy-policy"
                  className={`font-medium text-neutral-900 underline decoration-neutral-300 underline-offset-4 transition-colors hover:decoration-neutral-900 ${FOCUS}`}
                >
                  Privacy policy
                </Link>
              </p>
            </div>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2.5">
            {showSettings ? (
              <button
                type="button"
                onClick={() => setShowSettings(false)}
                className={`btn-inter cursor-pointer rounded-lg px-3.5 py-2.5 text-[14px] font-medium text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-neutral-900 ${FOCUS}`}
              >
                Back
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setShowSettings(true)}
                className={`btn-inter inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3.5 py-2.5 text-[14px] font-medium text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-neutral-900 ${FOCUS}`}
              >
                <SlidersHorizontal className="h-3.5 w-3.5" />
                Customize
              </button>
            )}

            <button
              type="button"
              onClick={() => commit(false)}
              className={`btn-inter cursor-pointer rounded-lg border border-neutral-300 bg-white px-5 py-2.5 text-[14px] font-semibold text-neutral-900 transition-colors hover:border-neutral-900 ${FOCUS}`}
            >
              Reject all
            </button>

            {showSettings ? (
              <button
                type="button"
                onClick={() => commit(analyticsEnabled)}
                className={`btn-inter cursor-pointer rounded-lg bg-neutral-900 px-5 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-neutral-700 ${FOCUS}`}
              >
                Save choices
              </button>
            ) : (
              <button
                type="button"
                onClick={() => commit(true)}
                className={`btn-inter cursor-pointer rounded-lg bg-neutral-900 px-5 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-neutral-700 ${FOCUS}`}
              >
                Accept all
              </button>
            )}
          </div>
        </div>
      </div>

      <style>{styles}</style>
    </aside>
  );
}