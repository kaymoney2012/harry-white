import { Quote } from "lucide-react";
import { Marquee } from "./Marquee";

const testimonials = [
  {
    quote:
      "The finished artwork exceeded every expectation. The attention to detail and craftsmanship were exceptional.",
    name: "Sarah M.",
    role: "Portrait Commission Client",
    tint: "bg-amber-100 border-amber-300",
    dot: "bg-amber-600",
  },
  {
    quote:
      "From the initial consultation to the final piece, the entire process was smooth and professional. We couldn't be happier.",
    name: "David A.",
    role: "Private Art Collector",
    tint: "bg-emerald-100 border-emerald-300",
    dot: "bg-emerald-600",
  },
  {
    quote:
      "The artwork brought our vision to life beautifully. It's now the centrepiece of our home.",
    name: "Jessica T.",
    role: "Homeowner",
    tint: "bg-violet-100 border-violet-300",
    dot: "bg-violet-600",
  },
  {
    quote:
      "Creative, reliable, and incredibly talented. Every detail was carefully considered from start to finish.",
    name: "Michael R.",
    role: "Business Owner",
    tint: "bg-sky-100 border-sky-300",
    dot: "bg-sky-600",
  },
  {
    quote:
      "The quality of the artwork speaks for itself. We'll definitely be commissioning another piece in the future.",
    name: "Emily K.",
    role: "Returning Client",
    tint: "bg-rose-100 border-rose-300",
    dot: "bg-rose-600",
  },
  {
    quote:
      "Professional communication, outstanding creativity, and a final result that exceeded our expectations.",
    name: "James L.",
    role: "Graphic Design Client",
    tint: "bg-orange-100 border-orange-300",
    dot: "bg-orange-600",
  },
];

function TestimonialCard({
  quote,
  name,
  role,
  tint,
  dot,
}: (typeof testimonials)[number]) {
  return (
    <figure
      className={`mx-3 flex w-75 shrink-0 flex-col justify-between rounded-2xl border p-6 sm:w-95 ${tint}`}
    >
      <Quote className="h-5 w-5 text-muted-foreground" aria-hidden="true" />
      <blockquote className="mt-4 text-[0.98rem] leading-relaxed">
        “{quote}”
      </blockquote>
      <figcaption className="mt-5 flex items-center gap-3">
        <span className={`h-2.5 w-2.5 rounded-full ${dot}`} aria-hidden="true" />
        <span>
          <span className="font-display block text-sm">{name}</span>
          <span className="block text-xs text-muted-foreground">{role}</span>
        </span>
      </figcaption>
    </figure>
  );
}

export function Testimonials() {
  return (
    <section id="testimonials" className="scroll-mt-24 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <p className="text-sm font-medium text-sky">Testimonials</p>
        <h2 className="mt-3 max-w-2xl text-3xl sm:text-4xl">
          Words from collectors and galleries
        </h2>
      </div>

      <div className="mt-12 space-y-4">
        <Marquee duration="52s">
          {testimonials.map((item) => (
            <TestimonialCard key={item.name} {...item} />
          ))}
        </Marquee>
        <Marquee reverse duration="64s">
          {[...testimonials].reverse().map((item) => (
            <TestimonialCard key={`r-${item.name}`} {...item} />
          ))}
        </Marquee>
      </div>
    </section>
  );
}
