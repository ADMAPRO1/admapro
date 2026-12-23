import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { ArrowRight, ArrowUpRight, Code2, Palette, Compass, Target } from "@/components/icons";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Abizera Dieu Merci Amen",
  description:
    "Learn about Abizera Dieu Merci Amen (ADMA PRO), a creative technologist from Rwanda working across software development, web technologies, graphic design, video editing, and digital content creation.",
  alternates: { canonical: "/about" },
  openGraph: {
    type: "profile",
    title: "About Abizera Dieu Merci Amen | ADMA PRO",
    description:
      "The person behind ADMA PRO — a creative technologist from Rwanda building at the intersection of software, design, and digital media.",
    url: "/about",
    images: [
      {
        url: site.ogImage,
        width: 1200,
        height: 630,
        alt: "ADMA PRO — Abizera Dieu Merci Amen",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Abizera Dieu Merci Amen | ADMA PRO",
    description:
      "The person behind ADMA PRO — a creative technologist from Rwanda building at the intersection of software, design, and digital media.",
    images: [site.ogImage],
  },
};

const focusAreas = [
  {
    icon: Code2,
    title: "Technology & Development",
    text: "I build web experiences and software with an interest in practical problem-solving, clean structure, and continuous learning. My work includes frontend development, PHP/MySQL applications, and exploring AI-powered tools.",
  },
  {
    icon: Palette,
    title: "Design & Visual Communication",
    text: "I create graphics and visual identities that communicate clearly. From branding to promotional materials, I care about composition, detail, and visuals that feel intentional.",
  },
  {
    icon: Compass,
    title: "Creative Media",
    text: "Video editing, content creation, and audio are part of how I tell stories. I enjoy shaping ideas into media that feels engaging and purposeful.",
  },
  {
    icon: Target,
    title: "Direction",
    text: "I'm focused on growing as a multidisciplinary professional, building useful digital products, and contributing to projects that bring real value to people and businesses.",
  },
];

const values = [
  { title: "Craft over noise", text: "I prefer work that is clear, useful, and well-made over work that just looks busy." },
  { title: "Learn by building", text: "I grow my skills through real projects, experimentation, and steady improvement." },
  { title: "Technology + creativity", text: "I believe the best digital work happens when logic and imagination support each other." },
  { title: "Honest progress", text: "I value showing real work, real growth, and real ambition without exaggeration." },
];

export default function AboutPage() {
  const profilePageJsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${site.url}/about#profilepage`,
    url: `${site.url}/about`,
    name: `About ${site.fullName} (${site.name})`,
    description:
      "Profile page for Abizera Dieu Merci Amen (ADMA PRO), a creative technologist from Rwanda.",
    mainEntity: { "@id": `${site.url}/#person` },
  };

  return (
    <>
      <section className="border-b border-line relative overflow-hidden grain">
        <div className="absolute inset-0 grid-line-bg" aria-hidden="true" />
        <div className="hero-glow absolute -top-24 right-[-5%] h-[420px] w-[420px] rounded-full bg-accent/10 blur-3xl" aria-hidden="true" />
        <div className="container-shell relative py-20 md:py-28">
          <Reveal>
          <p className="section-label">About</p>
          <h1 className="mt-6 text-[clamp(2.2rem,5.5vw,4rem)] font-semibold leading-[1.05] tracking-[-0.03em] max-w-[900px]">
            The person behind <span className="text-accent">ADMA PRO</span>.
          </h1>
          <p className="mt-8 max-w-[720px] text-[1.08rem] leading-8 text-muted">
            I&apos;m {site.fullName} — a multidisciplinary creative technologist based in {site.location}.
            I work where software, design, and digital media meet, building experiences that are both
            functional and visually considered.
          </p>
          </Reveal>
        </div>
      </section>

      <section className="py-20 md:py-28 border-b border-line">
        <div className="container-shell grid gap-14 lg:grid-cols-12 items-start">
          <Reveal className="lg:col-span-5">
            <div className="relative max-w-[480px]">
              <div className="absolute -top-3 -left-3 h-10 w-10 border-t-2 border-l-2 border-accent" aria-hidden="true" />
              <div className="relative aspect-[4/5] overflow-hidden bg-bg-elev border border-line">
                <Image
                  src={site.portraitAbout}
                  alt={`Portrait of ${site.fullName} (${site.name}), Creative Technologist`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 90vw, 40vw"
                />
              </div>
              <div className="mt-5 p-5 border border-line bg-bg-elev">
                <p className="text-[0.7rem] tracking-[0.18em] uppercase text-muted">Official Identity</p>
                <p className="mt-2 text-lg font-medium text-fg">{site.fullName}</p>
                <p className="text-[0.9rem] text-accent">{site.name}</p>
                <p className="mt-3 text-[0.85rem] text-muted">{site.title} · {site.location}</p>
              </div>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-6 lg:col-start-7" delay={120}>
            <p className="section-label">My Story</p>
            <h2 className="section-heading">Curious about how things work. Driven to build what matters.</h2>
            <div className="mt-8 space-y-5 text-[1.02rem] leading-8 text-muted">
              <p>
                My name is <span className="text-fg">{site.fullName}</span>, known professionally as{" "}
                <span className="text-fg">{site.name}</span>. I&apos;m a creative technologist from Rwanda with
                a growing passion for building digital experiences that solve real problems and communicate clearly.
              </p>
              <p>
                My journey sits at the crossroads of technology and creativity. Through my software engineering
                education and self-driven learning, I&apos;ve been developing skills in web development, programming,
                and building practical digital solutions. I enjoy understanding how systems work — and turning that
                understanding into products people can actually use.
              </p>
              <p>
                Alongside development, I&apos;m deeply drawn to visual design and digital media. Graphic design, video
                editing, and content creation give me another way to solve problems: through clarity, composition,
                and storytelling. For me, code and creativity are not separate paths — they strengthen each other.
              </p>
              <p>
                I&apos;m continuously learning, building projects, and refining my craft. My ambition is to create
                useful digital products and meaningful experiences that reflect both technical thinking and creative
                care.
              </p>
            </div>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link href="/projects" className="btn-primary">
                See My Work <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <a
                href={site.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                GitHub Profile <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-20 md:py-28 border-b border-line bg-[#090a0d]">
        <div className="container-shell">
          <p className="section-label">Focus Areas</p>
          <h2 className="section-heading section-heading-wide">What I&apos;m building and exploring.</h2>
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {focusAreas.map((f, i) => {
              const Icon = f.icon;
              return (
                <Reveal key={f.title} delay={i * 90}><div className="card-surface p-8 h-full">
                  <div className="w-11 h-11 flex items-center justify-center rounded bg-accent/10 text-accent mb-5">
                    <Icon size={22} aria-hidden="true" />
                  </div>
                  <h3 className="text-[1.15rem] font-semibold text-fg">{f.title}</h3>
                  <p className="mt-3 text-[0.94rem] leading-7 text-muted">{f.text}</p>
                </div></Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 border-b border-line">
        <div className="container-shell grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="section-label">Working Philosophy</p>
            <h2 className="section-heading">How I approach the work.</h2>
          </div>
          <div className="lg:col-span-7 lg:col-start-6 grid gap-6 sm:grid-cols-2">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 80}>
              <div className="border-t border-line pt-5">
                <p className="text-[0.72rem] tracking-[0.16em] uppercase text-accent mb-3">
                  0{i + 1}
                </p>
                <h3 className="text-[1.02rem] font-semibold text-fg">{v.title}</h3>
                <p className="mt-2 text-[0.9rem] leading-7 text-muted">{v.text}</p>
              </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-shell">
          <div className="border border-line bg-bg-elev p-10 md:p-14 flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div>
              <p className="section-label">Current Goals</p>
              <h2 className="section-heading section-heading-wide">Building forward, one project at a time.</h2>
              <p className="section-lead">
                I&apos;m focused on deepening my development skills, shipping real projects, growing my
                creative portfolio, and taking on opportunities where I can contribute and learn.
              </p>
            </div>
            <Link href="/contact" className="btn-primary shrink-0">
              Get in Touch <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profilePageJsonLd) }}
      />
    </>
  );
}
