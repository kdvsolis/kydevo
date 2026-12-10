"use client";
import { useState } from "react";
import { site } from "@/data/site";
import { mailProviders } from "@/data/mail";

export function EmailButtons() {
  const [status, setStatus] = useState("");

  async function copy() {
    try {
      await navigator.clipboard.writeText(site.email);
      setStatus("Address copied.");
    } catch {
      setStatus(`Copying was blocked. The address is ${site.email}`);
    }
  }

  return (
    <div className="mail-card">
      <h2>Email me about your project</h2>
      <p>Choose your email service. A new message opens in another tab, ready to fill in.</p>
      <div className="mail-buttons">
        {mailProviders.map((p) => (
          <a key={p.name} className="btn btn-ghost" href={p.url} target="_blank" rel="noopener noreferrer">{p.name}</a>
        ))}
      </div>
      <p className="muted">Using something else? Send to {site.email}</p>
      <button type="button" className="btn btn-primary" onClick={copy}>Copy email address</button>
      <p className="muted" role="status">{status}</p>
    </div>
  );
}
