import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { CalendarPlus, Check, Home, Loader2, MapPin, MessageCircle } from "lucide-react";
import { Section, Eyebrow } from "@/components/Section";
import { AnswerCard, AnswerHead } from "@/components/orbui/answer-card";
import { SalonTimeCard, type SalonTime } from "@/components/SalonTimeCard";
import { SITE, waLink } from "@/lib/site";
import { describeHours, formatTime, googleCalendarUrl, toIso } from "@/lib/booking-slots";
import { DEFAULT_HOURS, type SalonHours } from "@/lib/booking-week";

import { BOOKING_API_URL, EMAIL_ERROR, isValidEmail, normalizeServiceName } from "@/lib/booking-api";

export const Route = createFileRoute("/booking")({
  validateSearch: (search: Record<string, unknown>): { service?: string } =>
    typeof search.service === "string" ? { service: search.service } : {},
  head: () => ({ meta: [
    { title: "Book a Consultation or Treatment | Melt Elite Aesthetics, El Dorado Trinidad" },
    { name: "description", content: "Choose a treatment, pick an open time and book your Melt Elite Aesthetics appointment online." },
    { property: "og:title", content: "Book an Appointment — Melt Elite Aesthetics" },
    { property: "og:description", content: "Choose a treatment, pick an open time and book your Melt Elite Aesthetics appointment online." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ]}),
  component: Booking,
});

type Service = { id: string; name: string; category: string; price: number; duration_min: number };

const priceText = (s: Service) =>
  Number(s.price) > 0 ? `TT$${Number(s.price).toLocaleString("en-US")}` : "Price on consultation";
const prettyDate = (date: string) =>
  new Date(`${date}T12:00:00Z`).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

function Booking() {
  const { service: preselect } = Route.useSearch();
  const [services, setServices] = useState<Service[]>([]);
  const [hours, setHours] = useState<SalonHours>(DEFAULT_HOURS);
  const [loadErr, setLoadErr] = useState(false);
  const [serviceId, setServiceId] = useState("");
  const [slot, setSlot] = useState<SalonTime | null>(null);
  // Bumped when someone else takes the chosen time, so the card reads the calendar again
  const [refresh, setRefresh] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState<{ service: string; date: string; time: string; durationMin: number } | null>(null);
  const timeStepRef = useRef<HTMLDivElement>(null);
  const detailsRef = useRef<HTMLDivElement>(null);
  const errorRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    fetch(BOOKING_API_URL).then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d) => {
        const list: Service[] = d.services ?? [];
        setServices(list);
        if (d.hours) setHours((h) => ({ ...h, ...d.hours }));
        if (preselect) {
          const target = normalizeServiceName(preselect);
          const match = list.find((s) => normalizeServiceName(s.name) === target);
          if (match) setServiceId(match.id);
        }
      })
      .catch(() => setLoadErr(true));
  }, [preselect]);

  // Bring an error into view (it sits under the form, often off-screen on phones).
  useEffect(() => {
    if (error) errorRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [error]);

  // Bring the next step into view once the answered card has folded.
  const nudge = (ref: React.RefObject<HTMLDivElement | null>) =>
    setTimeout(() => ref.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 380);

  const grouped = useMemo(() => {
    const g: Record<string, Service[]> = {};
    for (const s of services) (g[s.category || "Other"] ??= []).push(s);
    return g;
  }, [services]);
  const service = services.find((s) => s.id === serviceId);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    if (!service || !slot) { setError("Please choose a treatment and a time."); return; }
    const f = new FormData(e.currentTarget);
    if (!isValidEmail(String(f.get("email") || ""))) { setError(EMAIL_ERROR); return; }
    setSubmitting(true);
    try {
      const name = String(f.get("name") || "").trim();
      const phone = String(f.get("phone") || "").trim();
      const email = String(f.get("email") || "").trim();
      const notes = String(f.get("notes") || "").trim();
      const r = await fetch(BOOKING_API_URL, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          email,
          notes,
          mk_hp: String(f.get("mk_hp") || ""),
          service_id: service.id,
          service_name: service.name,
          starts_at: toIso(slot.date, slot.time),
        }),
      });
      if (r.status === 201) {
        setDone({ service: service.name, ...slot, durationMin: service.duration_min });
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else if (r.status === 409) {
        setError("Sorry, that time was just taken. Please pick another time.");
        setSlot(null);
        setRefresh((n) => n + 1);
      } else if (r.status === 400) {
        const j = await r.json().catch(() => ({}));
        setError(j.error || j.message || "Please check your details and try again.");
      } else {
        setError(`Something went wrong. Please call the salon at ${SITE.phone} to book.`);
      }
    } catch {
      setError(`Something went wrong. Please call the salon at ${SITE.phone} to book.`);
    } finally { setSubmitting(false); }
  }

  if (done) {
    return (
      <Section className="!max-w-2xl text-center">
        <div className="w-16 h-16 rounded-full bg-blush text-primary flex items-center justify-center mx-auto"><Check className="w-7 h-7" /></div>
        <Eyebrow>Booked</Eyebrow>
        <h1 className="text-3xl lg:text-5xl font-light text-ink">You're booked in.</h1>
        <div className="mt-8 bg-background border border-border/60 rounded-3xl p-7 text-left card-shadow space-y-2">
          <p><span className="text-taupe">Service:</span> <span className="text-ink font-medium">{done.service}</span></p>
          <p><span className="text-taupe">Date:</span> <span className="text-ink font-medium">{prettyDate(done.date)}</span></p>
          <p><span className="text-taupe">Time:</span> <span className="text-ink font-medium">{formatTime(done.time)}</span></p>
        </div>
        <p className="mt-6 text-taupe">We've emailed your confirmation. Here's everything you need for the day.</p>
        <div className="mt-6 grid sm:grid-cols-2 gap-3 text-left">
          <a href={googleCalendarUrl({ title: `${done.service} at ${SITE.name}`, date: done.date, time: done.time, durationMin: done.durationMin, location: SITE.locations[0].address, details: `Questions? Call or WhatsApp ${SITE.phone}.` })}
            target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-3 rounded-2xl border border-border/60 bg-background p-4 hover:bg-blush transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
            <CalendarPlus className="w-5 h-5 text-primary shrink-0" />
            <span><span className="block font-medium text-ink">Add to calendar</span><span className="block text-sm text-taupe">Google Calendar</span></span>
          </a>
          <a href={SITE.locations[0].mapsUrl} target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-3 rounded-2xl border border-border/60 bg-background p-4 hover:bg-blush transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
            <MapPin className="w-5 h-5 text-primary shrink-0" />
            <span><span className="block font-medium text-ink">Get directions</span><span className="block text-sm text-taupe">#240 Eastern Main Road, El Dorado</span></span>
          </a>
          <a href={waLink(`Hi ${SITE.name}, I just booked ${done.service} on ${prettyDate(done.date)} at ${formatTime(done.time)} and have a question.`)}
            target="_blank" rel="noopener noreferrer"
            className="sm:col-span-2 flex items-center gap-3 rounded-2xl border border-border/60 bg-background p-4 hover:bg-blush transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
            <MessageCircle className="w-5 h-5 text-primary shrink-0" />
            <span><span className="block font-medium text-ink">Questions before your visit?</span><span className="block text-sm text-taupe">WhatsApp us at {SITE.phone}</span></span>
          </a>
        </div>
        <Link to="/" className="mt-8 inline-flex items-center gap-2 rounded-full border border-ink/20 px-6 py-3.5 font-medium hover:bg-blush transition">
          <Home className="w-4 h-4" /> Back to Home
        </Link>
      </Section>
    );
  }

  const inputCls = "mt-2 w-full rounded-2xl border border-input bg-cream/40 px-4 py-3 outline-none focus:border-primary focus-visible:ring-2 focus-visible:ring-primary/40 transition";

  return (
    <Section className="!max-w-3xl">
      <div className="text-center mb-12 bg-cream rounded-3xl px-6 py-10 border border-border/60">
        <Eyebrow>Book Online</Eyebrow>
        <h1 className="text-4xl lg:text-5xl font-light text-ink">Book your consultation.</h1>
        <p className="mt-4 text-ink/80 max-w-xl mx-auto">
          Not sure which treatment is right? Pick the one you're most interested in. Every first visit starts
          with a consultation, and we'll shape the plan with you there. It takes about a minute to book.
        </p>
        <p className="mt-3 text-sm text-ink/60 max-w-xl mx-auto">{describeHours(hours)}</p>
      </div>

      <div className="space-y-4">
        {loadErr ? (
          <p role="alert" className="rounded-card border border-border/60 bg-card p-6 text-ink card-shadow">
            We couldn't load our treatments just now. Please call or WhatsApp us at {SITE.phone} to book.
          </p>
        ) : (
          <AnswerCard
            label="Choose a treatment"
            done={!!service}
            summary={service?.name ?? ""}
            detail={service ? `${service.duration_min} min · ${priceText(service)}` : undefined}
            onChange={() => { setServiceId(""); setSlot(null); setError(""); }}
          >
            <AnswerHead ready={services.length > 0} action="searching" doing="Loading treatments" note="Pick the one you're most interested in.">
              What would you like to book?
            </AnswerHead>
            <div className="space-y-5 px-1 pb-2 sm:px-3">
              {Object.entries(grouped).map(([cat, list]) => (
                <div key={cat}>
                  <p className="mb-2 px-2 text-xs uppercase tracking-[0.2em] text-primary">{cat}</p>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {list.map((s) => (
                      <button type="button" key={s.id}
                        onClick={() => { setServiceId(s.id); setSlot(null); nudge(timeStepRef); }}
                        className="press transition-ui rounded-control bg-chip px-4 py-3 text-left outline-none hover:bg-chip-hover focus-visible:ring-2 focus-visible:ring-primary">
                        <span className="block font-medium text-ink">{s.name}</span>
                        <span className="block text-sm text-taupe">{priceText(s)} · {s.duration_min} min</span>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </AnswerCard>
        )}

        {service && (
          <div ref={timeStepRef} className="scroll-mt-28">
            <SalonTimeCard key={service.id} durationMin={service.duration_min} hours={hours} value={slot} refresh={refresh}
              onChange={(next) => { setSlot(next); if (next) { setError(""); nudge(detailsRef); } }} />
          </div>
        )}

        {error && !slot && <p ref={errorRef} role="alert" className="px-2 text-sm text-destructive scroll-mt-28">{error}</p>}

        {/* Stays mounted while the time is being changed, so typed details are never lost */}
        {service && (
          <div ref={detailsRef} hidden={!slot} className="scroll-mt-28 rounded-card border border-border/60 bg-card p-6 card-shadow sm:p-8">
            <h2 className="text-3xl font-light text-ink">Your details</h2>
            <form onSubmit={onSubmit} className="mt-5 space-y-6">
              <div className="grid gap-5 sm:grid-cols-2">
                <div><label htmlFor="bk-name" className="text-sm font-medium text-ink">Full name <span className="text-primary">*</span></label><input id="bk-name" name="name" required minLength={2} maxLength={100} autoComplete="name" className={inputCls} /></div>
                <div><label htmlFor="bk-phone" className="text-sm font-medium text-ink">Phone / WhatsApp <span className="text-primary">*</span></label><input id="bk-phone" name="phone" type="tel" required autoComplete="tel" inputMode="tel" className={inputCls} /></div>
                <div className="sm:col-span-2"><label htmlFor="bk-email" className="text-sm font-medium text-ink">Email <span className="text-primary">*</span> <span className="font-normal text-taupe">(we'll email your confirmation here)</span></label><input id="bk-email" name="email" type="email" required autoComplete="email" inputMode="email" className={inputCls} /></div>
                <div className="sm:col-span-2"><label htmlFor="bk-notes" className="text-sm font-medium text-ink">Anything we should know? <span className="font-normal text-taupe">(optional)</span></label><textarea id="bk-notes" name="notes" rows={3} maxLength={500} className={inputCls} /></div>
              </div>
              <input type="text" name="mk_hp" tabIndex={-1} autoComplete="off" aria-hidden="true"
                defaultValue="" style={{ position: "absolute", left: "-10000px", width: 1, height: 1, opacity: 0 }} />

              {error && slot && <p ref={errorRef} role="alert" className="text-sm text-destructive scroll-mt-28">{error}</p>}

              <button type="submit" disabled={submitting}
                className="btn-primary transition-ui inline-flex w-full items-center justify-center gap-2 rounded-full px-7 py-4 font-medium soft-shadow outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:opacity-60 sm:w-auto">
                {submitting && <Loader2 className="w-4 h-4 animate-spin" />} Book Appointment
              </button>
            </form>
          </div>
        )}
      </div>
    </Section>
  );
}
