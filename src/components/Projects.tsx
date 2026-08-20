import { ArrowUpRight } from "lucide-react";
import { Marquee } from "./Marquee";
import portraitDrawing from "@/assets/graphite.jpg";
import acrylicPainting from "@/assets/acrylic.jpg";
import logoBranding from "@/assets/branding.jpg";
import watercolorLandscape from "@/assets/watercolour.jpg";
import digitalIllustration from "@/assets/digital.jpg";
import sketchbookConcept from "@/assets/sketchbook.jpg";

const works = [
  {
    title: "Quiet Reflections",
    medium: "Acrylic on Canvas",
    year: "2026",
    image: acrylicPainting,
    tint: "bg-amber-100 text-amber-800",
  },
  {
    title: "Lines of Expression",
    medium: "Graphite on Paper",
    year: "2026",
    image: portraitDrawing,
    tint: "bg-slate-100 text-slate-800",
  },
  {
    title: "Identity Concept",
    medium: "Brand Identity Design",
    year: "2025",
    image: logoBranding,
    tint: "bg-violet-100 text-violet-800",
  },
  {
    title: "Nature's Rhythm",
    medium: "Watercolour on Paper",
    year: "2025",
    image: watercolorLandscape,
    tint: "bg-emerald-100 text-emerald-800",
  },
  {
    title: "Creative Balance",
    medium: "Digital Illustration",
    year: "2024",
    image: digitalIllustration,
    tint: "bg-sky-100 text-sky-800",
  },
  {
    title: "The First Sketch",
    medium: "Concept Drawing",
    year: "2024",
    image: sketchbookConcept,
    tint: "bg-rose-100 text-rose-800",
  },
];

const tags = [
  { label: "Drawing", tint: "bg-stone-200 text-stone-800" },
  { label: "Painting", tint: "bg-amber-100 text-amber-800" },
  { label: "Graphic Design", tint: "bg-indigo-100 text-indigo-800" },
  { label: "Illustration", tint: "bg-emerald-100 text-emerald-800" },
  { label: "Brand Identity", tint: "bg-rose-100 text-rose-800" },
  { label: "Creative Direction", tint: "bg-violet-100 text-violet-800" },
  { label: "Digital Design", tint: "bg-sky-100 text-sky-800" },
  { label: "Visual Arts", tint: "bg-orange-100 text-orange-800" },
];

function WorkCard({ title, medium, year, image, tint }: (typeof works)[number]) {
  return (
    <article className="group mx-3 w-70 shrink-0 sm:w-85">
      <div className="card-art card-art-hover frame-art">
        <img
          src={image}
          alt={`${title} — ${medium}`}
          loading="lazy"
          width={1024}
          height={768}
          className="h-50 w-full object-cover transition duration-700 group-hover:scale-105 sm:h-57.5"
        />
        <div className="flex items-start justify-between gap-3 p-5">
          <div>
            <h3 className="font-display text-base">{title}</h3>
            <span
              className={`mt-2 inline-block rounded-full px-3 py-1 text-xs font-medium ${tint}`}
            >
              {medium} · {year}
            </span>
          </div>
          <ArrowUpRight
            className="h-5 w-5 shrink-0 text-muted-foreground transition group-hover:text-primary"
            aria-hidden="true"
          />
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <section id="work" className="paint-wash scroll-mt-24 bg-secondary/40 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <p className="text-sm font-medium text-clay">Completed works</p>
        <h2 className="mt-3 max-w-2xl text-3xl sm:text-4xl">
          <span className="text-aurora">Pieces already finished</span> and out in the world
        </h2>
        <hr className="rainbow-rule mt-6 w-32" />
      </div>

      <div className="mt-12">
        <Marquee duration="46s">
          {works.map((work) => (
            <WorkCard key={work.title} {...work} />
          ))}
        </Marquee>
      </div>

      <div className="mx-auto mt-10 max-w-6xl px-6">
        <Marquee reverse duration="30s">
          {tags.map((tag) => (
            <span
              key={tag.label}
              className={`mx-2 rounded-full px-4 py-2 text-sm font-medium ${tag.tint}`}
            >
              {tag.label}
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
