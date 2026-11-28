"use client";

import Link from "next/link";
import { useId, useState } from "react";
import type { KeyboardEvent } from "react";
import type { Project } from "@/content/site";
import { ProjectMedia } from "./project-media";

/** One project at a time, with no scroll-driven card stack. */
export function ProjectTabs({ projects, defaultSlug = "monsbah" }: { projects: Project[]; defaultSlug?: string }) {
  const id = useId();
  const [selected, setSelected] = useState(0);
  const preferred = projects.find((project) => project.slug === defaultSlug);
  const ordered = preferred ? [preferred, ...projects.filter((project) => project.slug !== defaultSlug)] : projects;
  const active = ordered[selected] ?? ordered[0];
  if (!active) return null;

  const selectWithKeyboard = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next = index;
    if (event.key === "ArrowRight") next = (index + 1) % ordered.length;
    else if (event.key === "ArrowLeft") next = (index - 1 + ordered.length) % ordered.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = ordered.length - 1;
    else return;
    event.preventDefault();
    setSelected(next);
    const tabs = event.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>("[role='tab']");
    tabs?.[next]?.focus();
    tabs?.[next]?.scrollIntoView({ block: "nearest", inline: "nearest" });
  };

  return (
    <div>
      <div role="tablist" aria-label="Projects" className="flex snap-x snap-mandatory gap-2 overflow-x-auto overscroll-x-contain rounded-2xl border border-line bg-surface/60 p-2">
        {ordered.map((project, index) => (
          <button
            key={project.slug}
            id={`${id}-tab-${project.slug}`}
            type="button"
            role="tab"
            tabIndex={index === selected ? 0 : -1}
            aria-selected={index === selected}
            aria-controls={`${id}-panel`}
            onClick={() => setSelected(index)}
            onKeyDown={(event) => selectWithKeyboard(event, index)}
            className={`shrink-0 snap-start rounded-xl border px-4 py-3 font-mono text-sm transition-colors ${
              index === selected
                ? "border-accent bg-accent font-semibold text-accent-ink"
                : "border-transparent bg-surface text-muted hover:border-line hover:text-fg"
            }`}
          >
            <span className="block">{project.title}</span>
          </button>
        ))}
      </div>

      <div id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-tab-${active.slug}`} className="mt-5">
        <Link
          href={`/projects/${active.slug}`}
          scroll={false}
          data-project-card={active.slug}
          className="project-folder group grid overflow-hidden rounded-2xl border border-line transition-[border-color,box-shadow] hover:border-accent hover:shadow-[0_24px_60px_-30px_color-mix(in_srgb,var(--accent)_38%,transparent)] focus-visible:border-accent md:min-h-[440px] md:grid-cols-[1fr_1.05fr]"
        >
          <div className="flex min-w-0 flex-col justify-between gap-8 p-6 sm:p-8 md:p-10">
            <p className="font-mono text-xs text-muted">{active.year} · {active.role}</p>
            <div>
              <h3 className="text-4xl font-semibold tracking-tight sm:text-5xl">{active.title}</h3>
              <p className="mt-3 max-w-md text-base leading-relaxed text-fg/75 sm:text-lg">{active.tagline}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {active.stack.map((skill) => (
                  <li key={skill} className="rounded-md border border-line bg-bg/50 px-2.5 py-1 font-mono text-xs text-muted">{skill}</li>
                ))}
              </ul>
            </div>
            <p className="font-mono text-sm text-accent-strong">open project <span aria-hidden="true">↗</span></p>
          </div>
          <ProjectMedia
            project={active}
            index={selected}
            sizes="(max-width: 767px) 90vw, 50vw"
            className="mx-5 mb-5 flex h-52 min-h-0 sm:mx-8 sm:mb-8 sm:h-72 md:mx-0 md:mb-0 md:mr-8 md:h-auto md:min-h-[380px] md:self-stretch"
          />
        </Link>
      </div>
    </div>
  );
}
