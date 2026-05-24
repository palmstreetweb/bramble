"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { content } from "@/lib/content";

export default function Arrangements() {
  const reduce = useReducedMotion();
  const { eyebrow, heading, intro, items } = content.arrangements;
  const tilts = [-1.5, 1, -2, 1.5, -1, 2];
  return (
    <section id="arrangements" className="relative py-24 md:py-36 overflow-hidden">
      <div
        aria-hidden
        className="absolute -left-20 top-1/3 w-72 h-72 bg-sage/25 blob"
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
                w === "Saturday." ? (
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

        <ul className="grid grid-cols-12 gap-x-6 gap-y-12">
          {items.map((a, i) => (
            <motion.li
              key={a.name}
              initial={reduce ? false : { opacity: 0, y: 24, rotate: 0 }}
              whileInView={{ opacity: 1, y: 0, rotate: tilts[i % tilts.length] }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.65, delay: (i % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="col-span-12 sm:col-span-6 lg:col-span-4 group"
            >
              <article className="bg-cream rounded-[24px] border border-rule overflow-hidden shadow-[0_8px_28px_-16px_rgba(42,34,40,0.12)] transition-transform group-hover:-translate-y-1">
                <div className="relative aspect-[4/5] bg-bg-section">
                  <Image
                    src={a.image.src}
                    alt={a.image.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <span className="absolute top-3 left-3 pill pill-sage !text-[0.7rem] !py-1">
                    {a.season}
                  </span>
                </div>
                <div className="p-6">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-serif text-[1.55rem] text-ink leading-tight">{a.name}</h3>
                    <span className="display-italic text-accent text-[1.15rem]">{a.price}</span>
                  </div>
                  <p className="mt-3 font-sans text-[0.98rem] leading-[1.55] text-ink/85">{a.blurb}</p>
                  <p className="mt-3 label">{a.stems}</p>
                </div>
              </article>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
