"use client";

import { motion, useReducedMotion } from "motion/react";
import { content } from "@/lib/content";

const STATUS_STYLES = {
  open: "pill-sage",
  waitlist: "pill-ochre",
  full: "pill-rose",
} as const;

export default function Workshops() {
  const reduce = useReducedMotion();
  const { eyebrow, heading, intro, items } = content.workshops;
  return (
    <section id="workshops" className="relative py-24 md:py-36">
      <div className="relative max-w-[1280px] mx-auto px-5 md:px-8">
        <div className="grid grid-cols-12 gap-x-8 gap-y-10 mb-14 md:mb-20">
          <div className="col-span-12 md:col-span-4">
            <span className="label !text-accent">{eyebrow}</span>
            <motion.h2
              initial={reduce ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-120px" }}
              transition={{ duration: 0.8 }}
              className="display text-[clamp(2.4rem,5.5vw,4.4rem)] text-ink mt-4"
            >
              {heading.split(" ").map((w, i) =>
                w === "yourself." ? (
                  <span key={i} className="display-italic text-accent">{w}</span>
                ) : (
                  <span key={i}>{w} </span>
                )
              )}
            </motion.h2>
          </div>
          <div className="col-span-12 md:col-span-8 md:pl-6">
            <p className="font-sans text-[1.05rem] leading-[1.7] text-ink/85 max-w-[58ch]">{intro}</p>
          </div>
        </div>

        <ol className="space-y-3 md:space-y-4">
          {items.map((w, i) => (
            <motion.li
              key={i}
              initial={reduce ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
            >
              <button
                type="button"
                disabled={w.status === "full"}
                onClick={() => {
                  const el = document.getElementById("order");
                  el?.scrollIntoView({ behavior: "smooth" });
                }}
                className={`group w-full text-left bg-cream border border-rule rounded-[22px] p-5 md:p-7 transition-colors hover:border-accent disabled:cursor-not-allowed disabled:hover:border-rule disabled:opacity-75`}
              >
                <div className="grid grid-cols-12 gap-3 md:gap-4 items-center">
                  <span className="col-span-3 md:col-span-2 font-serif text-[1.05rem] text-accent">
                    {w.date}
                  </span>
                  <div className="col-span-9 md:col-span-6">
                    <h3 className="font-serif text-[1.35rem] text-ink leading-tight">{w.title}</h3>
                    <p className="mt-1 font-sans text-[0.92rem] text-ink-muted">{w.detail}</p>
                  </div>
                  <div className="col-span-6 md:col-span-2 md:text-right">
                    <span className={`pill ${STATUS_STYLES[w.status]} !text-[0.7rem]`}>
                      {w.spots}
                    </span>
                  </div>
                  <div className="col-span-6 md:col-span-2 md:text-right">
                    <span className="font-serif text-[1.15rem] text-ink">{w.price}</span>
                    {w.status !== "full" && (
                      <span aria-hidden className="block mt-1 text-accent text-[0.85rem] opacity-0 group-hover:opacity-100 transition-opacity">
                        Reserve →
                      </span>
                    )}
                  </div>
                </div>
              </button>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
