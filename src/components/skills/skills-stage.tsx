"use client";

import dynamic from "next/dynamic";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import type { SkillGroup } from "@/content/site";
import { useMediaQuery } from "@/lib/use-media-query";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { CAP_COLORS, type SkillKey } from "./keycap-colors";

// The physics, GLTF, and WebGL bundle is downloaded only after an explicit click.
const KeycapPile = dynamic(() => import("./keycap-pile"), { ssr: false });

export function SkillsStage({ groups }: { groups: SkillGroup[] }) {
  const reducedMotion = useReducedMotion();
  const phone = useMediaQuery("(max-width: 767px)");
  const id = useId();
  const stage = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState(0);
  const [interactive, setInteractive] = useState(false);
  const [running, setRunning] = useState(false);
  const [hovered, setHovered] = useState<SkillKey | null>(null);
  const [mode, setMode] = useState<"play" | "arranged">("play");
  const skills = useMemo<SkillKey[]>(
    () => groups.flatMap((group, index) => group.items.map((name) => ({ name, group: index, groupLabel: group.label }))),
    [groups],
  );
  const active = groups[selected] ?? groups[0];

  const selectWithKeyboard = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next = index;
    if (event.key === "ArrowRight") next = (index + 1) % groups.length;
    else if (event.key === "ArrowLeft") next = (index - 1 + groups.length) % groups.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = groups.length - 1;
    else return;
    event.preventDefault();
    setSelected(next);
    const tabs = event.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>("[role='tab']");
    tabs?.[next]?.focus();
    tabs?.[next]?.scrollIntoView({ block: "nearest", inline: "nearest" });
  };

  useEffect(() => {
    if (!interactive || !stage.current) return;
    const observer = new IntersectionObserver(([entry]) => setRunning(entry.isIntersecting), { threshold: 0.1 });
    observer.observe(stage.current);
    return () => observer.disconnect();
  }, [interactive]);

  return (
    <div>
      {active && (
        <div className="md:hidden">
          <div role="tablist" aria-label="Skill categories" className="flex snap-x snap-mandatory gap-2 overflow-x-auto overscroll-x-contain pb-3">
            {groups.map((group, index) => (
              <button
                key={group.label}
                id={`${id}-tab-${index}`}
                type="button"
                role="tab"
                aria-selected={index === selected}
                aria-controls={`${id}-panel`}
                tabIndex={index === selected ? 0 : -1}
                onClick={() => setSelected(index)}
                onKeyDown={(event) => selectWithKeyboard(event, index)}
                className={`shrink-0 snap-start rounded-xl border px-4 py-3 font-mono text-sm transition-colors ${index === selected ? "border-accent bg-accent font-semibold text-accent-ink" : "border-line bg-surface text-muted"}`}
              >
                {group.label}
              </button>
            ))}
          </div>
          <section id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-tab-${selected}`} className="skill-card mt-4 min-h-56 rounded-2xl border border-line p-5">
            <div className="mb-5 flex items-center gap-3">
              <span className="size-3 rounded-sm border border-line" style={{ background: CAP_COLORS[selected % CAP_COLORS.length].body }} />
              <h3 className="font-mono text-sm text-muted">{active.label}</h3>
            </div>
            <ul className="flex flex-wrap content-start gap-2">
              {active.items.map((skill) => (
                <li key={skill} className="rounded-md border border-line bg-surface-2 px-3 py-1.5 font-mono text-xs text-fg">
                  {skill}
                </li>
              ))}
            </ul>
          </section>
        </div>
      )}

      <div className="hidden gap-5 md:grid md:grid-cols-2 lg:grid-cols-3">
        {groups.map((group, index) => (
          <section key={group.label} className="skill-card rounded-2xl border border-line p-5 sm:p-6">
            <div className="mb-5 flex items-center gap-3">
              <span className="size-3 rounded-sm border border-line" style={{ background: CAP_COLORS[index % CAP_COLORS.length].body }} />
              <h3 className="font-mono text-sm text-muted">{group.label}</h3>
            </div>
            <ul className="flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <li key={skill} className="rounded-md border border-line bg-surface-2 px-3 py-1.5 font-mono text-xs text-fg sm:text-sm">
                  {skill}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      {!reducedMotion && phone === false && (
        <div className="mt-8">
          <button
            type="button"
            onClick={() => setInteractive((value) => !value)}
            aria-expanded={interactive}
            aria-controls="skills-playground"
            className="rounded-md border border-line bg-surface px-4 py-2.5 font-mono text-sm transition-colors hover:border-accent hover:text-accent-strong"
          >
            {interactive ? "Close 3D playground" : "Play with the 3D keycaps ↗"}
          </button>
          {interactive && (
            <div id="skills-playground" ref={stage} className="relative mt-5 h-[min(70vh,580px)] min-h-80 touch-pan-y select-none rounded-2xl border border-line bg-surface-2">
              <KeycapPile skills={skills} running={running} mode={mode} onHover={setHovered} />
              <button
                type="button"
                onClick={() => setMode((value) => value === "play" ? "arranged" : "play")}
                aria-pressed={mode === "arranged"}
                className="absolute right-3 top-3 z-10 rounded-md border border-line bg-bg/85 px-3 py-2 font-mono text-sm backdrop-blur hover:border-accent"
              >
                {mode === "play" ? "Arrange keys" : "Scatter keys"}
              </button>
              <p className="pointer-events-none absolute bottom-3 left-4 font-mono text-xs text-muted" aria-live="polite">
                {hovered ? `${hovered.name} · ${hovered.groupLabel}` : "Drag, throw, click, or type a letter"}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
