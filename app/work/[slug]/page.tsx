import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Footer from "@/components/Footer";
import { TagList } from "@/components/Tag";
import Ynwa from "@/components/Ynwa";
import { projectPages, projects, siteConfig } from "@/lib/content";
import { jsonLd } from "@/lib/jsonLd";

type Props = { params: Promise<{ slug: string }> };

const pill = "inline-flex min-h-12 items-center rounded-full px-6 font-mono text-[12px] tracking-[0.12em] uppercase transition-colors";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.filter((p) => projectPages[p.slug]).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = projectPages[slug];
  if (!page) return {};
  const url = `/work/${slug}`;
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: url },
    openGraph: { title: page.title, description: page.description, url, siteName: siteConfig.name, locale: "en_IN", type: "article" },
    twitter: { card: "summary_large_image", title: page.title, description: page.description },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  const page = projectPages[slug];
  if (!project || !page) notFound();

  const others = projects.filter((p) => p.slug !== slug && projectPages[p.slug]);
  const shot = project.visual.kind === "pitwall" ? project.visual.image : null;
  const isRepo = project.href?.includes("github.com");
  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: siteConfig.name, item: siteConfig.url },
      { "@type": "ListItem", position: 2, name: project.name, item: `${siteConfig.url}/work/${slug}` },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbs) }} />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:bg-ink focus:px-4 focus:py-2 focus:font-mono focus:text-[12px] focus:text-paper"
      >
        Skip to content
      </a>
      <header className="container pt-3">
        <nav aria-label="Primary" className="flex h-14 items-center justify-between px-2">
          <Link
            href="/"
            aria-label={`${siteConfig.name}, home`}
            className="inline-flex size-11 items-center justify-center rounded-full bg-ink font-display text-[14px] font-bold text-paper transition-colors duration-300 hover:bg-accent focus-visible:bg-accent"
          >
            KB
          </Link>
          <Link href="/#work" className="link-slide inline-flex min-h-11 items-center font-mono text-[11.5px] tracking-[0.1em] text-ink uppercase">
            All work
          </Link>
        </nav>
      </header>
      <main id="main">
        <article>
          <div className="container pt-[clamp(40px,7vw,88px)] pb-[clamp(48px,7vw,80px)]">
            <span className="kicker">{project.eyebrow}</span>
            <h1 className="display-lg mt-5 mb-0 text-ink">{project.name}</h1>
            <p className="lede mt-6 mb-0 max-w-[58ch]">{page.answer}</p>
            {project.href ? (
              <a
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`${pill} mt-9 bg-ink text-paper hover:bg-accent focus-visible:bg-accent`}
              >
                {isRepo ? "See the code ↗" : "Open the live site ↗"}
                <span className="sr-only"> {project.name} (opens in a new tab)</span>
              </a>
            ) : null}
            <TagList items={project.tags} className="mt-9" />
            <p className="mt-3 mb-0 font-mono text-[12px] leading-[1.6] text-muted">{project.fact}</p>
            {shot ? (
              <Image
                src={shot.src}
                alt={shot.alt}
                width={shot.width}
                height={shot.height}
                sizes="(max-width: 1000px) 92vw, 920px"
                className="mt-12 h-auto w-full max-w-[920px] rounded-[6px] border border-line"
              />
            ) : null}
          </div>
          <div className="container flex flex-col gap-5 pb-[clamp(56px,8vw,96px)]">
            {page.qa.map(({ q, a }) => (
              <section
                key={q}
                className="grid gap-x-10 gap-y-3 rounded-[6px] border border-line bg-paper px-6 py-7 min-[820px]:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] min-[820px]:px-8"
              >
                <h2 className="display-md m-0 text-ink">{q}</h2>
                <p className="m-0 max-w-[60ch] text-[16px] leading-[1.6] text-muted">{a}</p>
              </section>
            ))}
            <div className="mt-4 flex flex-col gap-2 text-[15px] leading-[1.55] text-muted">
              <p className="m-0">
                By{" "}
                <Link href="/" className="text-ink underline underline-offset-4 hover:text-accent">
                  {siteConfig.name}
                </Link>
                , {siteConfig.role.toLowerCase()} in {siteConfig.location}.{" "}
                {page.creditHref ? (
                  <a href={page.creditHref} target="_blank" rel="noopener noreferrer" className="text-ink underline underline-offset-4 hover:text-accent">
                    {page.credit}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ) : (
                  page.credit
                )}
              </p>
              {page.note ? <p className="m-0">{page.note}</p> : null}
            </div>
          </div>
        </article>
        <section aria-labelledby="more-heading" className="section--dark py-[clamp(56px,8vw,96px)]">
          <div className="container">
            <h2 id="more-heading" className="display-md m-0 text-ink">
              More work
            </h2>
            <ul className="m-0 mt-6 list-none border-t border-line p-0">
              {others.map((p) => (
                <li key={p.slug} className="border-b border-line">
                  <Link
                    href={`/work/${p.slug}`}
                    className="flex min-h-14 flex-wrap items-center justify-between gap-x-6 gap-y-1 py-4 text-[17px] text-ink transition-colors hover:text-accent focus-visible:text-accent"
                  >
                    {p.name}
                    <span className="font-mono text-[12px] text-muted">{p.eyebrow}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <Footer base="/" />
      <Ynwa />
    </>
  );
}
