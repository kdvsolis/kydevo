"use client";

import { useEffect, useId, useRef, useState } from "react";
import { loomEmbed } from "@/lib/loom";

type ModalProps = {
  shareUrl: string;
  title: string;
  onClose: () => void;
};

function LoomModal({ shareUrl, title, onClose }: ModalProps) {
  const titleId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key !== "Tab") return;
      const dialog = dialogRef.current;
      if (!dialog) return;
      const nodes = Array.from(dialog.querySelectorAll<HTMLElement>("a, button, iframe"));
      if (nodes.length === 0) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <div
      className="modal"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="modal-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        ref={dialogRef}
      >
        <div className="modal-bar">
          <p id={titleId}>{title}</p>
          <a href={shareUrl} target="_blank" rel="noopener noreferrer">Open on Loom</a>
          <button ref={closeRef} type="button" onClick={onClose}>Close</button>
        </div>
        <div className="modal-frame">
          <iframe
            src={loomEmbed(shareUrl)}
            title={title}
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
          />
        </div>
      </div>
    </div>
  );
}

type LinkProps = {
  shareUrl: string;
  title: string;
  className?: string;
  children: React.ReactNode;
};

/** Click opens a lazy Loom embed. Without JavaScript, or with a modified click, the share URL still works. */
export function LoomLink({ shareUrl, title, className, children }: LinkProps) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLAnchorElement>(null);

  function close() {
    setOpen(false);
    triggerRef.current?.focus();
  }

  return (
    <>
      <a
        ref={triggerRef}
        href={shareUrl}
        className={className}
        rel="noopener noreferrer"
        onClick={(event) => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
          event.preventDefault();
          setOpen(true);
        }}
      >
        {children}
      </a>
      {open && <LoomModal shareUrl={shareUrl} title={title} onClose={close} />}
    </>
  );
}
