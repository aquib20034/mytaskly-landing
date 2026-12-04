import type { Metadata } from "next";
import { ProductLayout, productMetadata } from "@/components/ProductLayout";
import { productPages } from "@/lib/site";

const page = productPages[0];

export const metadata: Metadata = productMetadata(
  "Project Management Software: Boards, Lists and Timelines",
  "MyTaskly project management with kanban boards, lists, calendar and timeline views. Assignees come from your company directory, so plans know who is on leave.",
  "/projects",
);

export default function ProjectsPage() {
  return (
    <ProductLayout
      kicker={page.kicker}
      title={page.title}
      lede="MyTaskly project management gives you kanban boards, lists, calendars and timelines. Because assignees come from the company directory, the plan already knows who owns the work and who is away."
      points={page.points}
      path="/projects"
    />
  );
}
