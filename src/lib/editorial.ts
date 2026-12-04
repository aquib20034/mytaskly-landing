export type ArticleTable = { head: string[]; rows: string[][] };

export type ArticleSection = {
  heading: string;
  paragraphs: string[];
  table?: ArticleTable;
};

export type ArticleFaq = { q: string; a: string };

export type Article = {
  slug: string;
  title: string;
  /** Shorter title for the browser tab and search results; the site adds " · MyTaskly". */
  metaTitle?: string;
  description: string;
  date: string;
  kicker: string;
  paragraphs: string[];
  /** Longer guides: H2 sections after the intro paragraphs. */
  sections?: ArticleSection[];
  faqs?: ArticleFaq[];
  /** Fairness note shown under the article, for example "we make X". */
  disclosure?: string;
  /** Show the sign-up and setup-call buttons under the article. */
  cta?: boolean;
};

export const posts: Article[] = [
  {
    slug: "all-in-one-hr-crm-project-management-software",
    title: "All-in-One HR, CRM and Project Management Software (2026)",
    metaTitle: "All-in-One HR, CRM and Project Management Software",
    description:
      "Compare MyTaskly, Bitrix24, Zoho One and Odoo for a 20-person software house: published prices, what HR and CRM really include, and who each one fits.",
    date: "2026-12-04",
    kicker: "Compare",
    paragraphs: [
      "A 20-person software house often runs on four logins: a board for delivery, a CRM for deals, an HR tool for leave and payroll, and a chat app. Then a deal closes, and someone types the client’s name into the board by hand. The plan shows a developer free for the week while the leave tool says they are on holiday.",
      "This guide compares four all-in-one HR, CRM and project management tools that put those jobs behind one login: MyTaskly, Bitrix24, Zoho One and Odoo. It uses prices published on each vendor’s site on December 4, 2026, works out a yearly bill for a 20-person team, and gives you a three-handoff test you can run with your own data before you commit. We make MyTaskly, which is disclosed again at the end, and the limits of every tool are stated.",
    ],
    sections: [
      {
        heading: "What is the short answer?",
        paragraphs: [
          "Of the three larger suites, Odoo has the lowest list price for 20 people, Zoho One and Odoo reach well beyond these three jobs, and Bitrix24 limits HR tools to its Professional plan. MyTaskly is narrower: projects, CRM, HR and chat only. Pick a wider suite if you need accounting or stock, a narrow one if you do not.",
        ],
      },
      {
        heading: "What should an all-in-one tool do for a software house?",
        paragraphs: [
          "Three handoffs decide whether an all-in-one is really one system. First, a won deal becomes a project without anyone retyping the client. Second, the person you assign a task to is the same person whose leave and attendance you track. Third, a role is set once and decides what that person sees in sales, HR and projects.",
          "Run all three in a trial with real data. If a handoff needs an export, a second login or a connector, you have bought a bundle, not one system. In MyTaskly the lead, the project and the employee record share one company directory, which is why the assignee list can show who is on leave. Zoho One bundles more than 50 separate apps, so check which of the three handoffs work natively in each suite you shortlist and which need setup.",
          "The test takes about an hour per tool. Handoff one: create a lead, mark the deal won, then create its project and see whether the client and contacts carry over. Handoff two: mark a teammate on leave for next week, then open the project and try to assign them a task. Handoff three: add a person with a limited role and check what they can open in sales, HR and projects. Write down every step that needed a re-type, an export or a second login, because that list is the real price of the tool.",
        ],
      },
      {
        heading: "What do they cost for a 20-person team?",
        paragraphs: [
          "These are published prices on December 4, 2026 for 20 people, billed yearly, before tax and setup.",
        ],
        table: {
          head: ["Option", "Published price", "20 people, per year", "Projects, CRM and HR?"],
          rows: [
            ["Odoo Standard", "US$7.25 per user per month (12-month discount on initial users; US$8.95 shown as the regular price)", "US$1,740 (about US$2,148 at the regular price)", "All apps on the plan, including CRM, HR and Project"],
            ["Bitrix24 Professional", "US$199 per month per organisation, up to 100 users, billed yearly", "US$2,388", "HR tools and hours tracking start on this plan"],
            ["Zoho One, all-employee", "US$37 per employee per month, billed yearly; every employee must be licensed", "US$8,880 (US$21,600 on the US$90 flexible per-user price)", "Includes Zoho CRM, Zoho Projects and Zoho People"],
            ["MyTaskly Growth", "Flat monthly workspace price, not per seat (see the pricing page)", "Add the current plan price in the savings calculator", "CRM, HR, projects and chat in one workspace"],
          ],
        },
      },
      {
        heading: "Want your own number?",
        paragraphs: [
          "Licence prices are not the whole cost. Odoo and Zoho One are large suites, so plan time to configure them, and Odoo’s pricing page lists implementation services as a separate topic. Bitrix24 Professional covers up to 100 users, so a 20-person house pays for room it may not use. Put MyTaskly’s current plan price next to the figures above with the [savings calculator](/savings), or read the [pricing page](/pricing).",
        ],
      },
      {
        heading: "How does each one fit a software house?",
        paragraphs: [
          "MyTaskly. Starter covers projects, timelines and team chat. Growth adds CRM, HR (directory, attendance, shifts, leave and payroll records) and Resources, and is written for agencies and software houses of 10 to 30 people. The Free plan allows up to three team members with no card. The limits: inventory is off on every plan today, and email sequences in CRM are still marked coming soon. It is a focused tool, not an accounting or e-commerce suite.",
          "Bitrix24. A very broad suite priced per organisation by user band: Basic US$49 for 5 users, Standard US$99 for 50 and Professional US$199 for 100, billed yearly. Unlimited projects start on Standard, and HR management tools and hours tracking start on Professional, so a team that wants leave and attendance pays for the third tier.",
          "Zoho One. More than 50 apps under one login, so it reaches well beyond HR, CRM and projects into finance and support. The all-employee price needs a licence for everyone on payroll, so a house with 20 staff pays for all 20 even if 12 use the CRM. Zoho lists Essentials and Standard editions, so confirm which one the quote you receive covers.",
          "Odoo. One app free for unlimited users, or all apps on the Standard and Custom plans; Odoo says that means hundreds of apps and modules. It is the best fit if you also want accounting, inventory or a website in the same system. In our view the trade-off is scope: more modules to configure and a larger system to learn.",
        ],
      },
      {
        heading: "How do you choose in three questions?",
        paragraphs: [
          "Do you need accounting, stock or a website in the same system? If yes, shortlist Odoo or Zoho One. If no, a focused tool saves setup time.",
          "How many people do you have today? Bitrix24 prices by band and Zoho One by employee, so price your real headcount, not the plan name.",
          "Do the three handoffs pass with your own data? A tool that fails one of them is a bundle, however good the price, so treat a failed handoff as a reason to pass.",
        ],
      },
      {
        heading: "When is MyTaskly not the right choice?",
        paragraphs: [
          "Skip MyTaskly if you need built-in accounting or inventory, or if your engineers depend on advanced Jira workflows. Our [Jira comparison](/compare/jira) covers that second case. If you only run delivery and want projects, CRM, HR and chat to share one directory, it is built for that.",
        ],
      },
      {
        heading: "What is the next step?",
        paragraphs: [
          "The Free plan covers projects and team chat for up to three people, so you can try the boards at no cost. CRM and HR are on Growth. Book a 15-minute setup call, bring your three handoffs, and we will walk through them in the product with you.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is there one tool that covers HR, CRM and project management?",
        a: "Yes, four are compared here: MyTaskly, Bitrix24, Zoho One and Odoo. They differ in scope. Zoho One and Odoo also cover finance and more, while MyTaskly covers projects, CRM, HR and chat only. Test the handoffs between modules before you pay, because bundled is not the same as connected.",
      },
      {
        q: "How much does all-in-one software cost for 20 people?",
        a: "At list prices checked on December 4, 2026, about US$1,740 a year on Odoo Standard with its first-year discount, US$2,388 on Bitrix24 Professional and US$8,880 on Zoho One’s all-employee price, before tax and setup. MyTaskly uses flat workspace pricing, shown on its pricing page.",
      },
      {
        q: "Does Bitrix24 include HR?",
        a: "Not on every plan. Its pricing page lists HR management tools and employee hours tracking first on the Professional plan, US$199 a month billed yearly for up to 100 users. The lower plans cover CRM and tasks without those HR tools.",
      },
      {
        q: "Is Odoo free?",
        a: "Partly. The One App Free plan gives one app to unlimited users. Using CRM, HR and Project together needs a paid plan: Standard lists US$7.25 per user per month with a 12-month discount on initial users and US$8.95 as the regular price. Odoo says its plans include hosting, support and maintenance.",
      },
      {
        q: "Who is MyTaskly for?",
        a: "Software houses and agencies of roughly 5 to 60 people that want projects, CRM, HR and chat to share one directory. The Growth plan is written for houses of 10 to 30 people. It is not built for accounting, e-commerce or inventory.",
      },
    ],
    disclosure:
      "We make MyTaskly, so we know it best, and we have described its limits as plainly as the others. Competitor details come from each vendor’s public pricing page, checked on December 4, 2026. Prices change, so confirm current details with each vendor. Sources: [Bitrix24 pricing](https://www.bitrix24.com/prices/), [Zoho One pricing](https://www.zoho.com/one/pricing/), [Odoo pricing](https://www.odoo.com/pricing).",
    cta: true,
  },
  {
    slug: "one-workspace-instead-of-a-stack",
    title: "What a software house pays for before it has one workspace",
    description:
      "Jira, Asana, HubSpot, BambooHR, Slack, Notion, monday.com, and Toggl Track each bill per person. Here is how those published list prices add up.",
    date: "2026-10-02",
    kicker: "Cost",
    paragraphs: [
      "A software house rarely buys one system. It buys a board, a CRM, an HR suite, a messenger, a docs tool, and a timer. Each one has its own seats, its own directory, and its own invoice.",
      "Published list prices in 2026 put Jira Standard near $9.05 per person on monthly billing under 100 users, Asana Starter at $10.99 billed annually, monday.com Basic at $9, HubSpot Sales Hub Starter at a regular $20 per seat, BambooHR Core at $10 per employee (or a $250 monthly floor at 25 people or fewer), Slack Pro at $8.75, Notion Plus at $12, and Toggl Track Starter at $9 billed annually.",
      "MyTaskly keeps projects, CRM, HR, and chat on one permission model. The savings calculator on this site uses those list prices beside the workspace plans published at api.mytaskly.io, so a team can see the yearly gap. For tools that already bundle projects, CRM and HR, see how [four all-in-one options compare](/blog/all-in-one-hr-crm-project-management-software).",
    ],
  },
  {
    slug: "modules-follow-the-company",
    title: "Modules follow the company, and roles follow the person",
    description:
      "How MyTaskly hides CRM, chat, HR, and the rest when a company turns a module off, and how a role still limits what one person can open.",
    date: "2026-10-02",
    kicker: "Product",
    paragraphs: [
      "MyTaskly is not one screen for every employee. A company turns modules on: projects, CRM, HR, chat, resources, and inventory. A person then gets a role inside that company.",
      "If CRM is off, the sales dashboard and the CRM menu stay hidden, including for someone who would otherwise see sales. If chat is off, the messenger and its unread count stay out of the sidebar. The same switch exists for HR and resources.",
      "Inside an enabled module, the role still matters. A member without HR access does not open the employee directory. An invite can require a reporting manager when the role asks for one. The Member role always asks. A custom role can be set to ask as well.",
    ],
  },
  {
    slug: "from-lead-to-board",
    title: "From a lead to a board, without copying the client",
    description:
      "Why a deal and the project it creates should share the same people, instead of living in two products.",
    date: "2026-10-02",
    kicker: "Workflow",
    paragraphs: [
      "In a split stack, sales lives in a CRM and delivery lives on a board. The client’s name is typed twice. The person who sold the work is not the person the board knows.",
      "In MyTaskly the lead, the contacts, and the deal sit in CRM. The project that delivers the work uses the same organization members. A follow-up and a task can name the same person because there is one directory. The [three-handoff test](/blog/all-in-one-hr-crm-project-management-software) shows how to check that in any tool.",
      "Teams that do not sell can turn CRM off. The projects, the people record, and chat remain. The menu follows that choice.",
    ],
  },
];

export const guides: Article[] = [
  {
    slug: "how-mytaskly-fits-together",
    title: "How MyTaskly fits together",
    description:
      "The short tour: one company, shared people, and the modules you turn on.",
    date: "2026-10-02",
    kicker: "Start here",
    paragraphs: [
      "You create an organization. That organization is the company: its members, its roles, and its modules.",
      "Projects hold the delivery work: boards, lists, calendars, and timelines. People on a task are project members drawn from the company.",
      "CRM holds leads, contacts, companies, and deals, plus follow-ups and a sales dashboard. HR holds the employee record, attendance, leave, shifts, payroll, and recruitment. Chat is direct messages and groups for those same members.",
      "A platform admin chooses which of those modules the company can see. A role then decides what one person can do inside the modules that are on.",
    ],
  },
  {
    slug: "run-a-project-board",
    title: "Run a project board",
    description:
      "Sections, views, assignees, and labels on a MyTaskly project.",
    date: "2026-10-02",
    kicker: "Projects",
    paragraphs: [
      "Open Projects and create a project. Add the people who should see it. Project membership is separate from the company directory, so not everyone in the company is on every board.",
      "The board is columns you name and color. The same tasks open as a list, a calendar, or a timeline. A task can have an assignee, labels, a priority, subtasks, comments, and files.",
      "The assignee list is the project’s members. If HR is on, that person is the same employee record used for leave and attendance.",
    ],
  },
  {
    slug: "work-a-pipeline",
    title: "Work a pipeline",
    description:
      "Leads, follow-ups, and the sales dashboard inside the same workspace.",
    date: "2026-10-02",
    kicker: "CRM",
    paragraphs: [
      "CRM is available when the company has the module on. Leads, contacts, companies, and deals share the workspace with projects.",
      "Log a follow-up or an activity on the record you are working. Templates and auto replies cover the repeated outreach; sequences are coming soon. Managers open the sales dashboard for the numbers.",
      "If the company turns CRM off, those menus and the sales dashboard are hidden. A reporting manager does not keep a sales link that the company has disabled.",
    ],
  },
  {
    slug: "invite-with-a-reporting-manager",
    title: "Invite someone and name a reporting manager",
    description:
      "When an invite asks for a manager, and what that does to the employee record.",
    date: "2026-10-02",
    kicker: "People",
    paragraphs: [
      "From the team settings, invite a person and choose their organization role. The Member role always asks for a reporting manager. A custom role asks only when that option is turned on in the role editor.",
      "The manager you pick must be an employee whose role is allowed to receive reports. The invite stores that choice.",
      "When the person accepts, the reporting line is written onto their employee record. Later leave and attendance use that same record.",
    ],
  },
];

export function findPost(slug: string) {
  return posts.find((post) => post.slug === slug);
}

export function findGuide(slug: string) {
  return guides.find((guide) => guide.slug === slug);
}
