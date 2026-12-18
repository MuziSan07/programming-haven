export default function manifest() {
  return {
    name: "Programmers Heaven",
    short_name: "PH",
    description: "Get vetted. Get hired. AI-powered prep for remote developer screenings.",
    start_url: "/dashboard",
    display: "standalone",
    background_color: "#0C1D4A",
    theme_color: "#0C1D4A",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" },
    ],
  };
}
