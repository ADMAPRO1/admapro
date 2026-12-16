import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Github, ExternalLink, Layers, Target, Wrench, AlertCircle } from "@/components/icons";
import { projects, site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  const url = `/projects/${project.slug}`;
  return {
    title: `${project.name} — Project by ${site.name}`,
    description: project.summary,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title: `${project.name} | ${site.name}`,
      description: project.summary,
      url,
      images: [{ url: site.ogImage, width: 1200, height: 630, alt: `${project.name} — ${site.name}` }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.name} | ${site.name}`,
      description: project.summary,
      images: [site.ogImage],
    },
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const statusClass =
    project.status === "Live"
      ? "status-live"
      : project.status === "In Development"
        ? "status-dev"
        : "status-concept";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": `${site.url}/projects/${project.slug}#project`,
    name: project.name,
    description: project.summary,
    url: `${site.url}/projects/${project.slug}`,
    author: { "@id": `${site.url}/#person` },
    creator: { "@id": `${site.url}/#person` },
    keywords: project.technologies.join(", "),
  };

  return (
    <>
      <section className="border-b border-line relative overflow-hidden">
        <div className="absolute inset-0 grid-line-bg" aria-hidden="true" />
        <div className="container-shell relative py-16 md:py-24">
          <Reveal>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-[0.85rem] text-muted hover:text-fg transition-colors mb-8"
          >
            <ArrowLeft size={15} aria-hidden="true" /> Back to projects
          </Link>
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className={`tag ${statusClass}`}>{project.status}</span>
            <span className="tag">{project.category === "software" ? "Software Project" : "Concept / In Development"}</span>
          </div>
          <h1 className="text-[clamp(2rem,5vw,3.8rem)] font-semibold leading-[1.08] tracking-[-0.03em] max-w-[960px]">
            {project.name}
          </h1>
          <p className="mt-6 max-w-[760px] text-[1.08rem] leading-8 text-muted">
            {project.summary}
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
                Live Project <ExternalLink size={16} aria-hidden="true" />
              </a>
            )}
            {project.apiUrl && (
              <a href={project.apiUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                API Endpoint <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            )}
            {project.githubUrl && (
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                <Github size={16} aria-hidden="true" /> GitHub
              </a>
            )}
          </div>
          </Reveal>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container-shell grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8 space-y-10">
            <Reveal><div className="card-surface p-8 md:p-10">
              <div className="flex items-center gap-3 mb-4">
                <AlertCircle size={18} className="text-accent" aria-hidden="true" />
                <h2 className="text-[1.2rem] font-semibold">The Problem</h2>
              </div>
              <p className="text-muted leading-8">{project.problem}</p>
            </div></Reveal>

            <Reveal delay={40}><div className="card-surface p-8 md:p-10">
              <div className="flex items-center gap-3 mb-4">
                <Target size={18} className="text-accent" aria-hidden="true" />
                <h2 className="text-[1.2rem] font-semibold">Objectives</h2>
              </div>
              <ul className="space-y-3">
                {project.objectives.map((o) => (
                  <li key={o} className="flex items-start gap-3 text-muted leading-7">
                    <span className="mt-[0.6rem] h-1.5 w-1.5 rounded-full bg-accent flex-shrink-0" aria-hidden="true" />
                    <span>{o}</span>
                  </li>
                ))}
              </ul>
            </div></Reveal>

            <Reveal delay={80}><div className="card-surface p-8 md:p-10">
              <div className="flex items-center gap-3 mb-4">
                <Wrench size={18} className="text-accent" aria-hidden="true" />
                <h2 className="text-[1.2rem] font-semibold">My Contribution &amp; Process</h2>
              </div>
              <p className="text-muted leading-8">{project.contribution}</p>
              <div className="mt-8 border-t border-line pt-6">
                <h3 className="text-[0.78rem] font-semibold tracking-[0.16em] uppercase text-muted mb-4">Key Highlights</h3>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {project.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-3 text-[0.92rem] text-muted">
                      <span className="mt-[0.55rem] h-1 w-1 rounded-full bg-accent flex-shrink-0" aria-hidden="true" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div></Reveal>

            <Reveal delay={120}><div className="card-surface p-8 md:p-10">
              <div className="flex items-center gap-3 mb-4">
                <Layers size={18} className="text-accent" aria-hidden="true" />
                <h2 className="text-[1.2rem] font-semibold">Screenshots &amp; Preview</h2>
              </div>
              <div className="aspect-[16/9] bg-[#0f1116] border border-line rounded-sm flex items-center justify-center p-8">
                <div className="text-center max-w-md">
                  <p className="text-[0.72rem] tracking-[0.2em] uppercase text-accent mb-3">Project Preview</p>
                  <p className="text-muted text-[0.92rem] leading-7">
                    Screenshots for this project will be added as they are documented.
                    {project.liveUrl ? " You can view the live project using the link above." : ""}
                  </p>
                </div>
              </div>
            </div></Reveal>

            <Reveal delay={160}><div className="card-surface p-8 md:p-10">
              <h2 className="text-[1.2rem] font-semibold mb-4">Challenges &amp; Learnings</h2>
              <p className="text-muted leading-8">
                Building this project involved working through real-world constraints around design, data flow,
                and usability. Each challenge was an opportunity to learn, debug, and make better technical
                decisions. Detailed case-study notes will be added as the project documentation grows.
              </p>
            </div></Reveal>
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <Reveal delay={100}><div className="card-surface p-7">
              <h3 className="text-[0.72rem] font-semibold tracking-[0.18em] uppercase text-muted mb-4">Project Status</h3>
              <span className={`tag ${statusClass}`}>{project.status}</span>
              <p className="mt-4 text-[0.88rem] text-muted leading-7">
                {project.status === "Live"
                  ? "This project is live and accessible."
                  : project.status === "In Development"
                    ? "This project is actively being developed. Features and details may evolve."
                    : "This is a project concept currently in planning/design."}
              </p>
            </div></Reveal>

            <Reveal delay={150}><div className="card-surface p-7">
              <h3 className="text-[0.72rem] font-semibold tracking-[0.18em] uppercase text-muted mb-4">Technologies</h3>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((t) => (
                  <span key={t} className="tag">{t}</span>
                ))}
              </div>
            </div></Reveal>

            <Reveal delay={200}><div className="card-surface p-7">
              <h3 className="text-[0.72rem] font-semibold tracking-[0.18em] uppercase text-muted mb-4">Links</h3>
              <ul className="space-y-3 text-[0.9rem]">
                {project.liveUrl && (
                  <li>
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-muted hover:text-accent transition-colors">
                      Live project <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  </li>
                )}
                {project.apiUrl && (
                  <li>
                    <a href={project.apiUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-muted hover:text-accent transition-colors">
                      Backend API <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  </li>
                )}
                {project.githubUrl && (
                  <li>
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-muted hover:text-accent transition-colors">
                      GitHub (ADMAPRO1) <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  </li>
                )}
                {!project.liveUrl && !project.apiUrl && (
                  <li className="text-muted/60">Public links will be added when available.</li>
                )}
              </ul>
            </div></Reveal>

            <Reveal delay={250}><div className="card-surface p-7">
              <h3 className="text-[0.72rem] font-semibold tracking-[0.18em] uppercase text-muted mb-4">Built by</h3>
              <p className="text-fg font-medium">{site.fullName}</p>
              <p className="text-[0.85rem] text-accent">{site.name}</p>
              <p className="text-[0.85rem] text-muted mt-1">{site.location}</p>
            </div></Reveal>
          </aside>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}