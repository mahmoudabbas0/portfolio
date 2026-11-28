import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getProject, site } from "@/content/site";
import { ProjectOverlay } from "@/components/projects/project-overlay";
import { ProjectDetail } from "@/components/projects/project-detail";

export function generateStaticParams() {
  return site.projects.map((p) => ({ slug: p.slug }));
}

/** Intercepted: clicking a card on the home page opens the project as an overlay. */
export default function ProjectModal({ params }: PageProps<"/projects/[slug]">) {
  return (
    <Suspense fallback={<div role="status" className="fixed inset-0 z-[100] grid place-items-center bg-bg/80 font-mono text-sm text-accent-strong backdrop-blur-sm">Opening project…</div>}>
      <ProjectModalContent params={params} />
    </Suspense>
  );
}

async function ProjectModalContent({ params }: Pick<PageProps<"/projects/[slug]">, "params">) {
  const { slug } = await params;
  const found = getProject(slug);
  if (!found) notFound();
  return (
    <ProjectOverlay slug={slug}>
      <ProjectDetail project={found.project} index={found.index} />
    </ProjectOverlay>
  );
}
