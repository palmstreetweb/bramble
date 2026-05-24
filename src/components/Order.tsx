"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { content } from "@/lib/content";
import ThemedSelect from "./ThemedSelect";

export default function Order() {
  const reduce = useReducedMotion();
  const { eyebrow, heading, intro, occasions, sizes, palettes } = content.order;

  const [occasion, setOccasion] = useState(occasions[0].value);
  const [size, setSize] = useState(sizes[1].value);
  const [palette, setPalette] = useState(palettes[0].value);
  const [recipient, setRecipient] = useState("");
  const [address, setAddress] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<{ [k: string]: string }>({});
  const [done, setDone] = useState(false);

  const validate = () => {
    const e: { [k: string]: string } = {};
    if (!recipient.trim()) e.recipient = "Tell us who it's for.";
    if (!address.trim()) e.address = "We need an address to deliver to.";
    if (!email.trim()) e.email = "An email so the studio can confirm.";
    else if (!/^\S+@\S+\.\S+$/.test(email)) e.email = "That email looks off — try again.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    setDone(true);
  };

  return (
    <section id="order" className="relative py-28 md:py-40 bg-bg-deep/50 overflow-hidden">
      <div
        aria-hidden
        className="absolute -top-32 -right-24 w-[28rem] h-[28rem] bg-accent/15 blob"
      />
      <div
        aria-hidden
        className="absolute -bottom-20 -left-16 w-[20rem] h-[20rem] bg-sage/25 blob"
        style={{ animationDelay: "-6s" }}
      />

      <div className="relative max-w-[1280px] mx-auto px-5 md:px-8">
        <div className="grid grid-cols-12 gap-x-8 gap-y-10 mb-12 md:mb-16">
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
                w === "bouquet." ? (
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

        <div className="bg-cream border border-rule rounded-[36px] p-7 md:p-12 shadow-[0_24px_72px_-32px_rgba(42,34,40,0.16)]">
          <AnimatePresence mode="wait">
            {done ? (
              <motion.div
                key="ok"
                initial={reduce ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="py-10 text-center max-w-md mx-auto"
              >
                <span aria-hidden className="text-accent text-[3.5rem] block">✿</span>
                <h3 className="display text-[2.4rem] text-ink mt-2">Order received.</h3>
                <p className="mt-4 font-sans text-[1rem] leading-[1.6] text-ink/85">
                  Thank you. The studio will confirm by email at <span className="text-accent">{email}</span> within twenty minutes during business hours. Your bouquet will be delivered to {recipient.split(" ")[0] || "the recipient"} on the next delivery day.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setDone(false);
                    setRecipient(""); setAddress(""); setEmail(""); setMessage("");
                    setErrors({});
                  }}
                  className="mt-7 inline-flex items-center gap-2 bg-accent text-on-accent rounded-full px-6 py-3 hover:bg-accent-hover transition-colors"
                >
                  Send another bouquet →
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                onSubmit={onSubmit}
                initial={reduce ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                noValidate
                aria-label="One-time bouquet order"
                className="grid grid-cols-12 gap-x-6 gap-y-7"
              >
                <div className="col-span-12 md:col-span-4">
                  <ThemedSelect label="Occasion" value={occasion} onChange={setOccasion} options={occasions} name="occasion" />
                </div>
                <div className="col-span-12 md:col-span-4">
                  <ThemedSelect label="Size" value={size} onChange={setSize} options={sizes} name="size" />
                </div>
                <div className="col-span-12 md:col-span-4">
                  <ThemedSelect label="Palette" value={palette} onChange={setPalette} options={palettes} name="palette" />
                </div>

                <div className="col-span-12 md:col-span-6">
                  <label htmlFor="o-name" className="label block mb-2">Recipient's name</label>
                  <input
                    id="o-name"
                    type="text"
                    value={recipient}
                    onChange={(e) => setRecipient(e.target.value)}
                    placeholder="Inés Park"
                    aria-invalid={!!errors.recipient}
                    className="w-full bg-cream border border-rule rounded-2xl px-5 py-3.5 text-[1rem] text-ink placeholder:text-ink-muted/70 focus:border-accent transition-colors"
                  />
                  {errors.recipient && <p className="mt-2 font-serif italic text-[0.92rem] text-accent">{errors.recipient}</p>}
                </div>
                <div className="col-span-12 md:col-span-6">
                  <label htmlFor="o-email" className="label block mb-2">Your email (for confirmation)</label>
                  <input
                    id="o-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    aria-invalid={!!errors.email}
                    className="w-full bg-cream border border-rule rounded-2xl px-5 py-3.5 text-[1rem] text-ink placeholder:text-ink-muted/70 focus:border-accent transition-colors"
                  />
                  {errors.email && <p className="mt-2 font-serif italic text-[0.92rem] text-accent">{errors.email}</p>}
                </div>

                <div className="col-span-12">
                  <label htmlFor="o-addr" className="label block mb-2">Delivery address</label>
                  <input
                    id="o-addr"
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="94 Java Street, Apt 2R, Brooklyn NY 11222"
                    aria-invalid={!!errors.address}
                    className="w-full bg-cream border border-rule rounded-2xl px-5 py-3.5 text-[1rem] text-ink placeholder:text-ink-muted/70 focus:border-accent transition-colors"
                  />
                  {errors.address && <p className="mt-2 font-serif italic text-[0.92rem] text-accent">{errors.address}</p>}
                </div>

                <div className="col-span-12">
                  <label htmlFor="o-msg" className="label block mb-2">Card message <span className="font-sans normal-case tracking-normal text-ink-muted ml-1">— optional</span></label>
                  <textarea
                    id="o-msg"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Hand-written by the florist before the bouquet ships."
                    className="w-full bg-cream border border-rule rounded-2xl px-5 py-3.5 text-[1rem] text-ink placeholder:text-ink-muted/70 focus:border-accent transition-colors resize-none leading-[1.55]"
                  />
                </div>

                <div className="col-span-12 flex flex-col sm:flex-row items-stretch sm:items-center sm:justify-between gap-4 pt-2 border-t border-rule">
                  <p className="font-sans text-[0.92rem] text-ink-muted">
                    Order by Tuesday at noon for Wednesday or Saturday delivery.
                  </p>
                  <button
                    type="submit"
                    className="group inline-flex items-center justify-center gap-3 bg-accent text-on-accent rounded-full px-7 py-4 text-[1rem] hover:bg-accent-hover transition-colors"
                  >
                    Send the order
                    <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
                  </button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
