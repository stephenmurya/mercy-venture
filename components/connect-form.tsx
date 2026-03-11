"use client";

import { type FormEvent, useState } from "react";
import { ArrowRight } from "lucide-react";
import { bookingServices, buildWhatsAppLink } from "@/lib/site-data";

type FormState = {
  name: string;
  notes: string;
  phone: string;
  preferredDay: string;
  preferredTime: string;
  service: string;
};

const initialState: FormState = {
  name: "",
  notes: "",
  phone: "",
  preferredDay: "",
  preferredTime: "",
  service: bookingServices[0] ?? "Signature Fade",
};

export function ConnectForm() {
  const [formState, setFormState] = useState<FormState>(initialState);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const messageLines = [
      "Hello Mercy Venture Barbing,",
      `My name is ${formState.name || "a new client"}.`,
      `I want to book: ${formState.service}.`,
      formState.phone ? `My phone number is ${formState.phone}.` : "",
      formState.preferredDay ? `Preferred day: ${formState.preferredDay}.` : "",
      formState.preferredTime
        ? `Preferred time: ${formState.preferredTime}.`
        : "",
      formState.notes ? `Style notes: ${formState.notes}.` : "",
      "I found you through the website.",
    ].filter(Boolean);

    window.open(
      buildWhatsAppLink(messageLines.join("\n")),
      "_blank",
      "noopener,noreferrer",
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4 px-6 py-6 sm:px-8">
      <label className="grid gap-2 text-sm text-white/72">
        Full name
        <input
          value={formState.name}
          onChange={(event) =>
            setFormState((current) => ({ ...current, name: event.target.value }))
          }
          required
          className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-white/28 focus:border-accent/45"
          placeholder="Enter your name"
        />
      </label>

      <label className="grid gap-2 text-sm text-white/72">
        Phone number
        <input
          value={formState.phone}
          onChange={(event) =>
            setFormState((current) => ({
              ...current,
              phone: event.target.value,
            }))
          }
          className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-white/28 focus:border-accent/45"
          placeholder="+234..."
        />
      </label>

      <label className="grid gap-2 text-sm text-white/72">
        Service
        <select
          value={formState.service}
          onChange={(event) =>
            setFormState((current) => ({
              ...current,
              service: event.target.value,
            }))
          }
          className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none focus:border-accent/45"
        >
          {bookingServices.map((service) => (
            <option key={service} value={service} className="bg-black text-white">
              {service}
            </option>
          ))}
        </select>
      </label>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm text-white/72">
          Preferred day
          <input
            value={formState.preferredDay}
            onChange={(event) =>
              setFormState((current) => ({
                ...current,
                preferredDay: event.target.value,
              }))
            }
            className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-white/28 focus:border-accent/45"
            placeholder="Friday"
          />
        </label>

        <label className="grid gap-2 text-sm text-white/72">
          Preferred time
          <input
            value={formState.preferredTime}
            onChange={(event) =>
              setFormState((current) => ({
                ...current,
                preferredTime: event.target.value,
              }))
            }
            className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-white/28 focus:border-accent/45"
            placeholder="4:30 PM"
          />
        </label>
      </div>

      <label className="grid gap-2 text-sm text-white/72">
        Style notes
        <textarea
          value={formState.notes}
          onChange={(event) =>
            setFormState((current) => ({ ...current, notes: event.target.value }))
          }
          rows={5}
          className="rounded-[1.5rem] border border-white/10 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-white/28 focus:border-accent/45"
          placeholder="Low fade, dark Caesar top, clean beard line, keep it sharp for work."
        />
      </label>

      <button type="submit" className="cta-button mt-2 w-full justify-center">
        Send Booking to WhatsApp
        <ArrowRight className="size-4" />
      </button>

      <p className="text-xs leading-6 text-white/44">
        No checkout. No payment gateway. This form only routes the booking
        request directly into WhatsApp.
      </p>
    </form>
  );
}
