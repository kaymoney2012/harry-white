import { useState } from "react";
import { Mail, Phone, Send, Loader2 } from "lucide-react";
import { SocialLinks, PHONE_DISPLAY, PHONE_LINK } from "@/components/SiteChrome";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { sendContactMessage, subscribeToNewsletter } from "@/lib/emailjs";

export function Contact() {
  const send = sendContactMessage;
  const subscribe = subscribeToNewsletter;
  const [sending, setSending] = useState(false);
  const [subscribing, setSubscribing] = useState(false);

  async function handleContact(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setSending(true);
    try {
      await send({
        data: {
          name: values["name"] ?? "",
          email: values["email"] ?? "",
          subject: values["subject"] ?? "",
          message: values["message"] ?? "",
        },
      });
      toast.success("Message sent — Harry will be in touch shortly.");
      form.reset();
    } catch (error) {
      console.error(error);
      toast.error("Couldn't send that. Please check your details and try again.");
    } finally {
      setSending(false);
    }
  }

  async function handleNewsletter(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const email = String(new FormData(form).get("newsletterEmail") ?? "");
    setSubscribing(true);
    try {
      await subscribe({ data: { email } });
      toast.success("You have successfully subscribed.");
      form.reset();
    } catch (error) {
      console.error(error);
      toast.error("Subscription failed. Please try a valid email.");
    } finally {
      setSubscribing(false);
    }
  }

  return (
    <section id="contact" className="paint-wash scroll-mt-24 bg-accent/40 py-20">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[0.85fr_1fr]">
        <div>
          <p className="text-sm font-medium text-rose">Contact Us</p>
          <h2 className="mt-3 text-3xl sm:text-4xl">
            <span className="text-aurora">Commission a Piece</span> or Get in Touch
          </h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
            Have a project in mind? Whether you're commissioning an original artwork or making an
            enquiry, the Harry White Studio is here to help. Tell us about your idea, preferred
            size, and any reference images, and we'll be in touch to discuss the details and provide
            a personalised quotation.
          </p>

          <div className="mt-6 flex flex-col gap-3">
            <a
              href="mailto:ayoifekay2012@gmail.com"
              className="inline-flex items-center gap-3 text-sm transition hover:text-primary"
            >
              <Mail className="h-4 w-4 text-clay" aria-hidden="true" />
              ayoifekay2012@gmail.com
            </a>
            <a
              href={`tel:${PHONE_LINK}`}
              className="inline-flex items-center gap-3 text-sm transition hover:text-primary"
            >
              <Phone className="h-4 w-4 text-leaf" aria-hidden="true" />
              {PHONE_DISPLAY}
            </a>
          </div>

          <SocialLinks className="mt-6 flex items-center gap-3" />

          <div className="card-art mt-8 p-6">
            <h3 className="font-display text-base">Join Our Newsletter</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Receive the latest artwork releases, behind-the-scenes studio updates, exhibition
              news, and exclusive announcements from Harry White Studio. One carefully curated email
              each month, with no unnecessary clutter.
            </p>
            <form onSubmit={handleNewsletter} className="mt-4 flex flex-col gap-3 sm:flex-row">
              <Label htmlFor="newsletterEmail" className="sr-only">
                Email address
              </Label>
              <Input
                id="newsletterEmail"
                name="newsletterEmail"
                type="email"
                required
                maxLength={255}
                placeholder="you@example.com"
              />
              <Button type="submit" variant="secondary" disabled={subscribing}>
                {subscribing ? (
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                ) : (
                  "Subscribe"
                )}
              </Button>
            </form>
          </div>
        </div>

        <form onSubmit={handleContact} className="card-art p-7 sm:p-9">
          <span className="text-aurora flex justify-center text-2xl font-extrabold animate-bounce">
            Contact Us
          </span>
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input id="name" name="name" required maxLength={100} placeholder="Full Name" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                name="email"
                type="email"
                required
                maxLength={255}
                placeholder="Email Address"
              />
            </div>
          </div>
          <div className="mt-5 space-y-2">
            <Label htmlFor="subject">Subject</Label>
            <Input
              id="subject"
              name="subject"
              maxLength={150}
              placeholder="Describe your artwork idea…"
            />
          </div>
          <div className="mt-5 space-y-2">
            <Label htmlFor="message">Message</Label>
            <Textarea
              id="message"
              name="message"
              required
              rows={6}
              maxLength={2000}
              placeholder="Share your ideas, preferred size, and any special details…"
            />
          </div>
          <Button type="submit" className="mt-7 w-full" disabled={sending}>
            {sending ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            ) : (
              <>
                <Send className="h-4 w-4" aria-hidden="true" />
                Send message
              </>
            )}
          </Button>
        </form>
      </div>
    </section>
  );
}
