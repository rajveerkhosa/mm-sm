import { MetadataRoute } from "next";
import { SITE_URL } from "@/config/site";

/**
 * robots.txt for the whole domain — the travel center and the Tandoori Nights subsite.
 *
 * This previously advertised the sitemap at "lerdotravelplaza.com", a host that
 * does not resolve at all. Every crawler that asked for the sitemap was being
 * sent to a dead domain, so nothing here was being discovered through it.
 *
 * On the crawler rules below — the distinction that matters is what a bot is
 * FOR, not who runs it:
 *
 *   Search / retrieval crawlers fetch pages so the business can be surfaced
 *   and cited when somebody asks a question. These are the ones that create
 *   customers, and they are allowed explicitly. Naming them costs nothing and
 *   removes any ambiguity if a future edit tightens the wildcard rule.
 *
 *   Training crawlers (GPTBot, ClaudeBot, Google-Extended, CCBot) collect text
 *   to train models. They do not drive traffic. They are left to the wildcard
 *   rule rather than being named, so the decision stays Raj's: add a Disallow
 *   block here to opt out of training without touching search visibility.
 *
 * Verified against OpenAI's and Anthropic's published crawler documentation,
 * December 2026. Re-check the names before trusting this list in a year.
 */
const SEARCH_CRAWLERS = [
  // Traditional search
  "Googlebot",
  "Googlebot-Image",
  "Bingbot",
  "DuckDuckBot",
  "Applebot", // also feeds Apple Maps / Siri business results
  // AI answer engines — retrieval, not training
  "OAI-SearchBot", // ChatGPT search
  "ChatGPT-User", // user-initiated fetch from ChatGPT
  "Claude-SearchBot", // Claude search
  "Claude-User", // user-initiated fetch from Claude
  "PerplexityBot",
  "Perplexity-User",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      ...SEARCH_CRAWLERS.map((userAgent) => ({ userAgent, allow: "/" })),
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
