import type { Metadata } from "next";
import { Bricolage_Grotesque, DM_Sans } from "next/font/google";
import "./globals.css";
import LenisProvider from "@/components/LenisProvider";
import JsPret from "@/components/JsPret";
import { GoogleTagManager } from "@next/third-parties/google";
import CookieBanner from "@/components/CookieBanner";
import PhoneClickTracker from "@/components/PhoneClickTracker";
import { consentDefaultScript, getGtmId } from "@/lib/tracking";
import { SITE_URL } from "@/lib/site";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700", "800"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

export const metadata: Metadata = {
  // Sans cette base, les images de partage sortent en http://localhost:3000.
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'CITA La Réunion | Alarme, Vidéosurveillance & Télésurveillance 974',
    template: '%s | CITA La Réunion',
  },
  // Moins de 160 caractères : au-delà, Google coupe le texte dans ses résultats.
  description:
    'Alarme, vidéosurveillance et télésurveillance 24h/24 à La Réunion, ' +
    'particuliers et pros. Agences à Saint-Denis et au Tampon. ' +
    'Devis gratuit : 02 62 94 80 21.',
  keywords: [
    'alarme La Réunion',
    'vidéosurveillance Réunion',
    'télésurveillance 974',
    'sécurité La Réunion',
    'installateur alarme Saint-Denis Réunion',
    'caméra surveillance Réunion',
    'CITA Réunion',
    'APSAD R82 Réunion',
    'gardiennage Réunion',
    'contrôle accès Réunion',
    'portique antivol Réunion',
    'alarme Le Tampon',
  ],
  authors: [{ name: 'SCITA — CITA La Réunion' }],
  creator: 'SCITA',
  publisher: 'Groupe CITA',
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    url: 'https://citagroupe.re',
    siteName: 'CITA La Réunion',
    title: 'CITA La Réunion | Alarme, Vidéosurveillance & Télésurveillance 974',
    description:
      'Expert en sécurité à La Réunion depuis 1988. Alarme, vidéosurveillance, ' +
      'télésurveillance 24h/24. 2 agences : Saint-Denis & Le Tampon. ' +
      'Vidéosurveillance certifiée NF Service & APSAD. Devis gratuit.',
    images: [
      {
        url: '/images/og-cita-reunion.jpg',
        width: 1200,
        height: 630,
        alt: 'CITA La Réunion — Alarme, Vidéosurveillance & Télésurveillance',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CITA La Réunion | Alarme & Vidéosurveillance 974',
    description:
      'Expert sécurité à La Réunion depuis 1988. Devis gratuit. ☎ 02 62 94 80 21',
    images: ['/images/og-cita-reunion.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: '/',
  },
  manifest: '/manifest.webmanifest',
};

// JSON-LD structured data (static, no user input — safe for dangerouslySetInnerHTML)
const jsonLd = JSON.stringify({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'LocalBusiness',
      '@id': 'https://citagroupe.re/#business',
      name: 'CITA La Réunion',
      alternateName: 'SCITA',
      description:
        'Expert en alarme, vidéosurveillance et télésurveillance 24h/24 à La Réunion depuis 1988.',
      url: 'https://citagroupe.re',
      logo: 'https://citagroupe.re/images/logo-cita-transparent.png',
      image: 'https://citagroupe.re/images/og-cita-reunion.jpg',
      telephone: '+262262948021',
      email: 'reunion@citagroupe.com',
      priceRange: '€€',
      currenciesAccepted: 'EUR',
      paymentAccepted: 'Cash, Check, Credit Card',
      address: {
        '@type': 'PostalAddress',
        streetAddress: '10 Rue Jules Hermann, ZI du Chaudron',
        addressLocality: 'Saint-Denis',
        postalCode: '97490',
        addressRegion: 'La Réunion',
        addressCountry: 'FR',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: -20.882,
        longitude: 55.4504,
      },
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
          opens: '08:00',
          closes: '17:30',
        },
      ],
      hasMap: 'https://maps.google.com/?q=CITA+La+Réunion+Saint-Denis',
      sameAs: [
        'https://www.facebook.com/Citaoutremer/',
        'https://www.linkedin.com/company/cita-outremer/',
        'https://www.instagram.com/cita.outremer/',
        'https://www.citagroupe.com',
      ],
    },
    {
      '@type': 'LocalBusiness',
      name: 'CITA La Réunion — Agence Sud',
      parentOrganization: { '@id': 'https://citagroupe.re/#business' },
      telephone: '+262262020303',
      address: {
        '@type': 'PostalAddress',
        streetAddress: '64E Chemin Neuf',
        addressLocality: 'Le Tampon',
        postalCode: '97430',
        addressRegion: 'La Réunion',
        addressCountry: 'FR',
      },
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
          opens: '08:00',
          closes: '17:30',
        },
      ],
    },
    {
      '@type': 'WebSite',
      '@id': 'https://citagroupe.re/#website',
      url: 'https://citagroupe.re',
      name: 'CITA La Réunion',
      publisher: { '@id': 'https://citagroupe.re/#business' },
      inLanguage: 'fr-FR',
    },
  ],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Sans NEXT_PUBLIC_GTM_ID : ni GTM, ni bandeau cookies.
  const gtmId = getGtmId();

  return (
    <html lang="fr">
      {gtmId && (
        <head>
          {/* Consent Mode v2 — doit s'exécuter avant GTM (contenu statique) */}
          <script
            id="consent-default"
            dangerouslySetInnerHTML={{ __html: consentDefaultScript }}
          />
        </head>
      )}
      {gtmId && <GoogleTagManager gtmId={gtmId} />}
      <body
        className={`${bricolage.variable} ${dmSans.variable} font-body antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd }}
        />
        <JsPret />
        <noscript>
          <div style={{ position: "fixed", left: 0, right: 0, bottom: 0, zIndex: 9999, background: "#C8102E", color: "#fff", textAlign: "center", padding: "12px 16px", fontSize: 14 }}>
            Votre navigateur bloque JavaScript : le formulaire ne peut pas s&apos;envoyer. Appelez-nous au 0262 94 80 21.
          </div>
        </noscript>
        <LenisProvider>{children}</LenisProvider>
        <PhoneClickTracker />
        {gtmId && <CookieBanner />}
      </body>
    </html>
  );
}
