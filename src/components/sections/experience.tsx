import { site } from "@/content/site";
// import { CityWalkStage } from "@/components/experience/city-walk-stage";

/** Work and education share one scroll-revealed timeline. */
export function Experience() {
  return (
    <section id="experience" className="paper-section relative px-4 py-24 sm:px-8 md:py-32">
      {/* 3D city walk is paused, not removed. Restore the import and stage when needed.
          <CityWalkStage entries={[...site.experience].reverse()} fallback={timeline} /> */}
      <div className="mx-auto w-full max-w-6xl">
        <p className="mb-10 font-mono text-sm text-muted">
          <span className="text-accent-strong">~/</span>journey
        </p>
        <h2 data-reveal className="mb-4 text-4xl font-semibold tracking-tight sm:text-6xl">
          Experience &amp; education<span className="text-accent-strong">.</span>
        </h2>
        <p data-reveal className="mb-16 max-w-2xl text-lg text-muted">
          From engineering foundations to building products for the web.
        </p>

        <ol data-timeline className="relative space-y-10 pl-8 md:space-y-14 md:pl-0">
          <span aria-hidden="true" className="absolute bottom-0 left-[5px] top-2 w-px bg-line md:left-1/2" />
          <span aria-hidden="true" data-timeline-line className="absolute bottom-0 left-[5px] top-2 w-px origin-top bg-accent md:left-1/2" />
          {site.experience.map((entry, index) => (
            <li key={entry.hash} data-reveal className="relative md:grid md:grid-cols-2 md:gap-16">
              <span
                aria-hidden="true"
                data-timeline-dot
                className="absolute -left-[27px] top-7 z-10 size-[11px] rounded-full bg-accent ring-4 ring-bg md:left-1/2 md:-translate-x-[5px]"
              />
              <article className={`journey-card rounded-2xl border border-line p-6 sm:p-8 ${index % 2 === 0 ? "md:col-start-1" : "md:col-start-2"}`}>
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs uppercase tracking-[0.14em]">
                  <span className="text-accent-strong">{entry.kind}</span>
                  <span className="text-muted">{entry.period}</span>
                </div>
                <h3 className="mt-5 text-2xl font-semibold tracking-tight sm:text-3xl">{entry.role}</h3>
                <p className="mt-2 font-mono text-sm text-muted">{entry.company}{entry.location ? ` · ${entry.location}` : ""}</p>
                <ul className="mt-6 space-y-3 text-sm leading-relaxed text-fg/80 sm:text-base">
                  {entry.points.map((point) => (
                    <li key={point} className="flex gap-3">
                      <span aria-hidden="true" className="font-mono text-accent-strong">+</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
