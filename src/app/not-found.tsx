import Link from "next/link";
import { ArrowRight } from "@/components/icons";

export default function NotFound() {
  return (
    <section className="min-h-[70vh] flex items-center border-b border-line">
      <div className="container-shell py-24">
        <p className="section-label">404</p>
        <h1 className="mt-6 text-[clamp(2.2rem,5.5vw,4rem)] font-semibold leading-[1.05] tracking-[-0.03em] max-w-[800px]">
          This page doesn&apos;t exist.
        </h1>
        <p className="mt-6 text-[1.05rem] leading-8 text-muted max-w-[560px]">
          The page you&apos;re looking for may have been moved or doesn&apos;t exist.
          Let&apos;s get you back to the right place.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link href="/" className="btn-primary">
            Go Home <ArrowRight size={16} />
          </Link>
          <Link href="/projects" className="btn-secondary">
            View Projects
          </Link>
        </div>
      </div>
    </section>
  );
}
