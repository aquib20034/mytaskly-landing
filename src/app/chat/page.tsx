import type { Metadata } from "next";
import { ProductLayout, productMetadata } from "@/components/ProductLayout";
import { productPages } from "@/lib/site";

const page = productPages[3];

export const metadata: Metadata = productMetadata(
  "Team Chat Built Into Projects, CRM and HR",
  "MyTaskly chat gives direct messages and group chats to the same members, roles and organization as your projects and HR, with no separate chat subscription.",
  "/chat",
);

export default function ChatPage() {
  return (
    <ProductLayout
      kicker={page.kicker}
      title={page.title}
      lede="MyTaskly chat uses the same people as projects and HR, so there is no second directory to maintain and no separate chat subscription to pay for."
      points={page.points}
      path="/chat"
    />
  );
}
