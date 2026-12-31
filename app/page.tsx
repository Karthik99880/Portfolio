import type { Metadata } from "next";
import Intro from "@/components/Intro";
import { IntroProvider } from "@/components/IntroHandoff";
import Nav from "@/components/Nav";
import Opening from "@/components/Opening";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Achievements from "@/components/Achievements";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Ynwa from "@/components/Ynwa";
import { experience, projects, siteConfig } from "@/lib/content";
import { jsonLd } from "@/lib/jsonLd";

// The canonical lives here, not in the layout, so project pages don't inherit the home address.
export const metadata: Metadata = {
  title: { absolute: siteConfig.headline },
  alternates: { canonical: "/" },
};

const profile = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  mainEntity: {
    "@type": "Person",
    name: siteConfig.name,
    alternateName: siteConfig.fullName,
    jobTitle: experience[0].title,
    worksFor: { "@type": "Organization", name: experience[0].company },
    alumniOf: { "@type": "CollegeOrUniversity", name: "VIT-AP University" },
    homeLocation: { "@type": "Place", name: siteConfig.location },
    knowsAbout: [...new Set([...experience[0].tags, ...projects.flatMap((p) => p.tags)])],
    description: siteConfig.description,
    url: siteConfig.url,
    sameAs: siteConfig.links.map((l) => l.href).filter((h) => h.startsWith("https://")),
  },
};

// Google reads the site name from this. https://developers.google.com/search/docs/appearance/site-names
const website = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: siteConfig.name,
  alternateName: siteConfig.fullName,
  url: `${siteConfig.url}/`,
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(profile) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(website) }} />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:bg-ink focus:px-4 focus:py-2 focus:font-mono focus:text-[12px] focus:text-paper"
      >
        Skip to content
      </a>
      <IntroProvider>
        <Intro />
        <Nav />
        <main id="main">
          <Opening />
          <About />
          <Experience />
          <Skills />
          <Projects />
          <Achievements />
          <Contact />
        </main>
        <Footer />
        <Ynwa />
      </IntroProvider>
    </>
  );
}
