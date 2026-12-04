import Link from "next/link";
import type { ReactNode } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { TrialTerms } from "@/components/TrialTerms";
import { DEMO_URL, REGISTER_URL, SITE_URL } from "@/lib/config";
import { breadcrumbJsonLd } from "@/lib/site";
import type { Article } from "@/lib/editorial";

/** Turns [text](/path) and [text](https://...) into links; everything else stays plain text. */
function renderText(text: string): ReactNode[] {
  const parts: ReactNode[] = [];
  const pattern = /\[([^\]]+)\]\((\/[^)\s]*|https?:\/\/[^)\s]+)\)/g;
  let last = 0;
  let match: RegExpExecArray | null;
  let key = 0;
  while ((match = pattern.exec(text)) !== null) {
    if (match.index > last) parts.push(text.slice(last, match.index));
    const [, label, href] = match;
    const classes = "font-semibold text-navy-700 underline underline-offset-2";
    parts.push(
      href.startsWith("/") ? (
        <Link key={key++} href={href} className={classes}>
          {label}
        </Link>
      ) : (
        <a key={key++} href={href} className={classes} rel="noopener" target="_blank">
          {label}
        </a>
      ),
    );
    last = match.index + match[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

function plainText(text: string) {
  return text.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
}

export function ArticlePage({
  article,
  section,
  sectionHref,
}: {
  article: Article;
  section: string;
  sectionHref: string;
}) {
  const url = `${SITE_URL}${sectionHref}/${article.slug}`;
  const jsonLd: Record<string, unknown>[] = [
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: section, path: sectionHref },
      { name: article.title, path: `${sectionHref}/${article.slug}` },
    ]),
  ];
  if (article.sections) {
    jsonLd.push({
      "@context": "https://schema.org",
      "@type": "Article",
      headline: article.title,
      description: article.description,
      datePublished: article.date,
      dateModified: article.date,
      mainEntityOfPage: url,
      author: { "@type": "Organization", name: "MyTaskly", url: SITE_URL },
      publisher: { "@type": "Organization", name: "MyTaskly", url: SITE_URL },
    });
  }
  if (article.faqs?.length) {
    jsonLd.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: article.faqs.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: plainText(item.a) },
      })),
    });
  }

  return (
    <>
      <JsonLd data={jsonLd} />
      <Header />
      <main className="bg-white">
        <article className="mx-auto max-w-3xl px-6 py-16">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-navy-600">
            {article.kicker}
          </p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-navy-950">{article.title}</h1>
          <p className="mt-3 text-sm text-ink-muted">
            <time dateTime={article.date}>
              Updated{" "}
              {new Date(`${article.date}T00:00:00Z`).toLocaleDateString("en-GB", {
                day: "numeric",
                month: "long",
                year: "numeric",
                timeZone: "UTC",
              })}
            </time>
          </p>
          <div className="mt-8 space-y-4 text-base leading-relaxed text-ink-muted">
            {article.paragraphs.map((paragraph) => (
              <p key={paragraph}>{renderText(paragraph)}</p>
            ))}
          </div>

          {article.sections?.map((block) => (
            <section key={block.heading} className="mt-12">
              <h2 className="text-2xl font-semibold tracking-tight text-navy-950">{block.heading}</h2>
              <div className="mt-4 space-y-4 text-base leading-relaxed text-ink-muted">
                {block.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{renderText(paragraph)}</p>
                ))}
              </div>
              {block.table ? (
                <div className="mt-6 overflow-x-auto rounded-2xl border border-navy-100">
                  <table className="w-full min-w-[640px] text-left text-sm">
                    <thead className="bg-paper text-navy-950">
                      <tr>
                        {block.table.head.map((cell) => (
                          <th key={cell} className="px-4 py-3 font-semibold">
                            {cell}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {block.table.rows.map((row) => (
                        <tr key={row[0]} className="border-t border-navy-100 align-top">
                          {row.map((cell, index) =>
                            index === 0 ? (
                              <th key={cell} className="px-4 py-3 font-semibold text-navy-950">
                                {cell}
                              </th>
                            ) : (
                              <td key={`${row[0]}-${index}`} className="px-4 py-3 text-ink-muted">
                                {cell}
                              </td>
                            ),
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : null}
            </section>
          ))}

          {article.faqs?.length ? (
            <section className="mt-12">
              <h2 className="text-2xl font-semibold tracking-tight text-navy-950">Questions people ask</h2>
              <dl className="mt-4 space-y-4">
                {article.faqs.map((item) => (
                  <div key={item.q} className="rounded-3xl bg-paper p-6">
                    <dt className="text-lg font-semibold text-navy-950">{item.q}</dt>
                    <dd className="mt-2 text-sm leading-relaxed text-ink-muted">{renderText(item.a)}</dd>
                  </div>
                ))}
              </dl>
            </section>
          ) : null}

          {article.cta ? (
            <section className="mt-12 rounded-[28px] border border-navy-100 p-7">
              <div className="flex flex-wrap gap-3">
                <a
                  href={DEMO_URL}
                  data-track={`book_call_blog_${article.slug}`}
                  className="inline-flex h-12 items-center rounded-full bg-navy-950 px-6 text-sm font-semibold text-white hover:bg-navy-800"
                >
                  Book a 15-minute setup call
                </a>
                <a
                  href={REGISTER_URL}
                  data-track={`start_free_blog_${article.slug}`}
                  className="inline-flex h-12 items-center rounded-full border border-navy-200 px-6 text-sm font-semibold text-navy-950 hover:border-navy-400"
                >
                  Start with the Free plan
                </a>
              </div>
              <TrialTerms className="mt-3" />
            </section>
          ) : null}

          {article.disclosure ? (
            <p className="mt-8 text-xs leading-relaxed text-ink-muted">{renderText(article.disclosure)}</p>
          ) : null}

          <Link href={sectionHref} className="mt-10 inline-block text-sm font-semibold text-navy-700">
            Back to {section}
          </Link>
        </article>
      </main>
      <Footer />
    </>
  );
}
