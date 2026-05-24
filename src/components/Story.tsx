"use client";

import { motion, useReducedMotion } from "motion/react";
import { content } from "@/lib/content";

export default function Story() {
  const reduce = useReducedMotion();
  const { eyebrow, heading, body, pull } = content.story;
  return (
    <section className="relative py-24 md:py-36">
      <div className="max-w-[1280px] mx-auto px-5 md:px-8">
        <div className="grid grid-cols-12 gap-x-8 gap-y-10 items-start">
          <div className="col-span-12 md:col-span-4">
            <span className="label !text-accent">{eyebrow}</span>
            <motion.h2
              initial={reduce ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-120px" }}
              transition={{ duration: 0.8 }}
              className="display text-[clamp(2.4rem,5.5vw,4.4rem)] text-ink mt-4 leading-[1.02]"
            >
              {heading.split(" ").map((w, i) =>
                w === "purpose." ? (
                  <span key={i} className="display-italic text-accent">{w}</span>
                ) : (
                  <span key={i}>{w} </span>
                )
              )}
            </motion.h2>
          </div>
          <div className="col-span-12 md:col-span-8 md:pl-6">
            <div className="space-y-6 max-w-[58ch]">
              {body.map((p, i) => (
                <motion.p
                  key={i}
                  initial={reduce ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.7, delay: i * 0.08 }}
                  className="font-sans text-[1.05rem] leading-[1.7] text-ink/85"
                >
                  {p}
                </motion.p>
              ))}
            </div>

            <motion.blockquote
              initial={reduce ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.85, delay: 0.25 }}
              className="relative mt-14 md:mt-20 max-w-[36ch]"
            >
              <span aria-hidden className="display-italic text-accent text-[5rem] absolute -top-8 -left-2 leading-none select-none">
                &ldquo;
              </span>
              <p className="display-italic text-[1.7rem] md:text-[2rem] text-ink leading-[1.25] pl-7">
                {pull}
              </p>
            </motion.blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}
