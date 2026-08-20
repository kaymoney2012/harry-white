import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader, SiteFooter } from "@/components/SiteChrome";
import { Hero } from "@/components/Hero";
import { Projects } from "@/components/Projects";
import { Testimonials } from "@/components/Testimonials";
import { Contact } from "@/components/Contact";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Harry White Creativity — Nature at a Glance" },
      {
        name: "description",
        content:
          "Charcoal and graphite artworks by Harry White. Wildlife, forest and botanical studies, original commissions, and prints. Nature at a glance.",
      },
      {
        property: "og:title",
        content: "Harry White Creativity — Nature at a Glance",
      },
      {
        property: "og:description",
        content:
          "Charcoal and graphite artworks by Harry White: wildlife, forest and botanical studies, plus original commissions.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div id="top" className="min-h-screen">
      <SiteHeader />
      <main>
        <Hero />

        <Projects />

        <Testimonials />

        <Contact />
      </main>
      <SiteFooter />
    </div>
  );
}
