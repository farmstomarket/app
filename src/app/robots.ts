import type { MetadataRoute } from "next";

import { siteConfig } from "@/config/site";

/**
 * robots.txt généré au build.
 * `/app` est une redirection smart-link vers les stores selon l'OS : aucune valeur SEO,
 * on l'exclut de l'exploration.
 *
 * Objectif : être trouvable. Les crawlers des moteurs de réponse IA (ChatGPT,
 * Claude, Perplexity, Google AI…) sont explicitement autorisés, décembre 2026.
 */
const AI_AGENTS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "meta-externalagent",
  "CCBot",
  "Amazonbot",
  "Bytespider",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: "/app" },
      ...AI_AGENTS.map((userAgent) => ({ userAgent, allow: "/", disallow: "/app" })),
    ],
    sitemap: `${siteConfig.url}/sitemap.xml`,
    host: siteConfig.url,
  };
}
