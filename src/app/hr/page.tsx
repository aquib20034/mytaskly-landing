import type { Metadata } from "next";
import { ProductLayout, productMetadata } from "@/components/ProductLayout";
import { productPages } from "@/lib/site";

const page = productPages[2];

export const metadata: Metadata = productMetadata(
  "HR Software: Attendance, Leave and Payroll",
  "MyTaskly HR covers the employee directory, attendance, shifts, leave approvals, payroll batches and reporting managers, on the same record your projects use.",
  "/hr",
);

export default function HrPage() {
  return (
    <ProductLayout
      kicker="HR"
      title={page.title}
      lede="MyTaskly HR is the people system next to the work. Invites can require a reporting manager, and attendance, leave and payroll stay on the same employee record used on projects."
      points={page.points}
      path="/hr"
    />
  );
}
