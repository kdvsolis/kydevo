"use client";
import { useState } from "react";
import { site } from "@/data/site";

export function CopyEmail() {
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
    <p className="copy muted">
      Different email app? <button type="button" onClick={copy}>Copy my address</button>
      <span role="status"> {status}</span>
    </p>
  );
}
