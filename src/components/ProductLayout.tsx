import Link from "next/link";
import type { ReactNode } from "react";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { REGISTER_URL, SITE_URL } from "@/lib/config";
import { breadcrumbJsonLd, faqJsonLd, productPages } from "@/lib/site";
import { moduleContent } from "@/lib/module-content";

export function productMetadata(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} · MyTaskly`,
      description,
      url: `${SITE_URL}${path}`,
    },
  };
}

export function ProductLayout({
  kicker,
  title,
  lede,
  points,
  path,
  children,
}: {
  kicker: string;
  title: string;
  lede: string;
  points: readonly string[];
  path: string;
  children?: ReactNode;
}) {
  const benefits = productPages.find((page) => page.href === path)?.benefits;
  const extra = moduleContent[path];

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: kicker, path },
        ])}
      />
      {extra ? <JsonLd data={faqJsonLd(extra.faqs)} /> : null}
      <Header />
      <main>
        <section className="overflow-hidden bg-white">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-16 sm:py-24 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-navy-600">
                {kicker}
              </p>
              <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight text-navy-950 sm:text-6xl sm:leading-[0.98]">
                {title}
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-muted">{lede}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={REGISTER_URL}
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-navy-950 px-5 text-sm font-semibold text-white hover:bg-navy-800"
                >
                  Get started
                  <ArrowRight className="h-4 w-4" />
                </a>
                <Link
                  href="/savings"
                  className="inline-flex h-11 items-center rounded-full border border-navy-200 px-5 text-sm font-semibold text-navy-900 hover:bg-paper"
                >
                  Compare the stack
                </Link>
              </div>
            </div>
            <div className="rounded-[28px] bg-[#eef2ff] p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-navy-600">
                Inside the workspace
              </p>
              <ul className="mt-4 space-y-3">
                {points.slice(0, 3).map((point) => (
                  <li key={point} className="rounded-2xl bg-white px-4 py-3 text-sm font-medium text-navy-950 shadow-sm">
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
        <section className="mx-auto max-w-6xl px-6 py-16">
          <h2 className="text-2xl font-semibold tracking-tight text-navy-950">
            What this module includes
          </h2>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {points.map((point) => (
              <li
                key={point}
                className="rounded-2xl border border-navy-100 bg-white px-5 py-4 text-sm leading-relaxed text-navy-900 shadow-card"
              >
                {point}
              </li>
            ))}
          </ul>
          {benefits ? (
            <>
              <h2 className="mt-14 text-2xl font-semibold tracking-tight text-navy-950">
                Why teams keep it here
              </h2>
              <ul className="mt-6 grid gap-3 sm:grid-cols-3">
                {benefits.map((benefit) => (
                  <li key={benefit} className="rounded-2xl bg-paper px-5 py-4 text-sm leading-relaxed text-navy-900">
                    {benefit}
                  </li>
                ))}
              </ul>
            </>
          ) : null}
          {extra ? (
            <>
              <div className="mt-14 grid gap-4 lg:grid-cols-2">
                <div className="rounded-2xl border border-navy-100 bg-white p-6 shadow-card">
                  <h2 className="text-xl font-semibold tracking-tight text-navy-950">
                    Choose this if
                  </h2>
                  <ul className="mt-4 space-y-3 text-sm leading-relaxed text-navy-900">
                    {extra.fitFor.map((item) => (
                      <li key={item} className="flex gap-3">
                        <span aria-hidden className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-navy-600" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-2xl bg-paper p-6">
                  <h2 className="text-xl font-semibold tracking-tight text-navy-950">
                    Look elsewhere if
                  </h2>
                  <ul className="mt-4 space-y-3 text-sm leading-relaxed text-navy-900">
                    {extra.notFor.map((item) => (
                      <li key={item} className="flex gap-3">
                        <span aria-hidden className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-navy-300" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <h2 className="mt-14 text-2xl font-semibold tracking-tight text-navy-950">
                How it connects to the rest of the workspace
              </h2>
              <ul className="mt-6 grid gap-3 sm:grid-cols-3">
                {extra.connects.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="block h-full rounded-2xl border border-navy-100 bg-white p-5 shadow-card transition hover:border-navy-300"
                    >
                      <span className="text-sm font-semibold text-navy-950">{item.label}</span>
                      <span className="mt-2 block text-sm leading-relaxed text-ink-muted">
                        {item.text}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <h2 className="mt-14 text-2xl font-semibold tracking-tight text-navy-950">
                Questions about this module
              </h2>
              <div className="mt-6 divide-y divide-navy-100 rounded-2xl border border-navy-100 bg-white">
                {extra.faqs.map((item) => (
                  <details key={item.q} className="group px-5 py-4">
                    <summary className="cursor-pointer list-none text-base font-semibold text-navy-950">
                      {item.q}
                    </summary>
                    <p className="mt-3 text-sm leading-relaxed text-ink-muted">{item.a}</p>
                  </details>
                ))}
              </div>
              <div className="mt-14 rounded-[28px] bg-navy-950 px-8 py-10 text-white">
                <h2 className="text-2xl font-semibold tracking-tight">
                  Stop paying for {extra.stopsPaying}?
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/80">
                  Enter your team size and the tools you pay for today. The calculator uses
                  published list prices, each linked to its source and dated.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href="/savings"
                    className="inline-flex h-11 items-center rounded-full bg-white px-5 text-sm font-semibold text-navy-950 hover:bg-paper"
                  >
                    Run the savings calculator
                  </Link>
                  <a
                    href={REGISTER_URL}
                    className="inline-flex h-11 items-center gap-2 rounded-full border border-white/30 px-5 text-sm font-semibold text-white hover:bg-white/10"
                  >
                    Get started
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </>
          ) : null}
          {children}
        </section>
      </main>
      <Footer />
    </>
  );
}
