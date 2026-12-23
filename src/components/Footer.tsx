import Link from "next/link";
import { Github, ArrowUpRight } from "@/components/icons";
import { site } from "@/lib/site";

const nav = [
  { href: "/about", label: "About" },
  { href: "/projects", label: "Work" },
  { href: "/creative", label: "Creative" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-line bg-[#08090c]">
      <div className="container-shell py-14 md:py-20">
        <div className="grid gap-12 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <Link href="/" className="inline-flex items-baseline gap-1.5" aria-label="ADMA PRO home">
              <span className="text-[1.35rem] font-semibold tracking-[0.18em] text-fg">ADMA</span>
              <span className="text-[1.35rem] font-semibold tracking-[0.18em] text-accent">PRO</span>
            </Link>
            <p className="mt-5 text-[0.95rem] leading-7 text-muted max-w-sm">
              Abizera Dieu Merci Amen. A multidisciplinary creative technologist
              building at the intersection of software, design, and digital media.
            </p>
            <p className="mt-4 text-[0.85rem] text-muted/80">{site.location}</p>
          </div>

          <div className="md:col-span-3 md:col-start-7">
            <p className="text-[0.72rem] font-semibold tracking-[0.2em] uppercase text-muted mb-4">
              Navigate
            </p>
            <ul className="space-y-3">
              {nav.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-[0.92rem] text-muted hover:text-fg transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="text-[0.72rem] font-semibold tracking-[0.2em] uppercase text-muted mb-4">
              Connect
            </p>
            <ul className="space-y-3">
              <li>
                <a
                  href={site.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[0.92rem] text-muted hover:text-fg transition-colors"
                >
                  <Github size={16} aria-hidden="true" />
                  GitHub
                  <ArrowUpRight size={14} className="opacity-60" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={site.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[0.92rem] text-muted hover:text-fg transition-colors"
                >
                  LinkedIn
                  <ArrowUpRight size={14} className="opacity-60" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={site.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[0.92rem] text-muted hover:text-fg transition-colors"
                >
                  Instagram
                  <ArrowUpRight size={14} className="opacity-60" aria-hidden="true" />
                </a>
              </li>
              <li className="text-[0.92rem] text-muted/60">
                YouTube <span className="text-xs">(coming soon)</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="divider-line mt-12 mb-6" />
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[0.8rem] text-muted/70">
          <p>┬⌐ 2026 {site.name} ┬╖ {site.fullName}. All rights reserved.</p>
          <p className="tracking-wide">Built with purpose in Rwanda.</p>
        </div>
      </div>
    </footer>
  );
}

