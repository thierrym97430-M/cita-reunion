import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page introuvable",
  robots: { index: false, follow: true },
};

/** Page 404 en français, dans le ton des pages légales. */
export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#0B1523] text-white flex items-center">
      <div className="max-w-3xl mx-auto px-8 py-16">
        <p className="text-sm font-semibold text-blue-400 mb-3">Erreur 404</p>
        <h1 className="font-heading text-4xl font-extrabold mb-4">
          Cette page n&apos;existe pas.
        </h1>
        <p className="text-gray-300 leading-relaxed mb-8">
          L&apos;adresse a peut-&ecirc;tre chang&eacute;, ou le lien que vous avez suivi
          est incomplet. Vous pouvez revenir &agrave; l&apos;accueil ou nous appeler
          directement.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/"
            className="inline-flex items-center min-h-11 rounded-full bg-[#C8102E] px-6 text-sm font-semibold text-white hover:bg-[#A80D26] transition-colors"
          >
            Retour &agrave; l&apos;accueil
          </Link>
          <a
            href="tel:0262948021"
            className="inline-flex items-center min-h-11 rounded-full border border-white/20 px-6 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
          >
            02 62 94 80 21
          </a>
        </div>
      </div>
    </main>
  );
}
