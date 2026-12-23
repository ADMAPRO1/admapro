import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Code2, Palette, Film, Music2 } from "@/components/icons";
import { site, projects, disciplines } from "@/lib/site";
import { ProjectCard } from "@/components/ProjectCard";
import { Reveal } from "@/components/Reveal";
import { Marquee } from "@/components/Marquee";

const disciplineIcons = [Code2, Palette, Film, Music2];

export default function Home() {
  const featured = projects.slice(0, 3);

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-line grain">
        <div className="absolute inset-0 grid-line-bg" aria-hidden="true" />
        <div className="hero-glow absolute -top-24 right-[-5%] h-[560px] w-[560px] rounded-full bg-accent/15 blur-3xl" aria-hidden="true" />
        <div className="absolute bottom-[-10%] left-[8%] h-[320px] w-[320px] rounded-full bg-accent/10 blur-3xl" aria-hidden="true" />
        <div className="hero-orbit hidden lg:block" style={{ width: 420, height: 420, top: "8%", right: "8%" }} aria-hidden="true" />
        <div className="hero-orbit hidden lg:block" style={{ width: 180, height: 180, top: "18%", right: "28%", animationDelay: "-6s" }} aria-hidden="true" />

        <div className="container-shell relative py-20 md:py-28 lg:py-32">
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-10 items-end">
            <div className="lg:col-span-7">
              <p className="section-label fade-up">
                <span>{site.name}</span>
                <span className="text-muted/50">┬╖</span>
                <span className="text-muted normal-case tracking-normal font-medium">
                  {site.location}
                </span>
              </p>

              <h1 className="mt-7 display-title text-fg max-w-[980px]">
                <span className="hero-line"><span>Technology</span></span>
                <span className="hero-line">
                  <span>
                    <span className="text-accent accent-glow">Meets</span>{" "}
                    <span className="text-stroke">Creativity.</span>
                  </span>
                </span>
              </h1>

              <p className="mt-8 max-w-[640px] text-[1.05rem] md:text-[1.15rem] leading-8 text-muted fade-up fade-up-d2">
                I&apos;m <span className="text-fg">{site.fullName}</span>, a
                multidisciplinary creative technologist passionate about building
                digital experiences, developing software, designing visual
                identities, and creating meaningful digital content.
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-4 fade-up fade-up-d3">
                <Link href="/projects" className="btn-primary">
                  Explore My Work <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <Link href="/contact" className="btn-secondary">
                  Let&apos;s Connect
                </Link>
              </div>

              <div className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-3 text-[0.82rem] text-muted fade-up fade-up-d4">
                <span className="text-muted/60 uppercase tracking-[0.16em] text-[0.68rem]">
                  Find me on
                </span>
                <a
                  href={site.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-fg transition-colors"
                >
                  GitHub <ArrowUpRight size={14} aria-hidden="true" />
                </a>
                <a
                  href={site.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-fg transition-colors"
                >
                  LinkedIn <ArrowUpRight size={14} aria-hidden="true" />
                </a>
                <a
                  href={site.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-fg transition-colors"
                >
                  Instagram <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 fade-up fade-up-d2">
              <div className="portrait-frame relative mx-auto max-w-[480px] lg:max-w-none">
                <div className="absolute -inset-3 border border-line/60 rounded-sm" aria-hidden="true" />
                <div className="absolute -top-3 -left-3 h-10 w-10 border-t-2 border-l-2 border-accent" aria-hidden="true" />
                <div className="absolute -bottom-3 -right-3 h-10 w-10 border-b-2 border-r-2 border-accent" aria-hidden="true" />
                <div className="float-slow absolute -right-5 top-10 hidden md:block bg-bg-elev/90 border border-line px-4 py-3 backdrop-blur-sm" aria-hidden="true">
                  <p className="text-[0.62rem] tracking-[0.18em] uppercase text-muted">Based in</p>
                  <p className="text-[0.9rem] text-fg mt-1">Rwanda</p>
                </div>
                <div className="relative aspect-[4/5] overflow-hidden bg-bg-elev">
                  <Image
                    src={site.portrait}
                    alt={`Portrait of ${site.fullName} (${site.name}), Creative Technologist` }
                    fill
                    priority
                    className="portrait-img object-cover"
                    sizes="(max-width: 1024px) 90vw, 40vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-bg/80 via-transparent to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <p className="text-[0.7rem] tracking-[0.2em] uppercase text-accent font-semibold">
                      {site.title}
                    </p>
                    <p className="mt-1 text-lg font-medium text-fg">{site.fullName}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <Marquee items={["Developer", "Designer", "Video Editor", "Content Creator", "Creative Technologist", "ADMA PRO"]} />
      </section>

      {/* INTRO */}
      <section className="py-20 md:py-28 border-b border-line">
        <div className="container-shell grid gap-12 lg:grid-cols-12 items-start">
          <Reveal className="lg:col-span-5">
            <p className="section-label">About</p>
            <h2 className="section-heading">Building with purpose, learning with intent.</h2>
          </Reveal>
          <Reveal className="lg:col-span-6 lg:col-start-7" delay={120}>
            <p className="text-[1.05rem] leading-8 text-muted">
              I&apos;m a creative technologist based in Rwanda, driven by the belief that
              technology and design are stronger together. My work spans software
              development, visual design, and digital media ΓÇö each discipline
              informing the other.
            </p>
            <p className="mt-5 text-[1.05rem] leading-8 text-muted">
              I&apos;m focused on building useful digital products, sharpening my
              craft, and growing into a professional who creates meaningful
              experiences for people and businesses.
            </p>
            <Link
              href="/about"
              className="mt-8 inline-flex items-center gap-2 text-[0.9rem] font-semibold text-accent hover:text-accent-2 transition-colors"
            >
              More about me <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* DISCIPLINES */}
      <section className="py-20 md:py-28 border-b border-line bg-[#090a0d]">
        <div className="container-shell">
          <Reveal>
            <p className="section-label">What I Do</p>
            <h2 className="section-heading section-heading-wide">
              Four disciplines. One creative vision.
            </h2>
            <p className="section-lead">
              I work across technology and creative media, bringing ideas to life
              from concept to finished product.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {disciplines.map((d, i) => {
              const Icon = disciplineIcons[i];
              return (
                <Reveal key={d.title} delay={i * 90}>
                  <div className="card-surface p-7 h-full">
                    <div className="w-11 h-11 flex items-center justify-center rounded bg-accent/10 text-accent mb-6">
                      <Icon size={22} aria-hidden="true" />
                    </div>
                    <h3 className="text-[1.1rem] font-semibold text-fg leading-snug">
                      {d.title}
                    </h3>
                    <p className="mt-3 text-[0.88rem] leading-7 text-muted">
                      {d.description}
                    </p>
                    <ul className="mt-5 space-y-2">
                      {d.points.map((p) => (
                        <li key={p} className="flex items-start gap-2 text-[0.8rem] text-muted/90">
                          <span className="mt-[0.45rem] h-1 w-1 rounded-full bg-accent flex-shrink-0" aria-hidden="true" />
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* SELECTED WORK */}
      <section className="py-20 md:py-28 border-b border-line">
        <div className="container-shell">
          <Reveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <p className="section-label">Selected Work</p>
              <h2 className="section-heading">Projects built with intent.</h2>
              <p className="section-lead">
                A selection of software projects and concepts I&apos;m building and exploring.
              </p>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-[0.9rem] font-semibold text-fg hover:text-accent transition-colors shrink-0"
            >
              View all projects <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </Reveal>

          <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {featured.map((p, i) => (
              <Reveal key={p.slug} delay={i * 100}>
                <ProjectCard project={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CREATIVE TEASER */}
      <section className="py-20 md:py-28 border-b border-line bg-[#090a0d]">
        <div className="container-shell grid gap-12 lg:grid-cols-12 items-center">
          <Reveal className="lg:col-span-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="card-surface aspect-[4/5] bg-bg-elev rounded-sm flex items-end p-6">
                <div>
                  <p className="text-[0.68rem] tracking-[0.18em] uppercase text-accent">Graphic Design</p>
                  <p className="mt-2 text-sm text-muted">Branding &amp; visual identity</p>
                </div>
              </div>
              <div className="card-surface aspect-[4/5] bg-[#10131a] rounded-sm flex items-end p-6 mt-8">
                <div>
                  <p className="text-[0.68rem] tracking-[0.18em] uppercase text-accent">Video &amp; Content</p>
                  <p className="mt-2 text-sm text-muted">Stories in motion</p>
                </div>
              </div>
            </div>
            <p className="mt-4 text-[0.75rem] text-muted/60 italic">
              Creative portfolio samples will be added here as projects are documented.
            </p>
          </Reveal>
          <Reveal className="lg:col-span-5 lg:col-start-8" delay={120}>
            <p className="section-label">Creative Work</p>
            <h2 className="section-heading">Beyond the code.</h2>
            <p className="section-lead">
              Design, video, and content are where I explore ideas visually and
              tell stories that connect. I bring the same care to a poster as I
              do to a product.
            </p>
            <Link href="/creative" className="btn-secondary mt-8">
              Explore Creative Work <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-28">
        <div className="container-shell">
          <Reveal>
            <div className="relative overflow-hidden border border-line bg-bg-elev p-10 md:p-16 grain">
              <div className="absolute top-0 right-0 h-full w-1/2 bg-gradient-to-l from-accent/10 to-transparent" aria-hidden="true" />
              <div className="absolute -right-16 -top-16 w-64 h-64 border border-accent/15 rounded-full" aria-hidden="true" />
              <div className="relative max-w-2xl">
                <p className="section-label">Let&apos;s Work Together</p>
                <h2 className="section-heading section-heading-wide">
                  Have an idea? <span className="text-accent">Let&apos;s build it.</span>
                </h2>
                <p className="section-lead">
                  Whether you need a website, a visual identity, video content, or a
                  digital product ΓÇö I&apos;m open to meaningful projects and collaborations.
                </p>
                <div className="mt-10 flex flex-wrap gap-4">
                  <Link href="/contact" className="btn-primary">
                    Start a Conversation <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                  <a
                    href={site.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary"
                  >
                    View GitHub <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}



