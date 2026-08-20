import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader, SiteFooter, BackToHome } from "@/components/SiteChrome";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import portrait from "../assets/about.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Harry White — Artist and Graphics Designer" },
      {
        name: "description",
        content:
          "Meet Harry White, a visual artist specialising in charcoal, graphite, painting, and graphic design. Inspired by wildlife, nature, and everyday life, I create artwork that captures detail, atmosphere, and the stories behind every subject.",
      },
      { property: "og:title", content: "About Harry White — Artist and Graphics Designer" },
      {
        property: "og:description",
        content: "The story, the studio practice and the materials behind Harry White Creativity.",
      },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

const facts = [
  { label: "Based in", value: "Ekiti, Nigeria" },
  { label: "Drawing since", value: "2003" },
  { label: "Commissions", value: "Open" },
];

function About() {
  return (
    <div id="top" className="min-h-screen">
      <SiteHeader />
      <main className="pt-28">
        <BackToHome />
        <section className="mx-auto max-w-6xl px-6 py-12">
          <p className="text-sm font-medium text-clay">About Us</p>
          <h1 className="mt-3 max-w-3xl text-4xl sm:text-5xl">Harry White Creativity</h1>
          <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_0.8fr]">
            <div className="space-y-5 text-base leading-relaxed text-muted-foreground">
              <p>
                I'm Harry White, a visual artist passionate about drawing, painting, and graphic
                design. I enjoy turning ideas, observations, and everyday inspiration into artwork
                that tells a story. Whether I'm working with charcoal, paint, or digital tools, I
                focus on creating pieces that are thoughtful, expressive, and true to my style.
              </p>
              <p>
                My creative process usually starts with sketching, exploring ideas, and paying close
                attention to the details that make each subject unique. I love experimenting with
                different techniques and mediums, from realistic drawings and paintings to clean,
                modern graphic design.
              </p>
              <p>
                My creative process usually starts with sketching, exploring ideas, and paying close
                attention to the details that make each subject unique. I love experimenting with
                different techniques and mediums, from realistic drawings and paintings to clean,
                modern graphic design.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition hover:opacity-90"
              >
                Book An Appoinment
                <ArrowRight
                  className="h-4 w-4 transition group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
            <div className="surface-card overflow-hidden rounded-2xl">
              <img
                src={portrait}
                alt="A charcoal lion study from the Harry White studio"
                loading="lazy"
                width={1024}
                height={768}
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <dl className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {facts.map((fact) => (
              <div key={fact.label} className="surface-card rounded-2xl p-6">
                <dt className="text-xs tracking-wide text-muted-foreground uppercase">
                  {fact.label}
                </dt>
                <dd className="font-display mt-2 text-lg">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
