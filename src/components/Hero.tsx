"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { content } from "@/lib/content";

export default function Hero() {
  const reduce = useReducedMotion();
  return (
    <section id="top" className="relative overflow-hidden pt-10 md:pt-16 pb-24 md:pb-32">
      {/* Decorative blob shapes */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 -left-32 w-[36rem] h-[36rem] bg-accent/25 blob"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-24 -right-24 w-[30rem] h-[30rem] bg-sage/40 blob"
        style={{ animationDelay: "-9s" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/2 right-1/3 w-[18rem] h-[18rem] bg-ochre/25 blob"
        style={{ animationDelay: "-3s" }}
      />

      <div className="relative max-w-[1280px] mx-auto px-5 md:px-8 grid grid-cols-12 gap-x-6 gap-y-12 items-center">
        <div className="col-span-12 lg:col-span-7 order-2 lg:order-1">
          <motion.p
            initial={reduce ? false : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="label !text-accent mb-4 md:mb-6"
          >
            ✿ {content.hero.eyebrow}
          </motion.p>

          <h1 className="display text-[clamp(3rem,9vw,7.8rem)] text-ink">
            {content.hero.headline.map((line, i) => (
              <motion.span
                key={i}
                initial={reduce ? false : { opacity: 0, y: 32, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.95, delay: 0.18 + i * 0.16, ease: [0.22, 1.1, 0.4, 1] }}
                className="block"
              >
                {i === 1 ? (
                  <span>
                    <span>like a </span>
                    <span className="display-italic text-accent">small Saturday.</span>
                  </span>
                ) : (
                  line
                )}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.65 }}
            className="mt-7 md:mt-10 max-w-xl font-sans text-[1.05rem] md:text-[1.15rem] leading-[1.65] text-ink/85"
          >
            {content.hero.sublede}
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="mt-8 flex flex-wrap gap-2"
          >
            {content.hero.chips.map((c) => (
              <span
                key={c.label}
                className={`pill pill-${c.tone}`}
              >
                <span aria-hidden>✿</span>
                {c.label}
              </span>
            ))}
          </motion.div>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.0 }}
            className="mt-10 flex flex-wrap gap-3"
          >
            <a
              href={content.hero.cta.primary.href}
              className="group inline-flex items-center gap-3 bg-accent text-on-accent px-7 py-4 rounded-full text-[1rem] hover:bg-accent-hover transition-colors"
            >
              {content.hero.cta.primary.name}
              <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
            </a>
            <a
              href={content.hero.cta.secondary.href}
              className="inline-flex items-center gap-2 bg-cream border border-rule text-ink px-6 py-4 rounded-full text-[1rem] hover:border-accent hover:text-accent transition-colors"
            >
              {content.hero.cta.secondary.name}
            </a>
          </motion.div>
        </div>

        {/* Image with rotated frame */}
        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.94, rotate: -2 }}
          animate={{ opacity: 1, scale: 1, rotate: -2 }}
          transition={{ duration: 1.0, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="col-span-12 lg:col-span-5 order-1 lg:order-2"
        >
          <div className="relative aspect-[4/5] max-w-md lg:max-w-none mx-auto">
            <div
              aria-hidden
              className="absolute inset-0 bg-accent/20 blob"
              style={{ animationDelay: "-4s" }}
            />
            <div
              className="absolute inset-3 overflow-hidden bg-bg-section"
              style={{ borderRadius: "55% 45% 50% 50% / 50% 60% 40% 50%" }}
            >
              <Image
                src={content.hero.image.src}
                alt={content.hero.image.alt}
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 40vw"
                className="object-cover"
              />
            </div>
            <span
              aria-hidden
              className="absolute -top-3 -right-3 w-14 h-14 bg-ochre/80 rounded-full flex items-center justify-center text-on-accent font-serif text-lg rotate-12"
            >
              ✿
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
