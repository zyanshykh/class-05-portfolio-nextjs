"use client";
import type { FormEvent } from "react";

// Opens the visitor's email app with the message filled in
function handleSubmit(e: FormEvent<HTMLFormElement>) {
  e.preventDefault();
  const data = new FormData(e.currentTarget);
  const subject = encodeURIComponent(`Portfolio message from ${data.get("name")}`);
  const body = encodeURIComponent(
    `${data.get("message")}\n\nReply to: ${data.get("email")}`
  );
  window.location.href = `mailto:${process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? ""}?subject=${subject}&body=${body}`;
}

export default function Contact() {
  return (
    <section className="wrap grid gap-10 py-14 md:grid-cols-2 md:py-24">
      <div>
        <h1 className="text-5xl sm:text-6xl">Contact me</h1>
        <p className="mt-6 max-w-sm text-lg text-ink/75">
          Fill in the form. Your email app will open with the message ready to send.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <label className="block font-semibold">
          Name
          <input type="text" name="name" autoComplete="name" className="field" required />
        </label>
        <label className="block font-semibold">
          Email
          <input type="email" name="email" autoComplete="email" className="field" required />
        </label>
        <label className="block font-semibold">
          Message
          <textarea name="message" rows={5} className="field" required />
        </label>
        <button type="submit" className="btn-main w-full">Open email app</button>
      </form>
    </section>
  );
}
