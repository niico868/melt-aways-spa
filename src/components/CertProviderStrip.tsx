import { Link } from "@tanstack/react-router";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { CountUp } from "@/components/motion/CountUp";
import { INSTITUTIONS, CATEGORY_PILLS, CERT_COUNT } from "@/lib/certifications";

export function CertProviderStrip() {
  return (
    <section className="relative bg-gradient-to-b from-background to-blush/20 py-20 lg:py-28 overflow-hidden">
      <div className="mx-auto max-w-6xl px-5 lg:px-10">
        <Reveal>
          <div className="text-center max-w-3xl mx-auto">
            <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-primary/80">
              <ShieldCheck className="w-4 h-4" /> Credentialed Care
            </p>
            <h2 className="mt-4 font-serif text-3xl lg:text-5xl text-ink leading-[1.1]">
              Professionally Trained.
              <span className="block italic text-primary">Continuously Certified.</span>
            </h2>
            <p className="mt-5 text-taupe leading-relaxed">
              Your treatments are performed by practitioners who continue investing in
              internationally recognized education and advanced aesthetic training.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="mt-12 text-center">
            <div className="font-serif text-6xl lg:text-7xl text-primary leading-none">
              <CountUp value={CERT_COUNT} />
            </div>
            <div className="mt-2 text-xs uppercase tracking-[0.25em] text-taupe">
              Professional Certifications
            </div>
          </div>
        </Reveal>

        <div className="mt-10 text-center">
          <Link
            to="/certifications"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:gap-3 transition-all"
          >
            View All Certifications <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Static lists (no marquee): moving text is hard to read and ignores reduced-motion settings. */}
      <div className="mx-auto max-w-5xl px-5 lg:px-10 mt-12">
        <p className="text-center text-xs uppercase tracking-[0.25em] text-taupe">Certified in</p>
        <ul className="mt-4 flex flex-wrap justify-center gap-2" aria-label="Certified subject areas">
          {CATEGORY_PILLS.map((skill) => (
            <li key={skill} className="rounded-full border border-border/60 bg-background px-4 py-2 text-sm text-ink/80">
              {skill}
            </li>
          ))}
        </ul>
        <p className="mt-8 text-center text-xs uppercase tracking-[0.25em] text-taupe">Trained at</p>
        <p className="mt-3 text-center font-serif text-base lg:text-lg text-taupe leading-relaxed max-w-3xl mx-auto">
          {INSTITUTIONS.join(" · ")}
        </p>
      </div>
    </section>
  );
}
