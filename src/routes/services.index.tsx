import { createFileRoute, Link } from "@tanstack/react-router";
import { Section, Eyebrow } from "@/components/Section";
import { SERVICES, SERVICE_COLLECTIONS, NEW_SERVICES } from "@/lib/site";
import { SERVICE_IMAGES } from "@/lib/service-images";


export const Route = createFileRoute("/services/")({
  head: () => ({ meta: [
    { title: "Body Contouring, Skin Renewal & Wellness Treatments in Trinidad | Melt Elite Aesthetics" },
    { name: "description", content: "Body sculpting, Morpheus8, Vampire Facial, micro-needling, fillers, GLP-1 and peptides, all consultation-led at Melt Elite Aesthetics in El Dorado, Trinidad." },
  ]}),
  component: Services,
});

function Services() {
  return (
    <Section>
      <div className="text-center max-w-2xl mx-auto mb-10">
        <Eyebrow>Our Treatments</Eyebrow>
        <h1 className="text-4xl lg:text-6xl font-light text-ink leading-tight">Treatments designed around you.</h1>
        <p className="mt-5 text-taupe">Each service begins with a private consultation, so you only get what suits your body and goals.</p>
      </div>

      {/* Jump links to each collection */}
      <nav aria-label="Treatment collections" className="flex flex-wrap justify-center gap-2 mb-16">
        {SERVICE_COLLECTIONS.map((c) => (
          <a key={c.id} href={`#${c.id}`} className="rounded-full border border-border/70 bg-background px-4 py-2 text-sm text-ink hover:bg-blush focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
            {c.name}
          </a>
        ))}
      </nav>

      <div className="space-y-20">
        {SERVICE_COLLECTIONS.map((c) => (
          <section key={c.id} id={c.id} aria-labelledby={`${c.id}-h`} className="scroll-mt-28">
            <div className="mb-8 max-w-2xl">
              <h2 id={`${c.id}-h`} className="font-serif text-3xl lg:text-4xl text-gold">{c.name}</h2>
              <p className="mt-2 text-taupe">{c.line}</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {c.slugs.map((slug) => SERVICES.find((s) => s.slug === slug)).filter((s): s is (typeof SERVICES)[number] => !!s).map((s) => (
                <article key={s.slug} className="group bg-background rounded-3xl overflow-hidden border border-border/60 card-shadow flex flex-col">
                  <Link to="/services/$slug" params={{ slug: s.slug }} className="relative aspect-[4/3] overflow-hidden bg-blush block">
                    <img src={SERVICE_IMAGES[s.slug]} alt={s.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition duration-700" />
                    {NEW_SERVICES.has(s.slug) && (
                      <span className="absolute top-4 left-4 rounded-full bg-primary text-primary-foreground px-3 py-1 text-[11px] uppercase tracking-[0.2em] font-semibold">New</span>
                    )}
                  </Link>
                  <div className="p-7 flex flex-col flex-1">
                    <h3 className="text-xl text-ink">
                      <Link to="/services/$slug" params={{ slug: s.slug }} className="hover:underline">{s.name}</Link>
                    </h3>
                    <p className="mt-2 text-sm text-taupe flex-1 leading-relaxed">{s.desc}</p>
                    <div className="mt-3 text-xs text-taupe/70">Pricing &amp; timing confirmed at your consultation</div>
                    <div className="mt-4 flex items-center gap-3 text-sm">
                      <Link to="/services/$slug" params={{ slug: s.slug }} className="text-primary font-medium hover:underline">Learn more</Link>
                      <span className="text-border">·</span>
                      <Link to="/booking" search={{ service: s.name }} className="text-ink font-medium hover:underline">Book</Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>

      <div className="mt-20 rounded-3xl bg-cream/70 border border-border/60 p-8 lg:p-10 text-center max-w-3xl mx-auto">
        <h2 className="font-serif text-2xl lg:text-3xl text-ink">Working on more than one goal?</h2>
        <p className="mt-3 text-taupe">The VIP Transformation Program puts the right treatments in the right order, with your progress tracked along the way.</p>
        <Link to="/vip" className="mt-6 inline-flex rounded-full bg-primary text-primary-foreground px-6 py-3 text-sm font-medium soft-shadow hover:opacity-90">See how VIP works</Link>
      </div>
    </Section>
  );
}
