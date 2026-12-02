"use client";

import { useEffect } from "react";
import { trackPhoneClick } from "@/lib/tracking";

/**
 * Écoute tous les clics sur un lien tel: du site (nav, hero, contact,
 * pages de parrainage, pages légales) et pousse `phone_click` dans le
 * dataLayer. Un seul écouteur délégué : tout nouveau lien tel: est suivi
 * sans rien ajouter.
 */
export default function PhoneClickTracker() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.('a[href^="tel:"]');
      const href = link?.getAttribute("href");
      if (href) trackPhoneClick(href);
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return null;
}
