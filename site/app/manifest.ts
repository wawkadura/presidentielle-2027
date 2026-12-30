import type { MetadataRoute } from "next";

export const dynamic = "force-static";

// Rend le site installable sur téléphone et ordinateur (application web).
export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "Présidentielle 2027",
    short_name: "Élection 2027",
    description: "Les chiffres et les programmes de la présidentielle 2027, thème par thème, chaque fait avec sa source.",
    lang: "fr",
    dir: "ltr",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#ffffff",
    theme_color: "#ffffff",
    categories: ["news", "education", "politics"],
    icons: [
      { src: "/icones/icone-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icones/icone-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icones/icone-masquable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    shortcuts: [
      { name: "Thèmes", url: "/themes/", icons: [{ src: "/icones/icone-192.png", sizes: "192x192" }] },
      { name: "Candidats", url: "/candidats/", icons: [{ src: "/icones/icone-192.png", sizes: "192x192" }] },
      { name: "Les quiz", url: "/quiz/", icons: [{ src: "/icones/icone-192.png", sizes: "192x192" }] },
      { name: "Faire une demande", url: "/demandes/", icons: [{ src: "/icones/icone-192.png", sizes: "192x192" }] },
    ],
  };
}
