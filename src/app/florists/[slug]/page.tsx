import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { content } from "@/lib/content";
import { business } from "@/lib/business";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return content.florists.people.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const person = content.florists.people.find((p) => p.slug === slug);
  if (!person) return {};
  return {
    title: `${person.name} — ${business.name}`,
    description: person.bio,
  };
}

export default async function FloristPage({ params }: Params) {
  const { slug } = await params;
  const person = content.florists.people.find((p) => p.slug === slug);
  if (!person) return notFound();
  const others = content.florists.people.filter((p) => p.slug !== slug);

  return (
    <>
      <Nav />
      <main className="flex-grow">
        <article className="pt-10 md:pt-16 pb-24 md:pb-32 relative overflow-hidden">
          <div
            aria-hidden
            className="absolute -top-32 -right-24 w-[28rem] h-[28rem] bg-accent/15 blob"
          />
          <div
            aria-hidden
            className="absolute top-1/3 -left-20 w-72 h-72 bg-sage/25 blob"
            style={{ animationDelay: "-7s" }}
          />

          <div className="relative max-w-[1280px] mx-auto px-5 md:px-8">
            <div className="flex items-center gap-3 mb-12 font-sans text-[0.82rem] text-ink-muted">
              <Link href="/" className="hover:text-accent transition-colors">{business.name.toLowerCase()}</Link>
              <span aria-hidden>·</span>
              <Link href="/#florists" className="hover:text-accent transition-colors">The studio</Link>
              <span aria-hidden>·</span>
              <span className="text-accent">{person.name}</span>
            </div>

            <div className="grid grid-cols-12 gap-x-6 gap-y-12">
              <div className="col-span-12 md:col-span-5">
                <div className="relative aspect-[4/5] bg-bg-section overflow-hidden rounded-[32px] border border-rule">
                  <Image
                    src={person.image.src}
                    alt={person.image.alt}
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
                {person.favourites.length > 0 && (
                  <div className="mt-8">
                    <h2 className="label !text-accent mb-4">Favourites from the cooler</h2>
                    <ul className="space-y-4 bg-cream border border-rule rounded-[22px] p-6">
                      {person.favourites.map((f) => (
                        <li key={f.name}>
                          <span className="font-serif text-[1.1rem] text-ink">{f.name}</span>
                          <p className="font-sans italic text-[0.92rem] text-ink-muted mt-1 leading-[1.5]">
                            {f.note}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="col-span-12 md:col-span-7 md:pl-6">
                <span className="label !text-accent">{person.role}</span>
                <h1 className="display text-[clamp(2.8rem,7vw,5.2rem)] text-ink leading-[0.95] mt-3">
                  {person.name}
                </h1>
                <p className="display-italic text-[1.15rem] text-accent mt-3">
                  Based in {person.region}
                </p>

                <div className="mt-10 space-y-5">
                  {person.bioLong.map((p, i) => (
                    <p key={i} className="font-sans text-[1.05rem] leading-[1.7] text-ink/85">{p}</p>
                  ))}
                </div>

                <div className="mt-12">
                  <h2 className="label mb-4">Speciality</h2>
                  <ul className="flex flex-wrap gap-2">
                    {person.speciality.map((s) => (
                      <li key={s}>
                        <span className="pill pill-rose">{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-12 pt-8 border-t border-rule flex flex-wrap items-center justify-between gap-4">
                  <Link
                    href="/#florists"
                    className="font-sans text-[0.95rem] text-ink hover:text-accent transition-colors"
                  >
                    ← Back to the studio
                  </Link>
                  <a
                    href="/#order"
                    className="inline-flex items-center gap-2 bg-accent text-on-accent rounded-full px-5 py-3 hover:bg-accent-hover transition-colors"
                  >
                    Order a bouquet
                    <span aria-hidden>→</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </article>

        {others.length > 0 && (
          <section className="py-20 md:py-28 bg-bg-deep/40">
            <div className="max-w-[1280px] mx-auto px-5 md:px-8">
              <h2 className="label !text-accent mb-10">The rest of the studio</h2>
              <ul className="grid grid-cols-12 gap-x-6 gap-y-10">
                {others.map((o) => (
                  <li key={o.slug} className="col-span-12 sm:col-span-6 md:col-span-6">
                    <Link href={`/florists/${o.slug}`} className="group block">
                      <div className="relative aspect-[4/3] bg-bg-section overflow-hidden rounded-[24px] border border-rule">
                        <Image
                          src={o.image.src}
                          alt={o.image.alt}
                          fill
                          sizes="(max-width: 768px) 100vw, 50vw"
                          className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                        />
                      </div>
                      <h3 className="mt-4 font-serif text-[1.4rem] text-ink">{o.name}</h3>
                      <p className="display-italic text-[1rem] text-accent mt-1">{o.role}</p>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
