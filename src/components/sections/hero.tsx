import { site } from "@/content/site";
import { HeroCanvas } from "@/components/hero/hero-canvas";

/**
 * Hero: copy on the left, zero-gravity UI toys (R3F) filling the stage.
 * The section is 200vh with a sticky stage — scrolling scatters the toys before About arrives.
 */
export function Hero() {
  const [firstName, ...lastName] = site.name.split(" ");
  return (
    <section id="hero" className="relative md:h-[200vh] motion-reduce:md:h-dvh">
      <div className="relative min-h-svh overflow-hidden md:sticky md:top-0 md:h-dvh md:min-h-0">
        <HeroCanvas />

        <div className="pointer-events-none relative z-10 mx-auto flex min-h-svh max-w-6xl items-center px-4 pb-12 pt-(--header-h) sm:px-8 md:h-full md:min-h-0 md:pb-0">
          <div data-hero-copy className="pointer-events-auto max-w-xl">
            <p className="font-mono text-sm text-accent-strong">$ whoami</p>
            <h1 className="mt-4 text-[clamp(2.6rem,10vw,4.5rem)] font-semibold leading-[1.04] tracking-tight sm:text-7xl">
              {firstName} <span className="hero-name-accent">{lastName.join(" ")}</span>
            </h1>
            <p className="mt-3 font-mono text-lg text-muted">
              {site.role}
              <span className="cursor-blink text-accent-strong">_</span>
            </p>
            <p className="mt-8 max-w-md text-lg text-fg/80">{site.tagline}</p>
            <div className="mt-10 flex flex-wrap gap-4 font-mono text-sm">
              <a href="#projects" className="hero-primary rounded-md px-5 py-3 font-medium text-accent-ink">
                ./view-projects
              </a>
              <a href="#contact" className="rounded-md border border-line bg-bg/40 px-5 py-3 backdrop-blur hover:border-accent">
                ./contact
              </a>
            </div>
            <p className="mt-6 hidden font-mono text-xs text-muted md:block">
              psst — press <kbd className="rounded border border-line px-1.5 py-0.5 text-fg">Ctrl K</kbd> to talk to my
              terminal, or poke the toys →
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
