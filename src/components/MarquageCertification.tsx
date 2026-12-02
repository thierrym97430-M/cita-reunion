import Image from "next/image";

/**
 * Marquage complet des marques conjointes NF Service & APSAD.
 *
 * Le site du titulaire est un « support principal » au sens de la charte
 * graphique (08/2019) : le marquage reprend donc l'ensemble des mentions
 * prévues, dans l'ordre et la police imposés (Arial). Les logos sont les
 * fichiers fournis par les certificateurs, NF Service à gauche, APSAD à
 * droite, sans retouche ; sur fond sombre ils sont posés sur un aplat blanc.
 *
 * Périmètre : vidéosurveillance uniquement (certificat n° 274/25/367-82,
 * CITA Réunion, Saint-Denis). Ne pas placer ce marquage à côté d'un service
 * non certifié.
 */
export default function MarquageCertification({
  sombre = false,
}: {
  sombre?: boolean;
}) {
  const fort = sombre ? "text-white" : "text-navy";
  const normal = sombre ? "text-white/70" : "text-g700";
  const discret = sombre ? "text-white/45" : "text-g400";
  const lien = "underline underline-offset-2";

  return (
    <div style={{ fontFamily: "Arial, Helvetica, sans-serif" }}>
      <div className="bg-white rounded-lg px-3 py-2.5 w-fit">
        <Image
          src="/images/logo-nf-service-apsad-couleur.png"
          alt="NF Service & APSAD"
          width={180}
          height={43}
        />
      </div>
      <p className={`mt-3 text-[13px] font-bold leading-[1.45] ${fort}`}>
        Service d&apos;installation et de maintenance de systèmes électroniques
        de sécurité (NF 367 – I80)-Cybersécurité @
      </p>
      <p className={`mt-1 text-[13px] leading-[1.45] ${normal}`}>
        Vidéosurveillance - Certificat n° : 274/25/367-82
      </p>
      <p className={`mt-2 text-[12px] leading-[1.5] ${normal}`}>
        Certifications délivrées par AFNOR Certification –{" "}
        <a
          href="https://www.marque-nf.com"
          target="_blank"
          rel="noopener noreferrer"
          className={lien}
        >
          www.marque-nf.com
        </a>{" "}
        et CNPP Cert. –{" "}
        <a
          href="https://www.cnpp.com"
          target="_blank"
          rel="noopener noreferrer"
          className={lien}
        >
          www.cnpp.com
        </a>
      </p>
      <p className={`mt-2 text-[11px] leading-[1.55] ${discret}`}>
        Ces certifications prouvent la conformité du service aux dispositions du
        référentiel NF 367 – I80, de la norme NF X 50-785 et des référentiels
        APSAD (R82) et D32. Elles garantissent que les caractéristiques
        certifiées, portant sur les relations commerciales, la conception, la
        réalisation, la réception et la vérification de conformité initiale, la
        maintenance et les vérifications périodiques des installations, les
        dispositions d&apos;organisation et de satisfaction des clients, le
        personnel et les moyens matériels sont régulièrement contrôlées par
        AFNOR Certification et CNPP Cert.
      </p>
    </div>
  );
}
