import { MetadataRoute } from "next";
import { SITE_URL as baseUrl } from "@/config/site";
import { menu, dishImage } from "@/lib/tandoori";

/**
 * Sitemap for the whole domain — the travel center and the Tandoori Nights subsite.
 *
 * Previously every URL here pointed at "lerdotravelplaza.com", a host that
 * does not resolve, so the file was worse than useless. It now builds from the
 * shared SITE_URL constant.
 *
 * The restaurant pages carry image entries. Next serialises `images` into
 * <image:image> nodes, which is the documented way to get photography
 * considered for Google Images — a real channel for a restaurant, where people
 * search the dish before they search the business.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const plaza: MetadataRoute.Sitemap = [
    { url: baseUrl, changeFrequency: "daily", priority: 1 },
    { url: `${baseUrl}/amenities`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/contact`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/jobs`, changeFrequency: "weekly", priority: 0.6 },
    { url: `${baseUrl}/accessibility`, changeFrequency: "yearly", priority: 0.3 },
  ];

  // Every photographed dish, so the menu page is the canonical home for the
  // whole image set rather than scattering them across pages.
  const dishImages = menu
    .flatMap((c) => c.items)
    .map((i) => dishImage(i.image))
    .filter((src): src is string => Boolean(src))
    .map((src) => `${baseUrl}${src}`);

  const tandoori: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/tandoori-nights`,
      changeFrequency: "weekly",
      priority: 0.9,
      images: [`${baseUrl}/tandoori-nights/images/hero/hero-desktop-1920w.jpg`],
    },
    {
      url: `${baseUrl}/tandoori-nights/menu`,
      changeFrequency: "weekly",
      priority: 0.9,
      images: dishImages,
    },
    { url: `${baseUrl}/tandoori-nights/gallery`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${baseUrl}/tandoori-nights/about`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/tandoori-nights/contact`, changeFrequency: "monthly", priority: 0.7 },
  ];

  return [...plaza, ...tandoori].map((e) => ({ ...e, lastModified }));
}
