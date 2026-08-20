import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader, SiteFooter, BackToHome } from "@/components/SiteChrome";
import { ArrowRight } from "lucide-react";

export const Route = createFileRoute("/commissions")({
  head: () => ({
    meta: [
      { title: "Commissions — Custom Artwork | Harry White Creativity" },
      {
        name: "description",
        content:
          "Commission a custom charcoal or graphite drawing from Harry White: how it works, sizes, timelines and what to send.",
      },
      { property: "og:title", content: "Commissions — Custom Artwork" },
      {
        property: "og:description",
        content: "How a Harry White commission works: brief, sketch, drawing and delivery.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Commissions,
});

const steps = [
  {
    step: "01",
    title: "Share Your Idea",
    body: "Tell me what you have in mind—whether it's a pet, portrait, landscape, wildlife, or something completely unique. Send a few reference photos, and let me know your preferred size and any ideas you'd like to include.",
  },
  {
    step: "02",
    title: "Sketch & Approval",
    body: "I'll create an initial sketch and provide a quote. Once you're happy with the composition and details, I'll begin the final artwork.",
  },
  {
    step: "03",
    title: "Creating Your Artwork",
    body: "Your piece is carefully created by hand, with progress updates shared throughout the process. Most commissions are completed within 2–6 weeks, depending on the size and level of detail.",
  },
  {
    step: "04",
    title: "Framing & Delivery",
    body: "When your artwork is finished, it's carefully packaged and ready for collection or delivery. Framing is available on request, and shipping can be arranged locally or internationally.",
  },
];

const sizes = [
  { size: "A4 · 30 × 21 cm", detail: "Single subject study", time: "1–2 weeks" },
  { size: "A3 · 42 × 30 cm", detail: "Portrait or single animal", time: "2–3 weeks" },
  { size: "60 × 45 cm", detail: "Detailed portrait with a custom background", time: "3–4 weeks" },
  { size: "90 × 60 cm", detail: "Large statement piece or multiple subjects", time: "4–6 weeks" },
];

function Commissions() {
  return (
    <div id="top" className="min-h-screen">
      <SiteHeader />
      <main className="pt-28">
        <BackToHome />
        <section className="mx-auto max-w-6xl px-6 py-12">
          <p className="text-sm font-medium text-rose">Commission</p>
          <h1 className="mt-3 max-w-3xl text-4xl sm:text-5xl">A Piece Made Just for You</h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
            Whether it's a beloved pet, a portrait of someone special, a favourite landscape, or an
            animal that holds personal meaning, every commission is created with care and attention
            to detail. Here's how the process works from start to finish.
          </p>

          <ol className="mt-12 grid gap-6 sm:grid-cols-2">
            {steps.map((item) => (
              <li key={item.step} className="surface-card rounded-2xl p-6">
                <span className="font-display text-sm text-clay">{item.step}</span>
                <h2 className="font-display mt-2 text-lg">{item.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
              </li>
            ))}
          </ol>

          <h2 className="font-display mt-16 text-2xl">Sizes & timelines</h2>
          <div className="mt-6 overflow-hidden rounded-2xl border border-border">
            <table className="w-full text-left text-sm">
              <thead className="bg-secondary/60">
                <tr>
                  <th className="px-5 py-3 font-medium">Size</th>
                  <th className="px-5 py-3 font-medium">Best for</th>
                  <th className="px-5 py-3 font-medium">Estimated Completion</th>
                </tr>
              </thead>
              <tbody>
                {sizes.map((row) => (
                  <tr key={row.size} className="border-t border-border">
                    <td className="px-5 py-3">{row.size}</td>
                    <td className="px-5 py-3 text-muted-foreground">{row.detail}</td>
                    <td className="px-5 py-3 text-muted-foreground">{row.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-14">
            <Link
              to="/contact"
              className="inline-flex items-center rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition hover:opacity-90"
            >
              Book An Appointment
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
