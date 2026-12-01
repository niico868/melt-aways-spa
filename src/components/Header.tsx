import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { NAV, NAV_LEFT, NAV_RIGHT } from "@/lib/site";

function NavLink({ to, label, flag, linkClass }: { to: string; label: string; flag?: boolean; linkClass: string }) {
  return (
    <Link to={to} className={`${linkClass} relative inline-flex items-center gap-1.5 leading-none`}
      activeProps={{ className: "text-primary font-medium" }}
      activeOptions={{ exact: to === "/" }}>
      <span>{label}</span>
      {flag && (
        <span aria-hidden className="text-sm leading-none">🇹🇹</span>
      )}
    </Link>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  // "Headroom" behaviour: always shown at the top of the page, slides away
  // while scrolling down, and comes back on the slightest scroll up.
  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;
    const update = () => {
      ticking = false;
      const y = Math.max(0, window.scrollY);
      const delta = y - lastY;
      lastY = y;
      const headerH = headerRef.current?.offsetHeight ?? 80;
      if (y <= headerH) { setHidden(false); return; }
      if (delta < 0) setHidden(false);        // any upward movement shows it
      else if (delta > 4) setHidden(true);    // ignore tiny jitter going down
    };
    const onScroll = () => {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  // Never hide while the mobile menu is open or a keyboard user is in the header.
  const isHidden = hidden && !open;
  const linkClass = "nav-underline text-[13px] font-semibold tracking-[0.08em] uppercase text-foreground/85 hover:text-primary transition-colors";
  return (
    <header
      ref={headerRef}
      onFocus={() => setHidden(false)}
      className={`sticky top-0 z-40 glass-nav border-b border-border/40 transition-transform duration-300 ease-out motion-reduce:transition-none ${isHidden ? "-translate-y-full" : "translate-y-0"}`}
    >
      {/* The entrance animation lives on the inner row: on the <header> its
          transform (fill-mode "both") overrode the hide/show transform. */}
      <div className="header-fade mx-auto max-w-[1400px] px-5 lg:px-10 pt-1 pb-2 lg:pt-1 lg:pb-3 grid grid-cols-[1fr_auto_1fr] items-center gap-6">
        {/* LEFT NAV */}
        <nav className="hidden lg:flex items-center justify-around gap-8">
          {NAV_LEFT.map((n: any) => (
            <NavLink key={n.to} to={n.to} label={n.label} flag={n.flag} linkClass={linkClass} />
          ))}
        </nav>

        {/* CENTER LOGO */}
        <Link to="/" className="flex items-center justify-center py-1 lg:py-1.5 lg:col-start-2" aria-label="Melt Elite Aesthetics home">
          <Logo className="h-14 lg:h-16 w-auto" />
        </Link>

        {/* RIGHT NAV + ACTIONS */}
        <div className="hidden lg:flex items-center justify-end gap-7">
          <nav className="flex items-center gap-7">
            {NAV_RIGHT.map((n: any) => (
              <NavLink key={n.to} to={n.to} label={n.label} flag={n.flag} linkClass={linkClass} />
            ))}
          </nav>
        </div>

        {/* MOBILE TOGGLE */}
        <button className="lg:hidden p-2 justify-self-end col-start-3" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <div className="lg:hidden border-t border-border/60 bg-background">
          <div className="px-5 py-4 flex flex-col gap-1">
            {NAV.map(n => (
              <Link key={n.to} to={n.to} onClick={() => setOpen(false)}
                className="py-2 text-base text-foreground/80">{n.label}</Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}