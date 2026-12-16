import type { Metadata } from "next";
import { Reveal } from "@/components/Reveal";
import { projects, site } from "@/lib/site";
import { ProjectCard } from "@/components/ProjectCard";

export const metadata: Metadata = {
  title: "Projects & Development Portfolio",
  description:
    "Software development projects by Abizera Dieu Merci Amen (ADMA PRO), including web applications, system concepts, and practical digital solutions built in Rwanda.",
  alternates: { canonical: "/projects" },
  openGraph: {
    type: "website",
    title: "Projects & Development Portfolio | ADMA PRO",
    description:
      "Explore software projects and development work by ADMA PRO (Abizera Dieu Merci Amen), from live systems to concepts in development.",
    url: "/projects",
    images: [{ url: site.ogImage, width: 1200, height: 630, alt: "ADMA PRO projects portfolio" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Projects & Development Portfolio | ADMA PRO",
    description:
      "Explore software projects and development work by ADMA PRO (Abizera Dieu Merci Amen).",
    images: [site.ogImage],
  },
};

export default function ProjectsPage() {
  const software = projects.filter((p) => p.category === "software");
  const concepts = projects.filter((p) => p.category === "concept");

  return (
    <>
      <section className="border-b border-line relative overflow-hidden grain">
        <div className="absolute inset-0 grid-line-bg" aria-hidden="true" />
        <div className="hero-glow absolute -top-24 right-[-5%] h-[420px] w-[420px] rounded-full bg-accent/10 blur-3xl" aria-hidden="true" />
        <div className="container-shell relative py-20 md:py-28">
          <Reveal>
          <p className="section-label">Development Portfolio</p>
          <h1 className="mt-6 text-[clamp(2.2rem,5.5vw,4rem)] font-semibold leading-[1.05] tracking-[-0.03em] max-w-[900px]">
            Building software that solves real problems.
          </h1>
          <p className="mt-8 max-w-[720px] text-[1.08rem] leading-8 text-muted">
            A collection of projects I&apos;ve built and concepts I&apos;m developing ΓÇö from
            web applications to system designs. Each project reflects my approach:
            understand the problem, build with care, and keep improving.
          </p>
          </Reveal>
        </div>
      </section>

      <section className="py-20 md:py-24 border-b border-line">
        <div className="container-shell">
          <div className="flex items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-[0.72rem] tracking-[0.2em] uppercase text-accent font-semibold">Built &amp; Shipped</p>
              <h2 className="mt-3 text-2xl md:text-3xl font-semibold tracking-tight">Software Projects</h2>
            </div>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {software.map((p, i) => (
              <Reveal key={p.slug} delay={i * 100}>
                <ProjectCard project={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-24">
        <div className="container-shell">
          <div className="flex items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-[0.72rem] tracking-[0.2em] uppercase text-accent font-semibold">In Progress / Planned</p>
              <h2 className="mt-3 text-2xl md:text-3xl font-semibold tracking-tight">Concepts &amp; Products in Development</h2>
              <p className="mt-4 text-muted max-w-2xl leading-7">
                These are product ideas and systems I&apos;m actively designing and developing. They are presented
                honestly as concepts or works in progress.
              </p>
            </div>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {concepts.map((p, i) => (
              <Reveal key={p.slug} delay={i * 100}>
                <ProjectCard project={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
