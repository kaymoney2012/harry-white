import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader, SiteFooter, BackToHome } from "@/components/SiteChrome";
import { Contact } from "@/components/Contact";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Harry White Creativity — Commissions & Enquiries" },
      { name: "description", content: "Message Harry White about a commission, a print or an exhibition, or subscribe to the studio newsletter." },
      { property: "og:title", content: "Contact Harry White — Commissions & Enquiries" },
      { property: "og:description", content: "Send a message to the studio, or join the monthly newsletter." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <div id="top" className="min-h-screen">
      <SiteHeader />
      <main className="pt-24">
        <BackToHome />
        <Contact />
      </main>
      <SiteFooter />
    </div>
  );
}
