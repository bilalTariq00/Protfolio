"use client";

import { useState } from "react";
import { EMAIL, LINKEDIN, GITHUB, CV } from "@/lib/data";

export default function Contact() {
  const [status, setStatus] = useState("idle");

  const send = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!res.ok) throw new Error(`Contact form returned ${res.status}`);
      form.reset();
      setStatus("sent");
    } catch (err) {
      console.error(err);
      setStatus("failed");
    }
  };

  return (
    <section id="contact" className="contact">
      <div className="wrap contact-grid">
        <div>
          <h2>Got something to build?</h2>
          <p className="lead">Tell me what it is and where it stands. I read every message myself.</p>
          <ul className="ways">
            <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
            <li><a href={LINKEDIN}>LinkedIn</a></li>
            <li><a href={GITHUB}>GitHub</a></li>
            <li><a href={CV}>Download CV</a></li>
          </ul>
        </div>
        <form onSubmit={send}>
          <label>Your name<input name="name" autoComplete="name" required maxLength={100} /></label>
          <label>Your email<input name="email" type="email" autoComplete="email" required maxLength={200} /></label>
          <label>Your message<textarea name="message" rows={5} required maxLength={5000} /></label>
          <button className="button" disabled={status === "sending"}>{status === "sending" ? "Sending" : "Send message"}</button>
          <p className="status" role="status">
            {status === "sent" && "Sent. Thank you, I'll reply by email."}
            {status === "failed" && <>That didn&rsquo;t send. Please email me at <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</>}
          </p>
        </form>
      </div>
      <p className="wrap sign">Muhammad Bilal, Islamabad</p>
    </section>
  );
}
