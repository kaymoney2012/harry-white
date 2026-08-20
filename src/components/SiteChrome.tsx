import { useState } from "react";
import { Instagram, Facebook, Music2, MessageCircle, Menu, X, ArrowLeft } from "lucide-react";
import { Link } from "@tanstack/react-router";
import logo from "@/assets/header-logo.jpg";
import splash from "@/assets/paint-splash.png";

const links = [
  { label: "Home", to: "/" },
  { label: "Our Works", to: "/gallery" },
  { label: "Commission", to: "/commissions" },
  { label: "Admissions", to: "/admissions" },
  { label: "About", to: "/about" },
] as const;

export const PHONE_DISPLAY = "0803 392 3446";
export const PHONE_LINK = "+2348033923446";

export const socials = [
  {
    label: "WhatsApp",
    href: `https://wa.me/${PHONE_LINK.replace("+", "")}`,
    Icon: MessageCircle,
  },
  {
    label: "Instagram",
    href: "https://instagram.com/harrywhitecreativity",
    Icon: Instagram,
  },
  {
    label: "Facebook",
    href: "https://facebook.com/harry.white.313924",
    Icon: Facebook,
  },
  {
    label: "TikTok",
    href: "https://tiktok.com/@harrywhitecreativity",
    Icon: Music2,
  },
];

export function SocialLinks({ className }: { className?: string }) {
  return (
    <ul className={className ?? "flex items-center gap-3"}>
      {socials.map(({ label, href, Icon }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noreferrer noopener"
            aria-label={label}
            title={label}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition hover:border-primary hover:text-primary"
          >
            <Icon className="h-4 w-4" aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/90 backdrop-blur-md">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <img
          src={splash}
          alt=""
          width={1920}
          height={640}
          className="splash-ink absolute -top-24 left-1/2 w-[130%] max-w-none -translate-x-1/2 select-none"
        />
      </div>

      <div className="relative mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
        <Link to="/" className="flex items-center gap-3">
          <img
            src={logo}
            alt="Harry White Creativity logo"
            width={40}
            height={40}
            className="h-10 w-10 rounded-full object-cover"
          />
          <span className="font-display text-sm leading-tight font-semibold">
            Harry White
            <span className="block text-xs font-normal text-muted-foreground">
              Creativity
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              activeOptions={{ exact: link.to === "/" }}
              activeProps={{ className: "text-primary" }}
              className="text-sm text-foreground/80 transition hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <Link
            to="/contact"
            className="inline-flex items-center rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition hover:opacity-90"
          >
            Contact us
          </Link>
        </div>

        <button
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card/80 text-foreground transition hover:border-primary hover:text-primary md:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </div>

      {menuOpen && (
        <div className="relative border-t border-border bg-background px-6 pb-6 pt-3 md:hidden">
          <nav aria-label="Mobile navigation" className="mx-auto flex max-w-6xl flex-col gap-1">
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                activeOptions={{ exact: link.to === "/" }}
                activeProps={{ className: "bg-secondary text-primary" }}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-4 py-3 text-base text-foreground/80 transition hover:bg-secondary hover:text-primary"
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={() => setMenuOpen(false)}
              className="mt-3 inline-flex items-center justify-center rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition hover:opacity-90"
            >
              Contact us
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}

export function BackToHome() {
  return (
    <div className="mx-auto max-w-6xl px-6 pt-4">
      <Link
        to="/"
        className="group inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-4 py-2 text-sm text-muted-foreground transition hover:border-primary hover:text-primary"
      >
        <ArrowLeft className="h-4 w-4 transition group-hover:-translate-x-1" aria-hidden="true" />
        Back to home
      </Link>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-secondary/40 py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 px-6 text-center">
        <p className="font-display text-lg">Nature at a glance</p>
        <SocialLinks />
        <div className="flex flex-col items-center gap-1 text-sm text-muted-foreground">
          <a href={`tel:${PHONE_LINK}`} className="hover:text-primary">
            {PHONE_DISPLAY}
          </a>
          <a
            href="mailto:ayoifekay2012@gmail.com"
            className="hover:text-primary"
          >
            ayoifekay2012@gmail.com
          </a>
        </div>
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} Harry White Creativity. All works are the
          artist's own.
        </p>
      </div>
    </footer>
  );
}
