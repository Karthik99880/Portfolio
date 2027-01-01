import type { Metadata } from "next";
import Link from "next/link";
import { projectPages, projects } from "@/lib/content";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main id="main" className="container py-[clamp(72px,12vw,144px)]">
      <span className="kicker">404</span>
      <h1 className="display-lg mt-5 mb-0 text-ink">This page isn&apos;t here</h1>
      <p className="lede mt-6 mb-0 max-w-[46ch]">The address may have changed. These pages are:</p>
      <ul className="m-0 mt-8 list-none border-t border-line p-0">
        <li className="border-b border-line">
          <Link href="/" className="flex min-h-14 items-center text-[17px] text-ink hover:text-accent focus-visible:text-accent">
            Home
          </Link>
        </li>
        {projects
          .filter((p) => projectPages[p.slug])
          .map((p) => (
            <li key={p.slug} className="border-b border-line">
              <Link href={`/work/${p.slug}`} className="flex min-h-14 items-center text-[17px] text-ink hover:text-accent focus-visible:text-accent">
                {p.name}
              </Link>
            </li>
          ))}
      </ul>
    </main>
  );
}
