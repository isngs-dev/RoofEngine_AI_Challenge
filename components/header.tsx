"use client";

import { AnimatePresence, m } from "framer-motion";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { FORM_HREF } from "@/lib/site";
import { Logo } from "./logo";

const links = [
  { href: "#the-challenge", label: "The Challenge" },
  { href: "#what-it-does", label: "What It Does" },
  { href: "#growth-system", label: "The Growth System" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    const wide = matchMedia("(width >= 64rem)");
    const close = () => setOpen(false);
    addEventListener("keydown", onKey);
    wide.addEventListener("change", close);
    return () => {
      removeEventListener("keydown", onKey);
      wide.removeEventListener("change", close);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white">
      <div className="wrap flex h-[4.5rem] items-center justify-between gap-3">
        <div className="flex items-center gap-4">
          <a href="#top" aria-label="Roof Engine AI, back to top" className="py-2 text-navy max-[22rem]:[&_svg+svg]:hidden">
            <Logo />
          </a>
          {/* Phones have no room beside the button and menu; the logo is in the footer there. */}
          <Image src="/isn-logo.webp" alt="iSN" width={246} height={95} unoptimized className="hidden h-7 w-auto border-l border-line pl-4 sm:block" />
        </div>
        <nav aria-label="Main" className="hidden items-center gap-9 lg:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="group relative py-2 text-[0.95rem] font-medium text-ink">
              {l.label}
              <span className="absolute inset-x-0 bottom-1 h-0.5 origin-left scale-x-0 bg-orange transition-transform duration-300 ease-out group-hover:scale-x-100" />
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-1">
          <a href={FORM_HREF} className="btn btn-sm whitespace-nowrap" onClick={() => setOpen(false)}>
            Call Me!
          </a>
          <button
            ref={toggle}
            type="button"
            className="grid size-11 place-items-center text-navy lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <m.nav
            id="mobile-nav"
            aria-label="Main"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22 }}
            className="absolute inset-x-0 top-full border-b border-line bg-white shadow-[0_24px_40px_-28px_rgb(16_29_53/0.5)] lg:hidden"
          >
            <ul className="wrap pb-5">
              {links.map((l) => (
                <li key={l.href} className="border-b border-line last:border-0">
                  <a href={l.href} onClick={() => setOpen(false)} className="block py-4 font-display text-xl font-bold text-navy">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </m.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
