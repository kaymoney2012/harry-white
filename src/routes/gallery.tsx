import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { SiteHeader, SiteFooter, BackToHome } from "@/components/SiteChrome";
import { ArrowRight } from "lucide-react";
import abstract from "@/assets/abstract.jpg";
import logo from "@/assets/logo-making.jpg";
import branding from "@/assets/branding.jpg";
import spray from "@/assets/spray.jpg";
import graphite from "@/assets/graphite.jpg";
import graphics from "@/assets/graphics.jpg";
import acrylic from "@/assets/acrylic.jpg";
import watercolour from "@/assets/watercolour.jpg";
import digital from "@/assets/digital.jpg";
import sketchbook from "@/assets/sketchbook.jpg";
import pencil from "@/assets/pencil.jpg";
import forest from "@/assets/forest.jpg";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Our Works — Drawings, Paintings & Design | Harry White Creativity" },
      {
        name: "description",
        content:
          "Explore original drawings, paintings, graphic design, and digital artwork by Harry White, featuring a curated selection of creative and commissioned work.",
      },
      {
        property: "og:title",
        content: "Our Works — Drawings, Paintings & Design | Harry White Creativity",
      },
      {
        property: "og:description",
        content:
          "Explore original drawings, paintings, graphic design, and digital artwork by Harry White, showcasing a diverse collection of creative and commissioned work.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Gallery,
});

const works = [
  {
    medium: "Abstract Painting",
    image: abstract,
    status: "Available on Request",
  },
  {
    medium: "Branding",
    image: branding,
    status: "Available on Request",
  },
  {
    medium: "Spary Painting",
    image: spray,
    status: "Available on Request",
  },
  {
    medium: "Graphite Drawing",
    image: graphite,
    status: "Available on Request",
  },
  {
    medium: "Logo Making",
    image: logo,
    status: "Available on Request",
  },
  {
    medium: "Graphics Design",
    image: graphics,
    status: "Available on Request",
  },
  { medium: "Acrylic Painting", image: acrylic, status: "Available on Request" },
  { medium: "Watercolour", image: watercolour, status: "Available on Request" },
  { medium: "Digital Illustration", image: digital, status: "Available on Request" },
  { medium: "Concept Drawing", image: sketchbook, status: "Available on Request" },
  { medium: "Pencil Drawing", image: pencil, status: "Available on Request" },
  { medium: "Landscape Study", image: forest, status: "Available on Request" },
];

function Gallery() {
  const [showAll, setShowAll] = useState(false);
  const visibleWorks = showAll ? works : works.slice(0, 6);

  return (
    <div id="top" className="min-h-screen">
      <SiteHeader />
      <main className="pt-28">
        <BackToHome />
        <section className="mx-auto max-w-6xl px-6 py-12">
          <p className="text-sm font-medium text-leaf">Our Works</p>
          <h1 className="mt-3 max-w-3xl text-4xl sm:text-5xl">Selected Works, in Full</h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
            Explore selected drawings, paintings, graphic design and digital work by Harry White.
            Each piece is created with care, creativity and attention to detail.
          </p>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {visibleWorks.map((work) => (
              <article
                key={`${work.medium}`}
                className="surface-card group overflow-hidden rounded-2xl"
              >
                <img
                  src={work.image}
                  alt={`${work.medium}`}
                  loading="lazy"
                  width={1024}
                  height={768}
                  className="h-60 w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="p-5">
                  <h2 className="font-display text-base">{work.medium}</h2>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => setShowAll((visible) => !visible)}
              className="rounded-full border border-primary px-6 py-3 text-sm font-medium text-primary transition hover:bg-primary hover:text-primary-foreground inline-flex items-center gap-2"
            >
              {showAll ? "Show less" : `See More Works`}
              <ArrowRight
                className="h-4 w-4 transition group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </div>

          <div className="mt-14 text-center">
            <Link
              to="/contact"
              className="inline-flex items-center rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition hover:opacity-90"
            >
              Book an Appoinment
              <ArrowRight
                className="h-4 w-4 transition group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
