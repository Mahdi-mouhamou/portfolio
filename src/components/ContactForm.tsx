"use client";

import { useState, type FormEvent } from "react";
import type { Content } from "@/content/types";
import styles from "./Contact.module.css";

type Props = {
  labels: Content["contact"]["form"];
  email: string;
  serviceId: string;
  templateId: string;
  publicKey: string;
};

export function ContactForm({ labels, email, serviceId, templateId, publicKey }: Props) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("sending");
    try {
      const { default: emailjs } = await import("@emailjs/browser");
      await emailjs.sendForm(serviceId, templateId, form, { publicKey });
      form.reset();
      setStatus("sent");
    } catch (error) {
      console.error("EmailJS :", error);
      setStatus("failed");
    }
  }

  // Les noms des champs sont ceux attendus par le modèle EmailJS.
  return (
    <form className={styles.form} onSubmit={send}>
      <label>
        {labels.name}
        <input name="user_name" autoComplete="name" required />
      </label>
      <label>
        {labels.email}
        <input name="user_email" type="email" autoComplete="email" spellCheck={false} required />
      </label>
      <label>
        {labels.message}
        <textarea name="message" rows={5} required />
      </label>
      <button type="submit" disabled={status === "sending"}>
        {status === "sending" ? labels.sending : labels.send}
      </button>
      <p className={styles.status} role="status">
        {status === "sent" && labels.sent}
        {status === "failed" && (
          <>
            {labels.failed} <a href={`mailto:${email}`}>{email}</a>.
          </>
        )}
      </p>
    </form>
  );
}
