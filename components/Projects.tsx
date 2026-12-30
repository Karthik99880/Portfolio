"use client";

import { useState } from "react";
import Link from "next/link";
import { projectPages, projects, projectsHeading } from "@/lib/content";
import { SectionHead } from "@/components/Section";
import { ProjectCard } from "@/components/ProjectCard";
import styles from "./Projects.module.css";

export default function Projects() {
  const [current, setCurrent] = useState(0);

  return (
    <section id="work" className="section section--dark" aria-labelledby="work-heading">
      <div className="container">
        <SectionHead id="work" kicker={projectsHeading.kicker} heading={projectsHeading.heading} lede={projectsHeading.lede} />
        <div className={styles.chips} role="tablist" aria-label="Projects">
          {projects.map((p, i) => (
            <button
              key={p.slug}
              type="button"
              role="tab"
              aria-selected={i === current}
              aria-controls={`project-${p.slug}`}
              className={styles.chip}
              onClick={() => setCurrent(i)}
            >
              {p.name}
            </button>
          ))}
        </div>
        <ProjectCard key={projects[current].slug} project={projects[current]} index={current} />
        {/* Every project in plain HTML: the tabs above only render the open one. */}
        <ul className={styles.index} aria-label="All projects">
          {projects.map((p) => (
            <li key={p.slug}>
              {projectPages[p.slug] ? <Link href={`/work/${p.slug}`}>{p.name}</Link> : <span>{p.name}</span>}
              <p>{p.summary}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
