"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  OPEN_CONSENT_EVENT,
  readConsent,
  saveConsent,
  type ConsentChoice,
} from "@/lib/tracking";

const btnBase =
  "flex-1 cursor-pointer rounded-[12px] px-4 py-3 font-heading text-[14px] font-bold transition-all";

function Toggle({
  label,
  description,
  checked,
  onChange,
  locked,
}: {
  label: string;
  description: string;
  checked: boolean;
  onChange?: (v: boolean) => void;
  locked?: boolean;
}) {
  return (
    <div className="flex items-start justify-between gap-4 py-3 border-b border-g100 last:border-0">
      <div>
        <div className="font-heading text-[13px] font-bold text-ink">{label}</div>
        <div className="text-[12px] text-g700 leading-[1.5] mt-0.5">{description}</div>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        disabled={locked}
        onClick={() => onChange?.(!checked)}
        className={`relative mt-0.5 h-6 w-11 shrink-0 rounded-full transition-colors ${
          checked ? "bg-red" : "bg-g200"
        } ${locked ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
      >
        <span
          className={`absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-w shadow transition-transform ${
            checked ? "translate-x-5" : ""
          }`}
        />
      </button>
    </div>
  );
}

export default function CookieBanner() {
  const [open, setOpen] = useState(false);
  const [details, setDetails] = useState(false);
  const [choice, setChoice] = useState<ConsentChoice>({ analytics: false, ads: false });

  useEffect(() => {
    // Premier passage (ou choix expiré) : on demande. localStorage n'est
    // lisible qu'après l'hydratation, d'où le setState dans l'effet.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (!readConsent()) setOpen(true);

    // « Gérer mes cookies » : on rouvre sur le détail, avec le choix actuel.
    const reopen = () => {
      setChoice(readConsent() ?? { analytics: false, ads: false });
      setDetails(true);
      setOpen(true);
    };
    window.addEventListener(OPEN_CONSENT_EVENT, reopen);
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, reopen);
  }, []);

  if (!open) return null;

  const decide = (c: ConsentChoice) => {
    saveConsent(c);
    setOpen(false);
    setDetails(false);
  };

  return (
    <div
      role="dialog"
      aria-label="Gestion des cookies"
      data-lenis-prevent
      className="cookie-banner fixed bottom-4 left-4 z-[400] w-[440px] max-w-[calc(100vw-32px)] max-h-[calc(100dvh-32px)] overflow-y-auto rounded-[20px] border border-g100 bg-w p-6 shadow-[0_12px_48px_rgba(13,24,41,.22)] max-sm:bottom-2.5 max-sm:left-2.5 max-sm:max-w-[calc(100vw-20px)] max-sm:p-5"
    >
      <div className="text-[11px] font-bold tracking-[2.5px] uppercase text-red mb-2.5 flex items-center gap-2">
        <span className="w-[18px] h-0.5 bg-red rounded-sm block" />
        Cookies
      </div>
      <div className="font-heading text-[19px] font-extrabold tracking-[-0.3px] text-ink leading-[1.2]">
        Vous gardez la main sur vos données.
      </div>
      <p className="text-[13px] text-g700 leading-[1.65] mt-2">
        Avec votre accord, nous utilisons des cookies pour mesurer la fréquentation du
        site (Google Analytics) et l&apos;efficacité de nos publicités (Google Ads,
        Meta pour Facebook et Instagram).
        Rien n&apos;est déposé sans votre accord.{" "}
        <Link href="/confidentialite#cookies" className="text-navy underline">
          En savoir plus
        </Link>
      </p>

      {details && (
        <div className="mt-4 rounded-[12px] border border-g100 bg-g50 px-4">
          <Toggle
            label="Nécessaires"
            description="Mémorisation de votre choix. Toujours actifs."
            checked
            locked
          />
          <Toggle
            label="Mesure d'audience"
            description="Google Analytics : pages vues et parcours, pour améliorer le site."
            checked={choice.analytics}
            onChange={(v) => setChoice((c) => ({ ...c, analytics: v }))}
          />
          <Toggle
            label="Publicité"
            description="Google Ads et Meta (Facebook, Instagram) : mesure des campagnes et annonces personnalisées."
            checked={choice.ads}
            onChange={(v) => setChoice((c) => ({ ...c, ads: v }))}
          />
        </div>
      )}

      {/* Refuser est aussi visible et aussi simple qu'Accepter (exigence CNIL). */}
      <div className="flex gap-2.5 mt-5">
        <button
          type="button"
          aria-label="Refuser tous les cookies"
          onClick={() => decide({ analytics: false, ads: false })}
          className={`${btnBase} border-[1.5px] border-navy bg-w text-navy hover:bg-g50`}
        >
          Refuser
        </button>
        <button
          type="button"
          aria-label="Accepter tous les cookies"
          onClick={() => decide({ analytics: true, ads: true })}
          className={`${btnBase} border-[1.5px] border-red bg-red text-white hover:bg-red-h hover:border-red-h`}
        >
          Accepter
        </button>
      </div>
      <button
        type="button"
        aria-label={details ? "Enregistrer mes choix de cookies" : "Personnaliser mes choix de cookies"}
        onClick={() => (details ? decide(choice) : setDetails(true))}
        className="mt-3 w-full cursor-pointer text-center font-heading text-[13px] font-bold text-g700 underline underline-offset-4 hover:text-ink"
      >
        {details ? "Enregistrer mes choix" : "Personnaliser"}
      </button>
    </div>
  );
}
