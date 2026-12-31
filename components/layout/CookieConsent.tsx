"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type ConsentChoice = "accepted" | "rejected";

const STORAGE_KEY = "websetu_cookie_consent";

function applyConsent(choice: ConsentChoice) {
  document.documentElement.dataset.cookieConsent = choice;
  window.dispatchEvent(
    new CustomEvent("websetu:cookie-consent", { detail: choice }),
  );
}

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "accepted" || saved === "rejected") {
        applyConsent(saved);
        return;
      }
    } catch {
      // localStorage can be unavailable (private mode / blocked storage).
    }

    const timer = window.setTimeout(() => setVisible(true), 900);
    return () => window.clearTimeout(timer);
  }, []);

  const handleChoice = (choice: ConsentChoice) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, choice);
    } catch {
      // Still hide the banner for this visit if storage is blocked.
    }
    applyConsent(choice);
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      className="cookie-consent fixed inset-x-3 bottom-[calc(var(--ticker-height)+12px)] z-[110] print:hidden"
      role="dialog"
      aria-modal="false"
      aria-live="polite"
      aria-label="Cookie consent"
    >
      <div className="mx-auto flex max-w-3xl flex-col gap-4 rounded-2xl border border-orange-200 bg-white/95 p-4 shadow-2xl backdrop-blur sm:flex-row sm:items-center sm:gap-5 sm:px-5 sm:py-4">
        <div className="flex flex-1 items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-100 text-accent">
            <i className="fa-solid fa-cookie-bite text-lg" aria-hidden="true" />
          </span>
          <div>
            <div className="text-sm font-bold text-navy">
              We value your privacy
            </div>
            <p className="mt-1 text-xs leading-5 text-slate-600">
              We use cookies to improve your browsing experience, analyse site
              traffic and personalise content. Read our{" "}
              <Link
                href="/cookies"
                className="font-semibold text-accentdark underline underline-offset-2 hover:text-accent"
              >
                Cookie Policy
              </Link>
              .
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:shrink-0">
          <button
            type="button"
            onClick={() => handleChoice("rejected")}
            className="flex-1 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-navy transition hover:border-accent hover:bg-orange-50 sm:flex-none"
          >
            Reject All
          </button>
          <button
            type="button"
            onClick={() => handleChoice("accepted")}
            className="flex-1 rounded-lg bg-accent px-4 py-2.5 text-xs font-semibold text-navy shadow-sm transition hover:brightness-105 sm:flex-none"
          >
            Accept All
          </button>
        </div>
      </div>
    </div>
  );
}
