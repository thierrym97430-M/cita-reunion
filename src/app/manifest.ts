import type { MetadataRoute } from "next";

/** Nom, couleurs et icônes utilisés quand le site est ajouté à l'écran d'accueil. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "CITA La Réunion",
    short_name: "CITA",
    description:
      "Alarme, vidéosurveillance et télésurveillance 24h/24 à La Réunion.",
    start_url: "/",
    display: "browser",
    lang: "fr",
    background_color: "#0D1829",
    theme_color: "#1C2B4A",
    icons: [
      { src: "/icon.png", sizes: "512x512", type: "image/png" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
