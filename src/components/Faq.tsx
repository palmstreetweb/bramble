"use client";

import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { useState } from "react";
import { content } from "@/lib/content";

export default function Faq() {
  const reduce = useReducedMotion();
  const { heading, items } = content.faq;
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="relative py-24 md:py-36">
      <div className="max-w-[1280px] mx-auto px-5 md:px-8">
        <div className="grid grid-cols-12 gap-x-8 gap-y-10 mb-14 md:mb-16">
          <div className="col-span-12 md:col-span-4">
            <span className="label !text-accent">FAQ</span>
            <motion.h2
              initial={reduce ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-120px" }}
              transition={{ duration: 0.8 }}
              className="display text-[clamp(2.2rem,5vw,4rem)] text-ink mt-4"
            >
              {heading.split(" ").map((w, i) =>
                w === "asked." ? (
                  <span key={i} className="display-italic text-accent">{w}</span>
                ) : (
                  <span key={i}>{w} </span>
                )
              )}
            </motion.h2>
          </div>
          <div className="col-span-12 md:col-span-8 md:pl-6">
            <ul className="space-y-3">
              {items.map((q, i) => {
                const isOpen = open === i;
                return (
                  <li key={i} className="bg-cream rounded-[22px] border border-rule overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      aria-controls={`br-faq-${i}`}
                      className="w-full text-left p-6 md:p-7 flex items-baseline gap-4"
                    >
                      <span className="font-serif text-accent text-[1.1rem] mt-px">{String(i + 1).padStart(2, "0")}.</span>
                      <span className="font-serif text-[1.15rem] md:text-[1.35rem] text-ink leading-snug flex-1">
                        {q.question}
                      </span>
                      <span
                        aria-hidden
                        className={`font-serif text-accent text-[1.5rem] transition-transform ${isOpen ? "rotate-45" : ""}`}
                      >
                        +
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={`br-faq-${i}`}
                          initial={reduce ? false : { height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35 }}
                          className="overflow-hidden"
                        >
                          <p className="font-sans text-[1rem] leading-[1.65] text-ink/85 px-6 md:px-7 pb-6 md:pb-7 pl-12 md:pl-14 max-w-[62ch]">
                            {q.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
