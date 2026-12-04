import type { Metadata } from "next";
import { ProductLayout, productMetadata } from "@/components/ProductLayout";
import { productPages } from "@/lib/site";

const page = productPages[1];

export const metadata: Metadata = productMetadata(
  "CRM and Sales Pipeline Software for Agencies",
  "MyTaskly CRM tracks leads, contacts, companies and deals, then hands won work to the project board in the same workspace. Includes a sales dashboard.",
  "/crm",
);

export default function CrmPage() {
  return (
    <ProductLayout
      kicker={page.kicker}
      title={page.title}
      lede="MyTaskly CRM tracks leads, contacts, companies and deals in the same workspace as your projects, so a won deal becomes a board instead of a re-typed brief."
      points={page.points}
      path="/crm"
    />
  );
}
