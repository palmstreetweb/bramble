"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import Logo from "./Logo";
import { content } from "@/lib/content";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-[background,backdrop-filter] duration-500 ${
          scrolled ? "bg-bg/80 backdrop-blur-md" : "bg-transparent"
        }`}
      >
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 py-4 md:py-5 flex items-center justify-between gap-6">
          <a href="#top" className="-m-2 p-2 rounded-full">
            <Logo />
          </a>

          <nav className="hidden md:flex items-center gap-2" aria-label="Primary">
            {content.nav.links.map((l) => (
              <a
                key={l.name}
                href={l.href}
                className="font-sans text-[0.92rem] text-ink hover:text-accent transition-colors px-4 py-2 rounded-full"
              >
                {l.name}
              </a>
            ))}
            <a
              href={content.nav.cta.href}
              className="ml-2 inline-flex items-center gap-2 bg-accent text-on-accent text-[0.92rem] px-5 py-2.5 rounded-full hover:bg-accent-hover transition-colors"
            >
              {content.nav.cta.name}
              <span aria-hidden>→</span>
            </a>
          </nav>

          <button
            type="button"
            className="md:hidden inline-flex items-center justify-center w-12 h-12 -mr-2 rounded-full text-ink"
            aria-expanded={open}
            aria-controls="bramble-mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span aria-hidden className="block w-6">
              <span className={`block h-px bg-ink transition-transform ${open ? "translate-y-[5px] rotate-45" : ""}`} />
              <span className={`block h-px bg-ink mt-[5px] transition-opacity ${open ? "opacity-0" : ""}`} />
              <span className={`block h-px bg-ink mt-[5px] transition-transform ${open ? "-translate-y-[6px] -rotate-45" : ""}`} />
            </span>
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="bramble-mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed inset-0 z-40 md:hidden bg-bg"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="pt-24 px-6 pb-12 h-full flex flex-col">
              <ul className="flex flex-col gap-5">
                {content.nav.links.map((l, i) => (
                  <motion.li
                    key={l.name}
                    initial={reduce ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: 0.05 + i * 0.06 }}
                  >
                    <a
                      href={l.href}
                      onClick={() => setOpen(false)}
                      className="font-serif text-[2.4rem] leading-tight text-ink"
                    >
                      {l.name}
                    </a>
                  </motion.li>
                ))}
              </ul>
              <a
                href={content.nav.cta.href}
                onClick={() => setOpen(false)}
                className="mt-auto inline-flex items-center justify-between bg-accent text-on-accent text-lg px-6 py-4 rounded-full"
              >
                {content.nav.cta.name}
                <span aria-hidden>→</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
