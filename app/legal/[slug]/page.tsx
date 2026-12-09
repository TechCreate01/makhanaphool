import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getLegalDoc, legalDocs } from "@/lib/legal";

export function generateStaticParams() {
  return legalDocs.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const doc = getLegalDoc(slug);
  if (!doc) return { title: "Policy not found" };
  return {
    title: doc.title,
    description: doc.intro.slice(0, 160),
    alternates: { canonical: `/legal/${doc.slug}` },
  };
}

export default async function LegalPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const doc = getLegalDoc(slug);
  if (!doc) notFound();

  return (
    <div className="shell py-12 md:py-20">
      <div className="grid gap-12 lg:grid-cols-[0.32fr_0.68fr] lg:gap-16">
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow text-forest/40">Legal & compliance</p>
          <nav className="mt-4 space-y-1.5" aria-label="Policy documents">
            {legalDocs.map((d) => (
              <Link
                key={d.slug}
                href={`/legal/${d.slug}`}
                className={`block border-l-2 py-1.5 pl-3 text-[12px] transition ${
                  d.slug === doc.slug
                    ? "border-forest font-semibold text-forest"
                    : "border-transparent text-forest/45 hover:border-forest/25 hover:text-forest/75"
                }`}
              >
                {d.title}
              </Link>
            ))}
          </nav>
          <div className="mt-8 rounded-xl border hairline bg-paper p-4 text-[10px] leading-relaxed text-forest/45">
            These documents are drafts prepared for build review. They must be reviewed by qualified
            counsel and adapted to the markets where the brand actually operates before trading.
          </div>
        </aside>

        <article className="max-w-3xl">
          <p className="eyebrow text-forest/40">Updated {doc.updated}</p>
          <h1 className="mt-3 font-display text-[clamp(2.2rem,4.5vw,3.5rem)] leading-[0.98] font-bold tracking-tight">
            {doc.title}
          </h1>
          <p className="mt-5 border-l-2 border-gold pl-4 text-[13.5px] leading-relaxed text-forest/60">{doc.intro}</p>

          <div className="mt-10 space-y-9">
            {doc.sections.map((section, i) => (
              <section key={section.heading} id={`s-${i + 1}`}>
                <h2 className="flex items-baseline gap-3 font-display text-xl font-semibold tracking-tight">
                  <span className="text-[11px] font-bold text-forest/25">{String(i + 1).padStart(2, "0")}</span>
                  {section.heading}
                </h2>
                <div className="mt-3 space-y-3 text-[13.5px] leading-relaxed text-forest/65">
                  {section.body.map((p) => (
                    <p key={p.slice(0, 24)}>{p}</p>
                  ))}
                  {section.list && (
                    <ul className="mt-3 space-y-1.5">
                      {section.list.map((item) => (
                        <li key={item} className="flex gap-2.5">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </section>
            ))}
          </div>

          <div className="mt-12 border-t hairline pt-6 text-[11px] leading-relaxed text-forest/40">
            Questions about this document? Email{" "}
            <span className="font-semibold text-forest/65">hello@makhanaphool.com</span> or see the{" "}
            <Link href="/contact" className="underline underline-offset-2">contact page</Link>.
          </div>
        </article>
      </div>
    </div>
  );
}
