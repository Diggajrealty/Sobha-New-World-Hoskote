import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Sobha One World Hoskote",
    short_name: "Sobha One World",
    description: "Price, floor plans, master plan and RERA details for Sobha One World, Hoskote.",
    start_url: "/",
    display: "browser",
    background_color: "#FDF9F0",
    theme_color: "#1C2E27",
    icons: [
      { src: "/icon.svg", type: "image/svg+xml", sizes: "any" },
      { src: "/icon-512.png", type: "image/png", sizes: "512x512" },
      { src: "/apple-icon.png", type: "image/png", sizes: "180x180" },
    ],
  };
}
