"use client";

import { useState } from "react";
import { Send, Loader2 } from "@/components/icons";

type FormState = {
  name: string;
  email: string;
  subject: string;
  message: string;
  company: string; // honeypot
};

const initial: FormState = {
  name: "",
  email: "",
  subject: "",
  message: "",
  company: "",
};

export function ContactForm() {
  const [form, setForm] = useState<FormState>(initial);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const onChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error || "Something went wrong. Please try again.");
        return;
      }
      setStatus("success");
      setFeedback("Thank you — your message has been received. I’ll get back to you as soon as I can.");
      setForm(initial);
    } catch {
      setStatus("error");
      setFeedback("Network error. Please check your connection and try again.");
    }
  };

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate>
      {/* Honeypot */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="company">Company</label>
        <input
          id="company"
          name="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.company}
          onChange={onChange}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="block text-[0.82rem] font-medium text-fg mb-2">
            Full name <span className="text-accent">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            maxLength={100}
            autoComplete="name"
            value={form.name}
            onChange={onChange}
            className="input-field"
            placeholder="Your name"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-[0.82rem] font-medium text-fg mb-2">
            Email address <span className="text-accent">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            maxLength={160}
            autoComplete="email"
            value={form.email}
            onChange={onChange}
            className="input-field"
            placeholder="you@example.com"
          />
        </div>
      </div>

      <div>
        <label htmlFor="subject" className="block text-[0.82rem] font-medium text-fg mb-2">
          Subject <span className="text-accent">*</span>
        </label>
        <select
          id="subject"
          name="subject"
          required
          value={form.subject}
          onChange={onChange}
          className="input-field"
        >
          <option value="">Select a subject</option>
          <option value="Website or Web Development">Website or Web Development</option>
          <option value="Graphic Design">Graphic Design</option>
          <option value="Video Editing / Content">Video Editing / Content</option>
          <option value="Collaboration">Collaboration</option>
          <option value="General Inquiry">General Inquiry</option>
        </select>
      </div>

      <div>
        <label htmlFor="message" className="block text-[0.82rem] font-medium text-fg mb-2">
          Message <span className="text-accent">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          minLength={20}
          maxLength={2000}
          rows={6}
          value={form.message}
          onChange={onChange}
          className="input-field resize-y min-h-[140px]"
          placeholder="Tell me about your project, idea, or inquiry..."
        />
        <p className="mt-2 text-[0.74rem] text-muted/70 text-right">
          {form.message.length}/2000
        </p>
      </div>

      <div className="pt-2 flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <button
          type="submit"
          disabled={status === "loading"}
          className="btn-primary disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {status === "loading" ? (
            <>
              <Loader2 size={16} className="animate-spin" aria-hidden="true" /> Sending...
            </>
          ) : (
            <>
              Send Message <Send size={15} aria-hidden="true" />
            </>
          )}
        </button>
        <p className="text-[0.75rem] text-muted/70">
          No spam. Your information is used only to respond.
        </p>
      </div>

      {feedback && (
        <p
          className={`text-[0.9rem] leading-7 pt-2 ${
            status === "success" ? "form-success" : "form-error"
          }`}
          role="status"
          aria-live="polite"
        >
          {feedback}
        </p>
      )}
    </form>
  );
}
