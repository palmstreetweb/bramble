"use client";

import { motion, useReducedMotion } from "motion/react";
import { content } from "@/lib/content";

export default function Subscriptions() {
  const reduce = useReducedMotion();
  const { eyebrow, heading, intro, items } = content.subscriptions;
  return (
    <section id="subscriptions" className="relative py-24 md:py-36 bg-bg-deep/60">
      <div
        aria-hidden
        className="absolute top-12 right-12 w-40 h-40 bg-accent/15 blob hidden md:block"
      />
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
                w === "bench." ? (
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

        <ul className="grid grid-cols-12 gap-6">
          {items.map((t, i) => (
            <motion.li
              key={t.tier}
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="col-span-12 md:col-span-4"
            >
              <article
                className={`relative h-full p-7 md:p-9 bg-cream rounded-[28px] border border-rule shadow-[0_6px_24px_-12px_rgba(42,34,40,0.08)] transition-transform hover:-translate-y-1 ${
                  t.popular ? "ring-2 ring-accent/50" : ""
                }`}
              >
                {t.popular && (
                  <span className="absolute -top-3 left-7 bg-accent text-on-accent font-sans text-[0.72rem] tracking-[0.14em] uppercase px-3 py-1 rounded-full">
                    Most popular
                  </span>
                )}
                <div className="flex items-baseline justify-between mb-6">
                  <span className="font-serif text-[3.4rem] text-accent leading-none">{t.tier}</span>
                  <span className="label">{t.cadence.split("·")[0].trim()}</span>
                </div>
                <h3 className="display text-[2rem] text-ink">{t.name}</h3>
                <p className="display-italic text-accent text-[1.3rem] mt-2">{t.price}</p>
                <p className="mt-4 font-sans text-[0.98rem] leading-[1.6] text-ink/85">
                  {t.blurb}
                </p>
                <ul className="mt-6 space-y-2.5 border-t border-rule pt-5">
                  {t.features.map((f) => (
                    <li key={f} className="flex gap-3 items-baseline font-sans text-[0.92rem] text-ink/85 leading-[1.55]">
                      <span aria-hidden className="text-accent">✿</span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="#order"
                  className={`mt-7 inline-flex items-center gap-2 w-full justify-center text-[0.95rem] rounded-full px-5 py-3 transition-colors ${
                    t.popular
                      ? "bg-accent text-on-accent hover:bg-accent-hover"
                      : "bg-bg-section text-ink border border-rule hover:border-accent hover:text-accent"
                  }`}
                >
                  Choose {t.name}
                  <span aria-hidden>→</span>
                </a>
              </article>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
