import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { ArrowRight, Palette, Film, PenTool, Music2, Camera } from "@/components/icons";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Creative Portfolio",
  description:
    "Creative work by Abizera Dieu Merci Amen (ADMA PRO) across graphic design, video editing, content creation, and audio/media interests.",
  alternates: { canonical: "/creative" },
  openGraph: {
    type: "website",
    title: "Creative Portfolio | ADMA PRO",
    description:
      "Graphic design, video editing, content creation, and creative media by ADMA PRO (Abizera Dieu Merci Amen).",
    url: "/creative",
    images: [{ url: site.ogImage, width: 1200, height: 630, alt: "ADMA PRO creative portfolio" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Creative Portfolio | ADMA PRO",
    description:
      "Graphic design, video editing, content creation, and creative media by ADMA PRO.",
    images: [site.ogImage],
  },
};

const categories = [
  {
    icon: Palette,
    name: "Graphic Design",
    description:
      "Branding, promotional graphics, marketing materials, and digital artwork built around clear visual communication.",
    items: ["Branding & identity", "Business cards", "Promotional graphics", "Marketing materials", "Digital artwork"],
  },
  {
    icon: Film,
    name: "Video Editing",
    description:
      "Edited video content for promotions, social media, and storytelling ΓÇö with attention to pacing, mood, and message.",
    items: ["Promotional videos", "Social media edits", "Creative video projects", "Visual storytelling"],
  },
  {
    icon: PenTool,
    name: "Content Creation",
    description:
      "Digital content designed to inform, engage, and represent ideas with consistency and purpose.",
    items: ["Digital content", "Creative campaigns", "Social media production"],
  },
  {
    icon: Music2,
    name: "Audio & Performance",
    description:
      "A creative outlet through sound ΓÇö from DJ performance and mixing to sound engineering interests and drumming.",
    items: ["DJ performances", "Music mixing", "Sound engineering interests", "Drumming"],
  },
];

const placeholders = [
  { label: "Brand Identity", category: "Graphic Design", tone: "from-[#182231] to-[#0f131a]" },
  { label: "Promotional Poster", category: "Graphic Design", tone: "from-[#1a1f2a] to-[#101318]" },
  { label: "Social Media Visual", category: "Graphic Design", tone: "from-[#16202e] to-[#0e1218]" },
  { label: "Video Edit", category: "Video Editing", tone: "from-[#141b24] to-[#0c0f14]" },
  { label: "Content Piece", category: "Content Creation", tone: "from-[#1b2230] to-[#0f131a]" },
  { label: "Audio / Mix Session", category: "Audio & Performance", tone: "from-[#151c28] to-[#0d1016]" },
];

export default function CreativePage() {
  return (
    <>
      <section className="border-b border-line relative overflow-hidden grain">
        <div className="absolute inset-0 grid-line-bg" aria-hidden="true" />
        <div className="hero-glow absolute -top-24 right-[-5%] h-[420px] w-[420px] rounded-full bg-accent/10 blur-3xl" aria-hidden="true" />
        <div className="container-shell relative py-20 md:py-28">
          <Reveal>
          <p className="section-label">Creative Portfolio</p>
          <h1 className="mt-6 text-[clamp(2.2rem,5.5vw,4rem)] font-semibold leading-[1.05] tracking-[-0.03em] max-w-[900px]">
            Design. Motion. <span className="text-accent">Story.</span>
          </h1>
          <p className="mt-8 max-w-[720px] text-[1.08rem] leading-8 text-muted">
            Beyond code, I create visual and media work that communicates ideas with
            clarity and character. This space brings together my graphic design,
            video editing, content creation, and audio interests.
          </p>
          </Reveal>
        </div>
      </section>

      <section className="py-20 md:py-28 border-b border-line">
        <div className="container-shell">
          <p className="section-label">Disciplines</p>
          <h2 className="section-heading section-heading-wide">Creative work across mediums.</h2>
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {categories.map((c, i) => {
              const Icon = c.icon;
              return (
                <Reveal key={c.name} delay={i * 90}><div className="card-surface p-8 h-full">
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 flex items-center justify-center rounded bg-accent/10 text-accent flex-shrink-0">
                      <Icon size={22} aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-[1.2rem] font-semibold text-fg">{c.name}</h3>
                      <p className="mt-2 text-[0.92rem] leading-7 text-muted">{c.description}</p>
                    </div>
                  </div>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {c.items.map((item) => (
                      <li key={item} className="tag">{item}</li>
                    ))}
                  </ul>
                </div></Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 border-b border-line bg-[#090a0d]">
        <div className="container-shell">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="section-label">Gallery</p>
              <h2 className="section-heading">Selected creative work.</h2>
              <p className="section-lead">
                A curated gallery of creative projects. Real work samples will be added here as they are documented.
              </p>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {placeholders.map((p, i) => (
              <Reveal key={p.label} delay={i * 80}>
              <div className="gallery-card group relative aspect-[4/5] overflow-hidden border border-line bg-bg-elev rounded-sm">
                <div className={`gallery-bg absolute inset-0 bg-gradient-to-br ${p.tone}`} />
                <div className="absolute inset-0 grid-line-bg opacity-60" aria-hidden="true" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="gallery-icon-wrap w-14 h-14 rounded-full border border-white/10 flex items-center justify-center text-muted/50">
                    <Camera size={22} aria-hidden="true" />
                  </div>
                </div>
                <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black/80 via-black/30 to-transparent">
                  <p className="text-[0.65rem] tracking-[0.18em] uppercase text-accent font-semibold">
                    {p.category}
                  </p>
                  <p className="mt-2 text-[1rem] font-medium text-fg">{p.label}</p>
                  <p className="mt-1 text-[0.78rem] text-muted/80">Work sample coming soon</p>
                </div>
              </div>
              </Reveal>
            ))}
          </div>

          <p className="mt-8 text-[0.82rem] text-muted/70">
            Note: This gallery uses labeled placeholders. Only real, documented work will be added ΓÇö no fabricated client projects.
          </p>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-shell">
          <div className="border border-line bg-bg-elev p-10 md:p-14 flex flex-col md:flex-row items-start md:items-end justify-between gap-8">
            <div>
              <p className="section-label">Collaborate</p>
              <h2 className="section-heading section-heading-wide">Need creative work that stands out?</h2>
              <p className="section-lead">
                I&apos;m available for design, video editing, and content projects. Let&apos;s create something meaningful.
              </p>
            </div>
            <Link href="/contact" className="btn-primary shrink-0">
              Start a Project <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
