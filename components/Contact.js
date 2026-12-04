"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Send, CheckCircle2 } from "lucide-react";
import { contact, site } from "@/lib/content";
import { Section, SectionHeader } from "./ui/Section";

export default function Contact() {
  const [status, setStatus] = useState("idle"); // idle | sending | sent
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setStatus("sending");

    // Client-side mailto fallback (no backend required)
    const subject = encodeURIComponent(`Message from ${form.name || "website visitor"}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;

    setTimeout(() => {
      setStatus("sent");
      setForm({ name: "", email: "", message: "" });
    }, 600);
  }

  return (
    <Section id="contact">
      <div className="grid items-start gap-12 lg:grid-cols-2">
        <div>
          <SectionHeader title={contact.title} subtitle={contact.subtitle} />
          <p className="mt-2 max-w-md text-base leading-relaxed text-slate-600 dark:text-slate-400">
            {contact.text}
          </p>

          <a
            href={`mailto:${site.email}`}
            className="mt-8 inline-flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-brand-indigo shadow-sm transition hover:border-brand-magenta/40 hover:shadow-md dark:border-slate-700 dark:bg-slate-900 dark:text-white"
          >
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-brand-magenta/10 text-brand-magenta">
              <Mail className="h-4 w-4" />
            </span>
            <span>
              <span className="block text-xs font-normal text-slate-500 dark:text-slate-400">
                {contact.emailLabel}
              </span>
              {site.email}
            </span>
          </a>
        </div>

        <motion.form
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          onSubmit={handleSubmit}
          className="card-surface space-y-4 p-6 md:p-8"
        >
          <div>
            <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              value={form.name}
              onChange={handleChange}
              className="input-field"
              placeholder="Your name"
            />
          </div>
          <div>
            <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              value={form.email}
              onChange={handleChange}
              className="input-field"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={4}
              value={form.message}
              onChange={handleChange}
              className="input-field resize-none"
              placeholder="What would you like to discuss?"
            />
          </div>

          <button
            type="submit"
            disabled={status === "sending"}
            className="btn-primary w-full disabled:opacity-70"
          >
            {status === "sent" ? (
              <>
                <CheckCircle2 className="h-4 w-4" />
                Opening email client…
              </>
            ) : status === "sending" ? (
              "Preparing…"
            ) : (
              <>
                <Send className="h-4 w-4" />
                {contact.button}
              </>
            )}
          </button>
          <p className="text-center text-xs text-slate-500 dark:text-slate-500">
            Opens your email app with the message ready to send.
          </p>
        </motion.form>
      </div>
    </Section>
  );
}
