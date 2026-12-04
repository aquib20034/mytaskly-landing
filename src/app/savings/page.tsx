import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SavingsCalculator } from "@/components/SavingsCalculator";
import { JsonLd } from "@/components/JsonLd";
import { productMetadata } from "@/components/ProductLayout";
import { fetchPublicPlans } from "@/lib/api/plans";
import { breadcrumbJsonLd } from "@/lib/site";

export const metadata: Metadata = productMetadata(
  "Savings Calculator: Jira, HubSpot, BambooHR, Slack vs One Workspace",
  "Pick the tools you pay for and your team size. The calculator uses each vendor's own published prices, checked 4 December 2026, and compares them with the live MyTaskly plans.",
  "/savings",
);

export default async function SavingsPage() {
  let plans: Awaited<ReturnType<typeof fetchPublicPlans>> = [];
  try {
    plans = await fetchPublicPlans();
  } catch {
    plans = [];
  }

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Savings", path: "/savings" },
        ])}
      />
      <Header />
      <main>
        <section className="bg-paper">
          <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
            <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-navy-950 sm:text-6xl sm:leading-[0.98]">
              What the stack costs before one workspace.
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-muted">
              Pick the tools you pay for and your team size. The calculator applies each vendor&apos;s own
              billing rules, such as Jira&apos;s team-size bands and BambooHR&apos;s flat rate up to 25 people,
              using list prices read from their pricing pages on 4 December 2026, and compares the total
              with the live MyTaskly plans. If the separate tools are cheaper at your size, it says so.
            </p>
          </div>
        </section>
        <section className="mx-auto max-w-6xl px-6 py-16">
          <SavingsCalculator plans={plans} />
        </section>
      </main>
      <Footer />
    </>
  );
}
