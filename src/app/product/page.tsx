import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, productPages } from "@/lib/site";
import { productMetadata } from "@/components/ProductLayout";

export const metadata: Metadata = productMetadata(
  "All-in-One Business Management Software",
  "MyTaskly combines project management, CRM, HR (attendance, leave, payroll) and team chat on one employee record. Turn modules on per company, with shared roles.",
  "/product",
);

const extras = [
  ["Resources", "See who is allocated across projects before you promise a date."],
  ["Inventory", "Track stock beside the operations team that uses it."],
  ["Roles", "Organization roles decide menus, dashboards, and who must name a reporting manager."],
  ["Modules", "A company can disable CRM, chat, or HR. The menu follows that switch."],
];

export default function ProductPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Product", path: "/product" },
        ])}
      />
      <Header />
      <main>
        <section className="bg-paper">
          <div className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-navy-600">
              Product
            </p>
            <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight text-navy-950 sm:text-5xl">
              All-in-one business management software, built on one directory of people.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-muted">
              MyTaskly combines project management, a CRM, HR (attendance, leave and payroll) and team chat in
              one workspace. Every module uses the same members and roles, so you set up who works here once. It
              is built for agencies, software houses and small businesses of roughly 5 to 60 people.
            </p>
          </div>
        </section>
        <section className="mx-auto max-w-6xl px-6 py-16">
          <div className="grid gap-4 md:grid-cols-2">
            {productPages.map((page) => (
              <Link
                key={page.href}
                href={page.href}
                className="rounded-3xl border border-navy-100 p-6 shadow-card hover:shadow-card-hover"
              >
                <h2 className="text-xl font-semibold text-navy-950">{page.kicker}</h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{page.summary}</p>
              </Link>
            ))}
          </div>
          <h2 className="mt-16 text-2xl font-semibold text-navy-950">Is this the right kind of tool for you?</h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink-muted">
            It fits when you pay for a project tool, a CRM, an HR tool and chat that do not share people, and want
            one login and one permission model. It does not fit if you need deep issue tracking, telephony and
            marketing suites, or accounting. Compare it with{" "}
            <Link href="/compare/jira" className="font-semibold text-navy-700 underline">Jira</Link> and{" "}
            <Link href="/compare/bitrix24" className="font-semibold text-navy-700 underline">Bitrix24</Link>, work out the
            cost in the <Link href="/savings" className="font-semibold text-navy-700 underline">savings calculator</Link>,
            or read the <Link href="/learn/how-mytaskly-fits-together" className="font-semibold text-navy-700 underline">short tour</Link>.
          </p>
          <h2 className="mt-12 text-2xl font-semibold text-navy-950">Also in the workspace</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {extras.map(([title, body]) => (
              <li key={title} className="rounded-2xl bg-paper p-5">
                <h3 className="font-semibold text-navy-950">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{body}</p>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <Footer />
    </>
  );
}
