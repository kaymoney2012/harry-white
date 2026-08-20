import { useEffect, useRef } from "react";
import Typed from "typed.js";
import { ArrowDown, ArrowRight } from "lucide-react";
import logo from "../assets/hero.jpg";
import { Link } from "@tanstack/react-router";

export function Hero() {
  const typedTarget = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!typedTarget.current) return;
    const typed = new Typed(typedTarget.current, {
      strings: [
        "Nature at a glance.",
        "Colour in it's True Definition",
        "Art at it's Finest",
        "Building Memories with art.",
      ],
      typeSpeed: 55,
      backSpeed: 28,
      backDelay: 1900,
      startDelay: 400,
      loop: true,
      smartBackspace: true,
    });
    return () => typed.destroy();
  }, []);

  return (
    <section className="paint-wash relative overflow-hidden pt-36 pb-20">
      <div
        aria-hidden="true"
        className="animate-float pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-rose/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="animate-float pointer-events-none absolute top-40 -right-20 h-96 w-96 rounded-full bg-sky/25 blur-3xl"
      />
      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-6 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="animate-rise">
          <p className="text-2xl font-medium text-primary">Harry White Creativity</p>
          <h1 className="mt-4 text-4xl leading-tight sm:text-5xl">
            <span className="text-aurora">Nature at a glance</span>
          </h1>
          <p className="font-display mt-4 min-h-[2.2em] text-xl text-foreground/90">
            <span ref={typedTarget} aria-live="polite" />
          </p>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-muted-foreground">
            Harry White is an artist working in charcoal, graphite and colour — studies of animals,
            forests and quiet water, drawn the way they are first seen: in a single glance.
          </p>

          <div className="swatch-row mt-6" aria-hidden="true">
            <span className="bg-leaf" />
            <span className="bg-sun" />
            <span className="bg-clay" />
            <span className="bg-rose" />
            <span className="bg-violet" />
            <span className="bg-sky" />
            <span className="bg-teal" />
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link to="/gallery">
              <span className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition hover:opacity-90">
                View our Works
                <ArrowRight
                  className="h-4 w-4 transition group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </span>
            </Link>

            <Link to="/commissions">
              <span className="rounded-full border border-border px-6 py-3 text-sm font-medium text-foreground transition hover:border-primary hover:text-primary">
                Request a Custom Piece
              </span>
            </Link>
          </div>
        </div>

        <div className="relative animate-rise">
          <div className="frame-art card-art p-2">
            <img
              src={logo}
              alt="Harry White Creativity lion emblem"
              width={640}
              height={900}
              className="h-full w-full rounded-xl object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
