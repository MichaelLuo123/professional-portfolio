"use client";

import { ModeToggle } from "@/components/mode-toggle";
import { DATA } from "@/data/resume";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const sections = ["Research", "Projects", "Experience", "Education", "Skills"];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function dismiss(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    }
    document.addEventListener("keydown", dismiss);
    return () => document.removeEventListener("keydown", dismiss);
  }, [open]);

  return (
    <header className="sticky top-0 z-20 border-b bg-background/95 backdrop-blur-md print:hidden">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <nav
        aria-label="Main"
        className="page-width relative flex h-16 items-center justify-between gap-3 sm:h-[72px]"
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
        }}
      >
        <Link
          className="grid size-9 place-items-center rounded-[10px] bg-foreground text-[17px] font-bold tracking-[-.065em] text-background"
          href="/#top"
          aria-label="Michael Luo, home"
          onClick={() => setOpen(false)}
        >
          ML
        </Link>
        <div className="ml-auto flex items-center gap-2 md:order-last md:ml-0 md:gap-4">
          <ModeToggle />
          <a
            href={DATA.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="resume-link"
            onClick={() => setOpen(false)}
          >
            Résumé <ArrowUpRight aria-hidden="true" size={16} />
            <span className="sr-only"> (PDF, opens in a new tab)</span>
          </a>
          <button
            ref={button}
            type="button"
            className="grid size-10 place-items-center rounded-md hover:bg-muted md:hidden"
            aria-expanded={open}
            aria-controls="sections"
            aria-label={open ? "Close navigation" : "Open navigation"}
            onClick={() => setOpen(!open)}
          >
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
        <div id="sections" className={`section-links ${open ? "flex" : "hidden md:flex"}`}>
          {sections.map((label) => (
            <a key={label} href={`/#${label.toLowerCase()}`} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
        </div>
      </nav>
      {open && (
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-full -z-10 h-screen bg-black/10 md:hidden"
          onClick={() => setOpen(false)}
        />
      )}
    </header>
  );
}
