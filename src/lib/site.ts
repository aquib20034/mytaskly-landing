import { SITE_URL } from "@/lib/config";

export const nav = [
  { href: "/product", label: "Product" },
  { href: "/projects", label: "Projects" },
  { href: "/crm", label: "CRM" },
  { href: "/hr", label: "HR" },
  { href: "/chat", label: "Chat" },
  { href: "/savings", label: "Savings" },
  { href: "/pricing", label: "Pricing" },
];

export const productPages = [
  {
    href: "/projects",
    kicker: "Projects",
    title: "Project management with the client and the team already attached",
    summary:
      "Plan delivery on kanban boards, lists, calendars and timelines. Assignees come from your company directory, so the board knows who is on leave.",
    points: [
      "Kanban boards with custom sections and colors",
      "List, calendar, and timeline views",
      "Assignees, labels, priorities, and subtasks",
      "Comments, attachments, and activity history",
      "Project members separate from the company directory",
    ],
    benefits: [
      "One board for delivery instead of a separate project subscription",
      "Assignees come from the company directory, including who is on leave",
      "List, calendar, and timeline stay on the same task",
    ],
  },
  {
    href: "/crm",
    kicker: "CRM",
    title: "A CRM that hands the won deal straight to the project board",
    summary:
      "Track leads, contacts, companies and deals without a second login. When a deal is won, the work starts in the same workspace, with no re-typing.",
    points: [
      "Leads, contacts, companies, and deals",
      "Follow-ups, activities, and email threads",
      "Email templates and auto replies (sequences coming soon)",
      "Sales dashboard for managers",
      "Optional lead research inbox for sourced leads",
    ],
    benefits: [
      "The pipeline sits next to the projects a deal creates",
      "Managers see a sales dashboard without a second CRM login",
      "Turn CRM off and the sales menu disappears for every role",
    ],
  },
  {
    href: "/hr",
    kicker: "HR",
    title: "HR software for attendance, leave and payroll, beside the projects",
    summary:
      "Employees, departments, shifts, leave and payroll live on the same employee record your projects use. Reporting managers are part of the invite, not a spreadsheet.",
    points: [
      "Employee directory, departments, and teams",
      "Attendance, branches, and shift schedules",
      "Leave requests and manager approvals",
      "Payroll batches",
      "Recruitment and reporting structure",
    ],
    benefits: [
      "Attendance, leave, and payroll share the employee record used on projects",
      "Invites can require a reporting manager",
      "HR can be switched off without leaving orphaned menus",
    ],
  },
  {
    href: "/chat",
    kicker: "Chat",
    title: "Team chat that already knows who works here",
    summary:
      "Direct messages and group chats use the same people, roles and organization as projects and HR. Unread counts stay in the sidebar, not in another app.",
    points: [
      "Direct messages and group chats",
      "Unread counts in the sidebar",
      "Same members, roles, and organization",
      "No separate chat subscription",
    ],
    benefits: [
      "Direct messages and groups use organization members",
      "Unread counts stay in the workspace sidebar",
      "Chat can be turned off per company",
    ],
  },
] as const;

export const faqs = [
  {
    q: "What is MyTaskly?",
    a: "MyTaskly is an all-in-one business workspace that combines project management, a CRM, HR (attendance, leave, payroll) and team chat. Agencies, software companies and small businesses use it instead of paying separately for a project tool, a CRM, an HR suite and a messenger.",
  },
  {
    q: "Which tools can MyTaskly replace?",
    a: "It covers the daily jobs of a project board such as Jira or Asana, a CRM such as HubSpot, an HR tool for attendance and leave such as BambooHR, and team chat such as Slack. It is not a replacement for deep engineering tooling or an accounting system, so check your must-haves first.",
  },
  {
    q: "How does MyTaskly save money?",
    a: "Separate apps usually charge per person, so four tools multiply with every hire. The savings calculator adds published list prices for those tools and compares the total with the current MyTaskly plans. Your result depends on team size and the tools you pay for today.",
  },
  {
    q: "Can I turn modules like CRM or HR off?",
    a: "Yes. Platform admins enable modules per company. If CRM is off, the sales dashboard and CRM menu are hidden for every role. The same switch exists for Chat, Resources, HR and inventory, so a team can start with projects and add the rest later.",
  },
  {
    q: "Who is MyTaskly for?",
    a: "Software houses, digital agencies and small businesses of roughly 5 to 60 people that have outgrown spreadsheets and want projects, clients and people in one place. It is less suited to enterprises needing deep customisation, or to teams that only need one tool done extremely well.",
  },
  {
    q: "Does every role see every module?",
    a: "No. Organization roles and permissions decide what each person can open. A member without HR access does not see the employee directory, and a company with CRM disabled does not see the sales dashboard. Permissions are shared across modules, not set up per app.",
  },
  {
    q: "Is there a free plan or trial?",
    a: "Current plans, prices and any free tier are loaded live from the pricing page, so they are never out of date here. You can also book a free 15-minute setup call and we will help you choose which modules to switch on first.",
  },
  {
    q: "How is MyTaskly different from Odoo, Bitrix24 or Zoho One?",
    a: "Those suites are broader and suit larger or more customised setups. MyTaskly is deliberately narrower: projects, CRM, HR and chat built around how software teams and agencies deliver. Our blog compares costs for a 20-person team using prices checked from each vendor's public page.",
  },
];

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "MyTaskly",
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    description:
      "MyTaskly is an all-in-one workspace for project management, CRM, HR and team chat, built for agencies, software houses and small businesses.",
    contactPoint: {
      "@type": "ContactPoint",
      email: "support@mytaskly.io",
      contactType: "customer support",
    },
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "MyTaskly",
    url: SITE_URL,
  };
}

export function softwareJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "MyTaskly",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: SITE_URL,
    description:
      "All-in-one workspace for project management, CRM, HR (attendance, leave, payroll) and team chat, for agencies, software houses and small businesses.",
    featureList: [
      "Kanban boards, lists, calendar and timeline views",
      "Leads, contacts, companies and deals with a sales dashboard",
      "Employee directory, attendance, shifts, leave and payroll",
      "Direct messages and group chat",
      "Role-based permissions and per-company modules",
    ],
    offers: {
      "@type": "Offer",
      url: `${SITE_URL}/pricing`,
    },
  };
}

export function faqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}
