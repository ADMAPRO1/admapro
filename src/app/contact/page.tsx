import type { Metadata } from "next";
import { Reveal } from "@/components/Reveal";
import { Github, ArrowUpRight, MapPin, Clock } from "@/components/icons";
import { site } from "@/lib/site";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Abizera Dieu Merci Amen (ADMA PRO) for web development, design, video editing, or collaboration opportunities.",
  alternates: { canonical: "/contact" },
  openGraph: {
    type: "website",
    title: "Contact | ADMA PRO",
    description:
      "Connect with ADMA PRO (Abizera Dieu Merci Amen) for projects and collaborations.",
    url: "/contact",
    images: [{ url: site.ogImage, width: 1200, height: 630, alt: "Contact ADMA PRO" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact | ADMA PRO",
    description:
      "Connect with ADMA PRO (Abizera Dieu Merci Amen) for projects and collaborations.",
    images: [site.ogImage],
  },
};

export default function ContactPage() {
  return (
    <>
      <section className="border-b border-line relative overflow-hidden grain">
        <div className="absolute inset-0 grid-line-bg" aria-hidden="true" />
        <div className="hero-glow absolute -top-24 right-[-5%] h-[420px] w-[420px] rounded-full bg-accent/10 blur-3xl" aria-hidden="true" />
        <div className="container-shell relative py-20 md:py-28">
          <Reveal>
          <p className="section-label">Contact</p>
          <h1 className="mt-6 text-[clamp(2.2rem,5.5vw,4rem)] font-semibold leading-[1.05] tracking-[-0.03em] max-w-[900px]">
            Let&apos;s build something <span className="text-accent">meaningful</span>.
          </h1>
          <p className="mt-8 max-w-[720px] text-[1.08rem] leading-8 text-muted">
            Whether you have a project in mind, need a creative service, or just want to
            connect ΓÇö I&apos;d be glad to hear from you. Share the details and I&apos;ll respond
            as soon as I can.
          </p>
          </Reveal>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-shell grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="section-label">Get in Touch</p>
            <h2 className="section-heading">Contact details.</h2>
            <p className="section-lead">
              Reach out through the form or connect with me on my verified profiles.
            </p>

            <div className="mt-10 space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded bg-accent/10 text-accent flex items-center justify-center flex-shrink-0">
                  <MapPin size={18} aria-hidden="true" />
                </div>
                <div>
                  <p className="text-[0.82rem] font-semibold text-fg">Location</p>
                  <p className="text-[0.9rem] text-muted mt-1">{site.location}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded bg-accent/10 text-accent flex items-center justify-center flex-shrink-0">
                  <Clock size={18} aria-hidden="true" />
                </div>
                <div>
                  <p className="text-[0.82rem] font-semibold text-fg">Availability</p>
                  <p className="text-[0.9rem] text-muted mt-1">Open to projects, collaborations, and opportunities.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded bg-accent/10 text-accent flex items-center justify-center flex-shrink-0">
                  <Github size={18} aria-hidden="true" />
                </div>
                <div>
                  <p className="text-[0.82rem] font-semibold text-fg">GitHub</p>
                  <a
                    href={site.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[0.9rem] text-muted hover:text-accent transition-colors mt-1"
                  >
                    github.com/ADMAPRO1 <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-12 pt-8 border-t border-line">
              <p className="text-[0.72rem] font-semibold tracking-[0.18em] uppercase text-muted mb-4">
                Other Platforms
              </p>
              <ul className="space-y-3 text-[0.9rem] text-muted">
                <li className="flex items-center justify-between gap-4 py-2 border-b border-line/60">
                  <span>LinkedIn</span>
                  <a
                    href={site.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-muted hover:text-accent transition-colors text-[0.8rem]"
                  >
                    admapro <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </li>
                <li className="flex items-center justify-between gap-4 py-2 border-b border-line/60">
                  <span>Instagram</span>
                  <a
                    href={site.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-muted hover:text-accent transition-colors text-[0.8rem]"
                  >
                    @m3rci.01 <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </li>
                <li className="flex items-center justify-between gap-4 py-2 border-b border-line/60">
                  <span>YouTube</span>
                  <span className="text-muted/50 text-[0.8rem]">Coming soon</span>
                </li>
                <li className="flex items-center justify-between gap-4 py-2">
                  <span>Email</span>
                  <a
                    href={`mailto:${site.email}`}
                    className="inline-flex items-center gap-2 text-muted hover:text-accent transition-colors text-[0.8rem]"
                  >
                    {site.email}
                  </a>
                </li>
              </ul>
              <p className="mt-5 text-[0.78rem] text-muted/60 leading-6">
                Only verified profile links are shown. More channels will be added as they are confirmed.
              </p>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-6 lg:col-start-7" delay={120}>
            <div className="card-surface p-8 md:p-10">
              <h2 className="text-[1.3rem] font-semibold text-fg">Send a message</h2>
              <p className="mt-2 text-[0.9rem] text-muted leading-7">
                Fill in the form below and I&apos;ll get back to you. Fields marked with * are required.
              </p>
              <div className="mt-8">
                <ContactForm />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
