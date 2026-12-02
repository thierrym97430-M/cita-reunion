"use client";

import { OPEN_CONSENT_EVENT } from "@/lib/tracking";

/** Rouvre le bandeau cookies pour modifier ou retirer son consentement. */
export default function CookieSettingsLink({ className }: { className?: string }) {
  return (
    <button
      type="button"
      aria-label="Gérer mes cookies"
      onClick={() => window.dispatchEvent(new Event(OPEN_CONSENT_EVENT))}
      className={className}
    >
      Gérer mes cookies
    </button>
  );
}
