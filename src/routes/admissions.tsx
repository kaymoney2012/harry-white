import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { SiteHeader, SiteFooter, BackToHome } from "@/components/SiteChrome";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { submitAdmissionApplication } from "@/lib/emailjs";

export const Route = createFileRoute("/admissions")({
  head: () => ({
    meta: [
      { title: "Learn, Create & Explore — Harry White Creativity" },
      {
        name: "description",
        content:
          "Learn drawing, painting, illustration, and creative design through practical, hands-on lessons with Harry White Creativity.",
      },
      { property: "og:title", content: "Creative Learning — Harry White Creativity" },
      {
        property: "og:description",
        content: "Develop your creative skills through practical, guided learning in drawing, painting, illustration, and design with Harry White.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Admissions,
});

const benefits = [
  "Step-by-step guidance tailored to your current skill level",
  "Personal feedback and creative direction throughout each lesson",
  "Practical techniques in drawing, painting, illustration, and graphic design",
  "Projects designed to strengthen your skills and develop your creative style",
];

function Admissions() {
  const submit = submitAdmissionApplication;
  const [sending, setSending] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setSending(true);

    try {
      await submit({
        data: {
          name: values["name"] ?? "",
          email: values["email"] ?? "",
          phone: values["phone"] ?? "",
          course: values["course"] ?? "",
          experience: values["experience"] ?? "",
          goals: values["goals"] ?? "",
        },
      });
      toast.success("Application sent — Harry White will contact you with the next steps.");
      form.reset();
    } catch (error) {
      console.error(error);
      toast.error("We couldn't send your application. Please try again or email the studio directly.");
    } finally {
      setSending(false);
    }
  }

  return (
    <div id="top" className="min-h-screen">
      <SiteHeader />
      <main className="pt-28">
        <BackToHome />
        <section className="mx-auto max-w-6xl px-6 py-12">
          <div className="grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
            <div className="animate-rise">
              <p className="text-sm font-medium text-leaf">Admissions</p>
              <h1 className="mt-3 max-w-xl text-4xl leading-tight sm:text-5xl">
               Build your skills through creative practice.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground">
  Learn by doing through practical, guided lessons with Harry White. Whether
  you are picking up a pencil for the first time or looking to develop your
  creative technique, you will build skills, confidence, and your own style
  through hands-on practice.
              </p>

              <ul className="mt-8 space-y-4">
                {benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3 text-sm leading-relaxed">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-leaf/15 text-leaf">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    {benefit}
                  </li>
                ))}
              </ul>

<div className="mt-10 rounded-2xl border border-border bg-secondary/45 p-5">
  <p className="font-display text-base">What happens next?</p>
  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
    Once you send your enquiry, we will review your interests, experience,
    and creative goals. We will then get back to you with suitable lesson
    options, available times, and details about what you can expect from the
    sessions. Whether you are starting from the beginning or looking to
    strengthen an existing skill, we will help you find the right place to
    begin.
  </p>
</div>
            </div>

            <form onSubmit={handleSubmit} className="surface-card rounded-2xl p-6 sm:p-9">
              <div className="mb-7">
                <p className="text-sm font-medium text-clay">Start your application</p>
                <h2 className="mt-2 text-2xl">Tell us where you are beginning</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Share a few details and the studio will get back to you with the right next step.
                </p>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="admission-name">Full name</Label>
                  <Input id="admission-name" name="name" required maxLength={100} placeholder="Your Full Name" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="admission-email">Email address</Label>
                  <Input
                    id="admission-email"
                    name="email"
                    type="email"
                    required
                    maxLength={255}
                    placeholder="you@example.com"
                  />
                </div>
              </div>

              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="admission-phone">Phone number</Label>
                  <Input id="admission-phone" name="phone" required maxLength={40} placeholder="+234..." />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="admission-course">What would you like to learn?</Label>
                  <select
                    id="admission-course"
                    name="course"
                    required
                    defaultValue=""
                    className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm outline-none transition focus-visible:ring-1 focus-visible:ring-ring"
                  >
                    <option value="" disabled>
                      Choose a focus
                    </option>
                    <option>Drawing fundamentals</option>
                    <option>Charcoal and graphite</option>
                    <option>Painting and colour</option>
                    <option>Illustration and graphic design</option>
                    <option>Not sure yet</option>
                  </select>
                </div>
              </div>

              <div className="mt-5 space-y-2">
                <Label htmlFor="admission-experience">Tell us about your experience</Label>
                <Textarea
                  id="admission-experience"
                  name="experience"
                  required
                  rows={4}
                  maxLength={2000}
                  placeholder="Have you taken lessons before or developed a skill?"
                />
              </div>

              <div className="mt-5 space-y-2">
                <Label htmlFor="admission-goals">What would you like to achieve?</Label>
                <Textarea
                  id="admission-goals"
                  name="goals"
                  required
                  rows={4}
                  maxLength={2000}
                  placeholder="Share your goals, preferred schedule, or any questions."
                />
              </div>

              <Button type="submit" className="mt-7 w-full" disabled={sending}>
                {sending ? (
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                ) : (
                  <>
                    Send application
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </>
                )}
              </Button>
            </form>
          </div>

          <div className="mt-14 text-center">
            <Link to="/contact" className="text-sm text-primary underline-offset-4 hover:underline">
              Have a different question? Contact the studio
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}