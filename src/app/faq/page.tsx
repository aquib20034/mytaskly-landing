import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { productMetadata } from "@/components/ProductLayout";
import { breadcrumbJsonLd, faqJsonLd, faqs, moreFaqs } from "@/lib/site";

export const metadata: Metadata = productMetadata(
  "MyTaskly FAQ: Pricing, Modules, Roles and Setup",
  "Straight answers about MyTaskly: what it replaces, who it is for, how modules and roles work, the free plan, the savings calculator and what it does not do.",
  "/faq",
);

const all = [...faqs, ...moreFaqs];

export default function FaqPage() {
  return (
    <>
      <JsonLd
        data={[
          faqJsonLd(all),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "FAQ", path: "/faq" },
          ]),
        ]}
      />
      <Header />
      <main className="bg-paper">
        <div className="mx-auto max-w-3xl px-6 py-16 sm:py-20">
          <h1 className="text-4xl font-semibold tracking-tight text-navy-950">
            MyTaskly questions, answered plainly
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-ink-muted">
            What it replaces, who it suits, how modules and roles work, and what it does not do. If you are
            comparing it with a stack of separate tools, start with the{" "}
            <Link href="/savings" className="font-semibold text-navy-700 underline">savings calculator</Link>.
          </p>
          <div className="mt-10 space-y-4">
            {all.map((item) => (
              <article key={item.q} className="rounded-3xl bg-white p-6 shadow-card">
                <h2 className="text-lg font-semibold text-navy-950">{item.q}</h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{item.a}</p>
              </article>
            ))}
          </div>
          <p className="mt-10 text-sm text-ink-muted">
            Still unsure? Read the <Link href="/learn" className="font-semibold text-navy-700 underline">guides</Link>,
            see the <Link href="/pricing" className="font-semibold text-navy-700 underline">pricing</Link>, or{" "}
            <Link href="/contact" className="font-semibold text-navy-700 underline">ask us</Link>.
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
