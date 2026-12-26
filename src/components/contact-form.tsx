"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { site } from "@/data/site";

export default function ContactForm() {
  const [status, setStatus] = useState("");
  const [fallback, setFallback] = useState(false);
  const [sending, setSending] = useState(false);
  const readyAt = useRef(0);
  useEffect(() => { readyAt.current = Date.now() + 2000; }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    if (fallback) return;
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    if (sending || values.get("_honey")) return;
    const name = String(values.get("name")).trim();
    const email = String(values.get("email")).trim();
    const message = String(values.get("message")).trim();
    if (name.length < 2 || message.length < 10) {
      setStatus("Please enter at least 2 characters for your name and 10 for your message.");
      return;
    }
    if (Date.now() < readyAt.current) {
      setStatus("Please wait a few seconds before sending again.");
      return;
    }
    setStatus("");
    setSending(true);
    try {
      const response = await fetch("https://formsubmit.co/ajax/" + site.email, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ name, email, message, _subject: "Portfolio contact — " + name, _template: "table", _honey: "" }),
        signal: AbortSignal.timeout(20000),
      });
      const result = await response.json();
      if (!response.ok || ![true, "true"].includes(result.success)) throw new Error("Submission failed");
      if (/activat/i.test(result.message || "")) {
        setStatus("This contact form is awaiting inbox activation. Please email " + site.email + " directly for now.");
        return;
      }
      readyAt.current = Date.now() + 30000;
      form.reset();
      setStatus("Thanks! Your message was submitted.");
    } catch {
      setStatus("I couldn’t confirm delivery. Please retry or email " + site.email + " directly.");
    } finally {
      setSending(false);
    }
  }

  return <form className="contact-form" onSubmit={submit} action={"https://formsubmit.co/" + site.email} method="post">
    <input type="hidden" name="_subject" value="Portfolio contact" />
    <div hidden><input name="_honey" tabIndex={-1} autoComplete="off" aria-label="Leave blank" /></div>
    <div className="form-row">
      <label>YOUR NAME<input name="name" required minLength={2} autoComplete="name" readOnly={sending} placeholder="Your full name" /></label>
      <label>EMAIL ADDRESS<input name="email" type="email" required autoComplete="email" readOnly={sending} placeholder="you@company.com" /></label>
    </div>
    <label>YOUR IDEA<textarea name="message" required minLength={10} rows={4} readOnly={sending} placeholder="Tell me what you're building..." /></label>
    <div className="form-bottom">
      <p>All fields are required.</p>
      <button className="action" type="submit" disabled={sending} data-magnetic>
        <span>{sending ? "Sending…" : "Send message"}</span><span aria-hidden="true">↗</span>
      </button>
    </div>
    <p className="form-status" role="status">{status}</p>
  </form>;
}
