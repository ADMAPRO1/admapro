"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "@/components/icons";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Work" },
  { href: "/creative", label: "Creative" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-bg/90 backdrop-blur-md">
      <div className="container-shell flex h-[72px] items-center justify-between gap-6">
        <Link href="/" className="flex items-baseline gap-1.5 group" aria-label="ADMA PRO home">
          <span className="text-[1.2rem] font-semibold tracking-[0.18em] text-fg">
            ADMA
          </span>
          <span className="text-[1.2rem] font-semibold tracking-[0.18em] text-accent">
            PRO
          </span>
          <span className="ml-2 hidden sm:inline-block h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
        </Link>

        <nav className="hidden md:flex items-center gap-8" aria-label="Primary">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`nav-link ${isActive(l.href) ? "nav-link-active" : ""}`}
              aria-current={isActive(l.href) ? "page" : undefined}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center">
          <Link href="/contact" className="btn-primary !py-2.5 !px-5 !text-[0.82rem]">
            Let&apos;s Connect
          </Link>
        </div>

        <button
          type="button"
          className="md:hidden inline-flex items-center justify-center w-10 h-10 text-fg border border-line rounded"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          className="md:hidden border-t border-line bg-bg"
          aria-label="Mobile"
        >
          <div className="container-shell py-5 flex flex-col gap-1">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className={`py-3 text-[0.95rem] border-b border-line/60 last:border-0 ${
                  isActive(l.href) ? "text-fg" : "text-muted"
                }`}
                aria-current={isActive(l.href) ? "page" : undefined}
              >
                {l.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="btn-primary mt-4 justify-center"
            >
              Let&apos;s Connect
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
