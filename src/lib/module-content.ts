/**
 * Extra conversion content for the four module pages (/projects, /crm, /hr, /chat).
 * Only claims that match the product as it ships today. No prices here: plans load live.
 */
export type ModuleContent = {
  stopsPaying: string;
  fitFor: string[];
  notFor: string[];
  connects: { label: string; text: string; href: string }[];
  faqs: { q: string; a: string }[];
};

export const moduleContent: Record<string, ModuleContent> = {
  "/projects": {
    stopsPaying: "a separate project tool such as Jira or Asana",
    fitFor: [
      "Agencies and software houses that deliver client work on boards, lists, calendars and timelines",
      "Teams that want the assignee list to be the real company directory, not a copy of it",
      "Managers who need to see who is on leave before they assign work",
    ],
    notFor: [
      "Teams that need deep engineering workflows, such as custom issue schemes or developer-tool integrations",
      "Companies that only need one tool and already run it well",
    ],
    connects: [
      {
        label: "HR",
        text: "Assignees come from the company directory, so leave and attendance sit on the same person.",
        href: "/hr",
      },
      {
        label: "CRM",
        text: "Track the deal in the CRM, then plan its delivery on a board in the same workspace.",
        href: "/crm",
      },
      {
        label: "Chat",
        text: "Talk to the same members you assign tasks to, without a second messenger.",
        href: "/chat",
      },
    ],
    faqs: [
      {
        q: "What project views does MyTaskly have?",
        a: "Kanban boards with custom sections and colors, plus list, calendar and timeline views. All four show the same tasks, so changing a task in one view changes it everywhere. Tasks carry assignees, labels, priorities, subtasks, comments, attachments and an activity history.",
      },
      {
        q: "Can I add a client or contractor to one project without adding them to the company?",
        a: "Project members are kept separate from the company directory, so a project has its own member list. Who can be given access to what is controlled by organization roles and permissions. Confirm the exact setup for outside collaborators on a setup call before you rely on it.",
      },
      {
        q: "Is MyTaskly a Jira replacement?",
        a: "For day-to-day delivery boards, often yes. For teams that depend on deep engineering workflows or developer-tool integrations, probably not. The Jira comparison page lists prices checked from Jira's own pricing page and what each tool does better.",
      },
    ],
  },
  "/crm": {
    stopsPaying: "a separate CRM such as HubSpot",
    fitFor: [
      "Agencies and small businesses that sell projects and want the pipeline next to the delivery work",
      "Managers who want a sales dashboard without a second login",
      "Teams that track leads, contacts, companies and deals, and follow up by email",
    ],
    notFor: [
      "Teams that need automated email sequences today, which are listed as coming soon",
      "Sales organisations that need heavy CRM customisation or enterprise reporting",
    ],
    connects: [
      {
        label: "Projects",
        text: "Convert a lead to a deal, then plan the delivery on a board. A won deal does not create a project by itself yet.",
        href: "/projects",
      },
      {
        label: "HR",
        text: "People on a deal are the same directory records used for attendance and leave.",
        href: "/hr",
      },
      {
        label: "Chat",
        text: "Discuss a deal with the teammates who own it, in the same workspace.",
        href: "/chat",
      },
    ],
    faqs: [
      {
        q: "What can the MyTaskly CRM track?",
        a: "Leads, contacts, companies and deals, with follow-ups, activities and email threads. There are email templates and auto replies, and a sales dashboard for managers. An optional lead research inbox holds sourced leads before they are worked.",
      },
      {
        q: "Does a won deal turn into a project automatically?",
        a: "No. You can convert a lead into a deal, but a won deal does not create a project on its own. You create the project in the same workspace and assign the same people. We state this plainly so nobody buys it expecting automation that is not there.",
      },
      {
        q: "Can I switch the CRM off?",
        a: "Yes. Platform admins enable modules per company. With CRM off, the sales dashboard and the CRM menu are hidden for every role, so a team can start with projects and add the CRM later.",
      },
    ],
  },
  "/hr": {
    stopsPaying: "a separate HR tool such as BambooHR",
    fitFor: [
      "Companies of roughly 5 to 60 people that track attendance, leave and payroll in spreadsheets",
      "Managers who approve leave and want it visible next to project workload",
      "Teams that want a reporting manager attached when someone is invited",
    ],
    notFor: [
      "Companies that need country-specific tax filing handled in software. Confirm payroll needs on a setup call first",
      "Large organisations with complex HR processes and custom approval chains",
    ],
    connects: [
      {
        label: "Projects",
        text: "The employee record is the same one projects use for assignees, so leave is visible when you plan.",
        href: "/projects",
      },
      {
        label: "CRM",
        text: "Sales and delivery staff come from one directory instead of two lists to keep in sync.",
        href: "/crm",
      },
      {
        label: "Chat",
        text: "Group chats use the same members and roles as the HR directory.",
        href: "/chat",
      },
    ],
    faqs: [
      {
        q: "What does the HR module cover?",
        a: "An employee directory with departments and teams, attendance with branches and shift schedules, leave requests with manager approval, payroll batches, and recruitment and reporting structure. It is built for small and mid-size teams, not for enterprise HR departments.",
      },
      {
        q: "How do reporting managers work?",
        a: "Invites can require a reporting manager, so the reporting line is captured when a person joins instead of in a separate spreadsheet. Our guide on inviting people with a reporting manager walks through the steps.",
      },
      {
        q: "Can I turn HR off?",
        a: "Yes. HR can be switched off per company without leaving orphaned menus. Projects, CRM and chat keep working on the same directory.",
      },
    ],
  },
  "/chat": {
    stopsPaying: "a separate team messenger such as Slack",
    fitFor: [
      "Teams that want direct messages and group chats without another subscription",
      "Companies that already manage people, roles and organization in MyTaskly",
      "Managers who want unread counts in the same sidebar as their projects",
    ],
    notFor: [
      "Teams that need to chat with people outside the organization. Chat uses organization members",
      "Companies that rely on a large ecosystem of chat integrations",
    ],
    connects: [
      {
        label: "Projects",
        text: "Message the people you assign tasks to, from the same workspace.",
        href: "/projects",
      },
      {
        label: "CRM",
        text: "Talk through a deal with the teammates who own it.",
        href: "/crm",
      },
      {
        label: "HR",
        text: "Chat uses the HR directory, so a new hire is reachable on day one without a second invite.",
        href: "/hr",
      },
    ],
    faqs: [
      {
        q: "What does MyTaskly chat include?",
        a: "Direct messages and group chats between organization members, with unread counts in the sidebar. It uses the same members, roles and organization as the rest of the workspace, so there is no separate chat subscription or second directory to maintain.",
      },
      {
        q: "Can I replace Slack with it?",
        a: "For internal team conversation, often yes. If you depend on many third-party chat integrations or need to talk to people outside your organization, check first. The savings calculator shows what dropping a separate messenger is worth for your team size.",
      },
      {
        q: "Can chat be turned off?",
        a: "Yes. Chat can be turned off per company by a platform admin, like the other modules.",
      },
    ],
  },
};
