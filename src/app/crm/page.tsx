import type { Metadata } from "next";
import { ProductLayout, productMetadata } from "@/components/ProductLayout";
import { productPages } from "@/lib/site";

const page = productPages[1];

export const metadata: Metadata = productMetadata(
  "CRM and Sales Pipeline Software for Agencies",
  "MyTaskly CRM tracks leads, contacts, companies and deals, converts leads to deals, and sits in the same workspace and directory as your projects. Includes a sales dashboard.",
  "/crm",
);

export default function CrmPage() {
  return (
    <ProductLayout
      kicker={page.kicker}
      title={page.title}
      lede="MyTaskly CRM tracks leads, contacts, companies and deals in the same workspace as your projects, so the client is not typed twice and the people on a deal are the same people on the project."
      points={page.points}
      path="/crm"
    />
  );
}
