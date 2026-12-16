import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { ArrowRight, CheckCircle2, Clock } from "@/components/icons";
import { services, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Services offered by ADMA PRO (Abizera Dieu Merci Amen): website development, frontend implementation, graphic design, video editing, content creation, and digital branding.",
  alternates: { canonical: "/services" },
  openGraph: {
    type: "website",
    title: "Services | ADMA PRO",
    description:
      "Professional digital services by ADMA PRO — web development, design, video, and content.",
    url: "/services",
    images: [{ url: site.ogImage, width: 1200, height: 630, alt: "ADMA PRO services" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Services | ADMA PRO",
    description:
      "Professional digital services by ADMA PRO — web development, design, video, and content.",
    images: [site.ogImage],
  },
};

const process = [
  {
    step: "01",
    title: "Understand",
    text: "We start with your goal, audience, and what success looks like for the project.",
  },
  {
    step: "02",
    title: "Plan & Design",
    text: "I shape the structure, direction, and visual approach before building.",
  },
  {
    step: "03",
    title: "Build & Refine",
    text: "I create the solution with care, keeping you informed and refining the details.",
  },
  {
    step: "04",
    title: "Deliver",
    text: "You receive a polished result, ready to use, with support for the next steps.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <section className="border-b border-line relative overflow-hidden grain">
        <div className="absolute inset-0 grid-line-bg" aria-hidden="true" />
        <div className="hero-glow absolute -top-24 right-[-5%] h-[420px] w-[420px] rounded-full bg-accent/10 blur-3xl" aria-hidden="true" />
        <div className="container-shell relative py-20 md:py-28">
          <Reveal>
          <p className="section-label">Services</p>
          <h1 className="mt-6 text-[clamp(2.2rem,5.5vw,4rem)] font-semibold leading-[1.05] tracking-[-0.03em] max-w-[900px]">
            Practical digital services, built with care.
          </h1>
          <p className="mt-8 max-w-[720px] text-[1.08rem] leading-8 text-muted">
            I offer a focused set of services across development, design, and media.
            Each service is approached with the same goal: deliver work that is clear,
            useful, and well-crafted.
          </p>
          </Reveal>
        </div>
      </section>

      <section className="py-20 md:py-28 border-b border-line">
        <div className="container-shell">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="section-label">What I Offer</p>
              <h2 className="section-heading">Services &amp; capabilities.</h2>
            </div>
            <p className="text-[0.82rem] text-muted max-w-xs md:text-right">
              Availability is shown honestly for each service.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {services.map((s, i) => {
              const available = s.status === "Available";
              return (
                <Reveal key={s.title} delay={i * 80}><div className="card-surface p-8 flex flex-col h-full">
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <h3 className="text-[1.2rem] font-semibold text-fg">{s.title}</h3>
                    <span
                      className={`inline-flex items-center gap-1.5 text-[0.7rem] font-semibold tracking-[0.08em] uppercase px-2.5 py-1 rounded-sm border ${
                        available
                          ? "text-[#7dd9a3] bg-[#7dd9a3]/[0.07] border-[#7dd9a3]/20"
                          : "text-[#7db7ff] bg-[#2d8cff]/[0.07] border-[#2d8cff]/20"
                      }`}
                    >
                      {available ? (
                        <CheckCircle2 size={12} aria-hidden="true" />
                      ) : (
                        <Clock size={12} aria-hidden="true" />
                      )}
                      {s.status}
                    </span>
                  </div>
                  <p className="text-[0.94rem] leading-7 text-muted flex-1">{s.description}</p>
                </div></Reveal>
              );
            })}
          </div>

          <p className="mt-10 text-[0.85rem] text-muted/80 border-l-2 border-accent/40 pl-4 max-w-2xl">
            I&apos;m transparent about what I offer today and what I&apos;m actively developing.
            If you&apos;re unsure whether your project is a fit, feel free to ask.
          </p>
        </div>
      </section>

      <section className="py-20 md:py-28 border-b border-line bg-[#090a0d]">
        <div className="container-shell">
          <p className="section-label">How It Works</p>
          <h2 className="section-heading">A simple, clear process.</h2>
          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((p) => (
              <div key={p.step} className="border-t border-line pt-6">
                <p className="text-[0.8rem] font-semibold tracking-[0.16em] text-accent">{p.step}</p>
                <h3 className="mt-3 text-[1.1rem] font-semibold text-fg">{p.title}</h3>
                <p className="mt-3 text-[0.9rem] leading-7 text-muted">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-shell">
          <div className="border border-line bg-bg-elev p-10 md:p-14 flex flex-col md:flex-row items-start md:items-end justify-between gap-8">
            <div>
              <p className="section-label">Get Started</p>
              <h2 className="section-heading section-heading-wide">Let&apos;s talk about your project.</h2>
              <p className="section-lead">
                Tell me what you need and I&apos;ll get back to you with a clear, honest response.
              </p>
            </div>
            <Link href="/contact" className="btn-primary shrink-0">
              Request a Service <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
