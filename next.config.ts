import type { NextConfig } from "next";

/** Old static-subsite URLs → their App Router equivalents. */
const TANDOORI_PAGES: Record<string, string> = {
  "index.html": "",
  "about.html": "about",
  "menu.html": "menu",
  "gallery.html": "gallery",
  "contact.html": "contact",
};

const nextConfig: NextConfig = {
  images: {
    // AVIF first, WebP as the fallback. Worth the extra encode on a site this
    // photo-heavy — AVIF is typically 20-30% smaller than WebP at equal quality.
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },

  async redirects() {
    return [
      // The Tandoori Nights subsite used to be hand-written HTML in /public.
      // It is now real routes, so the old .html URLs are permanently moved —
      // printed material, search results and inbound links all still resolve.
      ...Object.entries(TANDOORI_PAGES).map(([file, route]) => ({
        source: `/tandoori-nights/${file}`,
        destination: `/tandoori-nights${route ? `/${route}` : ""}`,
        permanent: true,
      })),
      // The scannable menu lived at /qrmenu on the old GitHub Pages build.
      // Anything printed with that path lands on the real menu instead of a 404.
      {
        source: "/tandoori-nights/qrmenu",
        destination: "/tandoori-nights/menu",
        permanent: true,
      },
      {
        source: "/tandoori-nights/qrmenu/:path*",
        destination: "/tandoori-nights/menu",
        permanent: true,
      },
      {
        source: "/qrmenu/:path*",
        destination: "/tandoori-nights/menu",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
