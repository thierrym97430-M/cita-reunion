/* ────────────────────────────────────────────────────────────
   SUIVI — Google Tag Manager, Consent Mode v2, événements dataLayer

   Règle absolue : aucune donnée personnelle du visiteur (nom, email,
   téléphone, adresse, code postal) ne part dans le dataLayer. Seuls des
   paramètres de qualification anonymes y sont poussés.
   ──────────────────────────────────────────────────────────── */

import { AGENCES } from "@/lib/agences";

/** Identifiant GTM, ou `undefined` si la variable est absente ou mal formée. */
export function getGtmId(): string | undefined {
  const id = process.env.NEXT_PUBLIC_GTM_ID?.trim();
  return id && /^GTM-[A-Z0-9]+$/.test(id) ? id : undefined;
}

/* ── Consentement ─────────────────────────────────────────── */

export const CONSENT_STORAGE_KEY = "cita-consent";
// v2 : ajout de Meta aux destinataires de la finalité « Publicité » — un accord
// donné pour Google seul ne vaut pas pour Meta, le choix est redemandé.
export const CONSENT_VERSION = 2;
/** Durée de validité du choix : 6 mois (recommandation CNIL). */
export const CONSENT_MAX_AGE_MS = 182 * 24 * 60 * 60 * 1000;
/** Événement DOM qui rouvre le bandeau (lien « Gérer mes cookies »). */
export const OPEN_CONSENT_EVENT = "cita:ouvrir-cookies";

export type ConsentChoice = {
  /** Mesure d'audience — Google Analytics */
  analytics: boolean;
  /** Publicité — Google Ads */
  ads: boolean;
};

type StoredConsent = ConsentChoice & { v: number; t: number };

function toConsentState(choice: ConsentChoice) {
  const ads = choice.ads ? "granted" : "denied";
  return {
    ad_storage: ads,
    ad_user_data: ads,
    ad_personalization: ads,
    analytics_storage: choice.analytics ? "granted" : "denied",
  };
}

/**
 * Script exécuté dans <head>, AVANT le chargement de GTM : pose le
 * consentement par défaut à "denied", puis réapplique le choix mémorisé
 * d'un visiteur qui revient.
 */
export const consentDefaultScript = `
window.dataLayer=window.dataLayer||[];
function gtag(){dataLayer.push(arguments);}
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',wait_for_update:500});
try{
  var c=JSON.parse(localStorage.getItem('${CONSENT_STORAGE_KEY}'));
  if(c&&c.v===${CONSENT_VERSION}&&Date.now()-c.t<${CONSENT_MAX_AGE_MS}){
    var a=c.ads?'granted':'denied';
    gtag('consent','update',{ad_storage:a,ad_user_data:a,ad_personalization:a,analytics_storage:c.analytics?'granted':'denied'});
  }
}catch(e){}
`;

/** Choix mémorisé et encore valide, sinon `null` (→ afficher le bandeau). */
export function readConsent(): ConsentChoice | null {
  try {
    const raw = localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const c = JSON.parse(raw) as Partial<StoredConsent>;
    if (c.v !== CONSENT_VERSION || typeof c.t !== "number") return null;
    if (Date.now() - c.t >= CONSENT_MAX_AGE_MS) return null;
    return { analytics: c.analytics === true, ads: c.ads === true };
  } catch {
    return null;
  }
}

/** Mémorise le choix et le transmet à Google via gtag('consent','update'). */
export function saveConsent(choice: ConsentChoice) {
  try {
    const stored: StoredConsent = {
      ...choice,
      v: CONSENT_VERSION,
      t: Date.now(),
    };
    localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(stored));
  } catch {
    /* stockage indisponible (navigation privée) : le choix vaut pour la page */
  }
  gtag("consent", "update", toConsentState(choice));
  // GTM ne relance pas une balise bloquée faute d'accord : sans ce signal, la
  // page sur laquelle le visiteur accepte ne serait jamais mesurée. L'événement
  // ne porte aucune donnée ; les balises restent soumises à leur consentement.
  pushEvent("cita_consent_update", {});
}

/* ── dataLayer ────────────────────────────────────────────── */

/**
 * Équivalent du gtag() officiel. Il doit pousser l'objet `arguments` tel
 * quel : GTM ignore les commandes de consentement poussées comme tableau.
 */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
function gtag(..._args: unknown[]) {
  window.dataLayer = window.dataLayer || [];
  // eslint-disable-next-line prefer-rest-params
  window.dataLayer.push(arguments);
}

function pushEvent(event: string, params: Record<string, string>) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...params });
}

/** Territoire déduit du code postal. Le code postal lui-même n'est pas envoyé. */
export function territoryFromPostalCode(
  codePostal: string,
): string | undefined {
  if (/^974\d{2}$/.test(codePostal)) return "reunion";
  if (/^976\d{2}$/.test(codePostal)) return "mayotte";
  return undefined;
}

/** Envoi réussi du formulaire de devis. */
export function trackGenerateLead(typeProjet: string, codePostal: string) {
  const territory = territoryFromPostalCode(codePostal);
  pushEvent("generate_lead", {
    project_type: typeProjet,
    ...(territory ? { territory } : {}),
  });
}

/**
 * Numéro d'agence → libellé d'agence. À La Réunion : "nord" / "sud".
 * Pour les autres DOM (pages de parrainage) : le slug de l'agence.
 */
const AGENCY_BY_NUMBER: Record<string, string> = Object.fromEntries(
  AGENCES.flatMap((agence) =>
    agence.bureaux.map((bureau) => {
      const libelle = bureau.libelle.toLowerCase();
      const agency = libelle.includes("nord")
        ? "nord"
        : libelle.includes("sud")
          ? "sud"
          : agence.slug;
      return [bureau.telHref, agency];
    }),
  ),
);

/** Clic sur un lien tel: — le numéro est celui de l'agence, pas du visiteur. */
export function trackPhoneClick(href: string) {
  const phoneNumber = href.replace(/^tel:/i, "").replace(/[^\d+]/g, "");
  pushEvent("phone_click", {
    phone_number: phoneNumber,
    agency: AGENCY_BY_NUMBER[phoneNumber] ?? "inconnue",
  });
}
