import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Pricing } from "@/components/Pricing";
import { JsonLd } from "@/components/JsonLd";
import { productMetadata } from "@/components/ProductLayout";
import Link from "next/link";
import { breadcrumbJsonLd, faqJsonLd, pricingFaqs } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = productMetadata(
  "MyTaskly Pricing: Free Plan and Flat Workspace Plans",
  "Current MyTaskly plans, loaded live: a Free plan for small teams and paid workspace plans priced per workspace, not per person. Compare with Jira, HubSpot and more.",
  "/pricing",
);

export default function PricingPage() {
  return (
    <>
      <JsonLd
        data={[
          faqJsonLd(pricingFaqs),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Pricing", path: "/pricing" },
          ]),
        ]}
      />
      <Header />
      <main>
        <Pricing />
        <section className="bg-paper py-16">
          <div className="mx-auto max-w-3xl px-6">
            <h2 className="text-3xl font-semibold tracking-tight text-navy-950">Pricing questions</h2>
            <dl className="mt-8 space-y-4">
              {pricingFaqs.map((item) => (
                <div key={item.q} className="rounded-3xl bg-white p-6 shadow-card">
                  <dt className="text-lg font-semibold text-navy-950">{item.q}</dt>
                  <dd className="mt-2 text-sm leading-relaxed text-ink-muted">{item.a}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-8 text-sm text-ink-muted">
              See{" "}
              <Link href="/blog/one-workspace-instead-of-a-stack" className="font-semibold text-navy-700 underline">
                what Jira, HubSpot, BambooHR and Slack cost for 20 people
              </Link>{" "}
              or run your own numbers in the{" "}
              <Link href="/savings" className="font-semibold text-navy-700 underline">savings calculator</Link>.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
