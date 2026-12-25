import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
      {
        userAgent: [
          "Googlebot",
          "Google-Extended",
          "GPTBot",
          "ChatGPT-User",
          "ClaudeBot",
          "anthropic-ai",
          "PerplexityBot",
          "Applebot-Extended",
        ],
        allow: ["/", "/llms.txt", "/Mahesh_Resume.pdf"],
      },
    ],
    sitemap: "https://mahesh-portfolio-snowy-zeta.vercel.app/sitemap.xml",
  };
}
