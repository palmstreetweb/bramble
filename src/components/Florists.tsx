"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { content } from "@/lib/content";

export default function Florists() {
  const reduce = useReducedMotion();
  const { eyebrow, heading, intro, people } = content.florists;
  return (
    <section id="florists" className="relative py-24 md:py-36 bg-bg-deep/40">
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
                w === "van." ? (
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
          {people.map((p, i) => (
            <motion.li
              key={p.slug}
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="col-span-12 sm:col-span-6 lg:col-span-4"
            >
              <Link href={`/florists/${p.slug}`} className="group block focus:outline-none">
                <div className="relative aspect-[4/5] bg-bg-section overflow-hidden rounded-[28px] border border-rule">
                  <Image
                    src={p.image.src}
                    alt={p.image.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <span className="absolute top-4 left-4 pill pill-rose !text-[0.7rem] !py-1">
                    No. {String(i + 1).padStart(2, "0")}
                  </span>
                  <div
                    aria-hidden
                    className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/45 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"
                  />
                  <span className="absolute bottom-4 right-4 text-on-accent font-serif italic text-[0.95rem] opacity-0 group-hover:opacity-100 transition-opacity">
                    Read the studio bio →
                  </span>
                </div>
                <div className="mt-5">
                  <h3 className="font-serif text-[1.5rem] text-ink leading-tight">{p.name}</h3>
                  <p className="display-italic text-accent text-[1rem] mt-1">{p.role}</p>
                  <p className="label mt-1.5">{p.region}</p>
                  <p className="mt-3 font-sans text-[0.95rem] leading-[1.55] text-ink/80">{p.bio}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {p.speciality.map((s) => (
                      <span key={s} className="pill pill-sage !text-[0.7rem] !py-0.5 !px-2.5">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
