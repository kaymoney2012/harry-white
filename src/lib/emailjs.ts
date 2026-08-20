import emailjs from "@emailjs/browser";
import { z } from "zod";

/**
 * EmailJS configuration.
 * The service ID, template IDs and public key are publishable values and are
 * safe to ship in the browser bundle.
 */
export const EMAILJS_SERVICE_ID = "service_921i5k2";
export const EMAILJS_PUBLIC_KEY = "ENDqWTWdiHy8-LXM1";
export const EMAILJS_CONTACT_TEMPLATE_ID = "template_iphrnlk";
export const EMAILJS_AUTOREPLY_TEMPLATE_ID = "template_orwx5ix";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Enter a valid email").max(255),
  subject: z.string().trim().max(150).optional().default(""),
  message: z.string().trim().min(1, "Message is required").max(2000),
});

const admissionSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Enter a valid email").max(255),
  phone: z.string().trim().min(5, "Phone number is required").max(40),
  course: z.string().trim().min(1, "Choose a course").max(150),
  experience: z.string().trim().min(1, "Please tell us about your experience").max(2000),
  goals: z.string().trim().min(1, "Please tell us about your goals").max(2000),
});

const newsletterSchema = z.object({
  email: z.string().trim().email("Enter a valid email").max(255),
});

type Params = Record<string, string>;

/** Sends the studio notification, then the auto-reply to the sender. */
async function send(params: Params) {
  const payload: Params = {
    from_name: "Harry White Creativity website",
    time: new Date().toLocaleString(),
    ...params,
    // Common alias keys so the templates work whichever variable names they use.
    reply_to: params["email"] ?? "",
    to_name: params["name"] ?? "there",
    to_email: params["email"] ?? "",
    title: params["subject"] ?? "",
  };

  await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_CONTACT_TEMPLATE_ID, payload, {
    publicKey: EMAILJS_PUBLIC_KEY,
  });

  // Auto-reply is best-effort: never fail the user's submission because of it.
  try {
    await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_AUTOREPLY_TEMPLATE_ID, payload, {
      publicKey: EMAILJS_PUBLIC_KEY,
    });
  } catch (error) {
    console.error("Auto-reply failed", error);
  }

  return { ok: true as const };
}

export async function sendContactMessage({ data }: { data: unknown }) {
  const input = contactSchema.parse(data);
  const subject = input.subject
    ? `Harry White Creativity — ${input.subject}`
    : `Harry White Creativity — New Enquiry From ${input.name}`;

  return send({
    type: "Contact enquiry",
    subject,
    name: input.name,
    email: input.email,
    message: input.message,
  });
}

export async function submitAdmissionApplication({ data }: { data: unknown }) {
  const input = admissionSchema.parse(data);

  return send({
    type: "Admission Application",
    subject: `Harry White Creativity — New Admission Application from ${input.name}`,
    name: input.name,
    email: input.email,
    phone: input.phone,
    course: input.course,
    experience: input.experience,
    goals: input.goals,
    message: `Course: ${input.course}\nPhone: ${input.phone}\n\nExperience:\n${input.experience}\n\nGoals:\n${input.goals}`,
  });
}

export async function subscribeToNewsletter({ data }: { data: unknown }) {
  const input = newsletterSchema.parse(data);

  return send({
    type: "Newsletter subscription",
    subject: "Harry White Creativity — You have a New Newsletter Subscriber",
    name: "Newsletter subscriber",
    email: input.email,
    message: `New Newsletter Subscriber: ${input.email}`,
  });
}
