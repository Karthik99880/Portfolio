import type { SiteConfig } from "./types";

export const siteConfig: SiteConfig = {
  name: "Karthik Bachu",
  fullName: "Sai Venkata Karthik Bachu",
  role: "Software Engineer",
  company: "Vydhyo Healthcare",
  email: "saivenkatakarthikb@gmail.com",
  location: "Hyderabad, India",
  tagline: "Full-stack + Applied AI",
  headline: "Karthik Bachu | Full-Stack and Applied AI Engineer, Hyderabad",
  description:
    "Software engineer in Hyderabad building full-stack and applied AI on a live healthcare platform: an LLM booking assistant, real-time features and 560 tests.",
  // The one address search engines should list. next.config.ts redirects the other Vercel address here.
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://karthikbachu.vercel.app",
  links: [
    { label: "GitHub ↗", href: "https://github.com/Karthik99880" },
    { label: "LinkedIn ↗", href: "https://www.linkedin.com/in/sai-venkata-karthik-bachu-986414274/" },
    { label: "Résumé PDF ↓", href: "/resume.pdf" },
  ],
  resumeHref: "/resume.pdf",
  // Paste only the content="..." value of each tag from Search Console and Bing Webmaster Tools. Empty means no tag.
  verification: { google: "DoYoonNsadExCPKo8NTf2qMac3zDdk-ZjftJg4LFImE", bing: "0C8168E8AF78D78F4B6EBAC716A660C2" },
};
