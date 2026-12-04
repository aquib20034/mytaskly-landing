import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { JsonLd } from "@/components/JsonLd";
import { Analytics } from "@/components/Analytics";
import { SITE_URL } from "@/lib/config";
import { organizationJsonLd, softwareJsonLd, websiteJsonLd } from "@/lib/site";

const sans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "MyTaskly: Project Management, CRM, HR and Chat in One Workspace",
    template: "%s · MyTaskly",
  },
  description:
    "All-in-one workspace for project management, CRM, HR (attendance, leave, payroll) and team chat. One employee record, one permission model, one workspace price.",
  keywords: [
    "all-in-one business management software",
    "project management software with CRM",
    "project management and HR software",
    "agency management software",
    "software house management software",
  ],
  alternates: { canonical: "/" },
  icons: {
    icon: [
      { url: "/favicon.png", type: "image/png" },
      { url: "/logo.png", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
    shortcut: "/favicon.png",
  },
  openGraph: {
    title: "MyTaskly: Project Management, CRM, HR and Chat in One Workspace",
    description:
      "Replace a stack of tools with one workspace for delivery, sales, people and messages.",
    url: SITE_URL,
    siteName: "MyTaskly",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "MyTaskly: Project Management, CRM, HR and Chat in One Workspace",
    description:
      "Replace a stack of tools with one workspace for delivery, sales, people and messages.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${sans.variable} font-sans antialiased`}>
      <body className="bg-white text-[color:var(--color-ink)]">
        <JsonLd data={[organizationJsonLd(), softwareJsonLd(), websiteJsonLd()]} />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
