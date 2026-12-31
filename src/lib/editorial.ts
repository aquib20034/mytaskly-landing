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
    slug: "asana-alternatives-small-agencies",
    title: "Asana Alternatives for Small Agencies: What 20 Seats Cost and What Asana Leaves Out",
    metaTitle: "Asana Alternatives for Small Agencies: 20-Seat Cost",
    description:
      "Looking for an Asana alternative for a 5 to 60 person agency? Price 20 seats on Asana, Teamwork, Productive, Bitrix24 and MyTaskly with dated prices, and see where CRM and HR fit.",
    date: "2026-12-31",
    kicker: "Compare",
    paragraphs: [
      "Asana is easy to start. Six months later the agency has a sales pipeline in one tool, a leave spreadsheet in another, and a renewal quote that counts seats in blocks of five. Nobody is unhappy with the boards. The trouble is everything around them.",
      "This guide is for owners and operations leads at software companies and agencies of 5 to 60 people. It prices 20 seats on Asana, sets that against four alternatives, and shows what each plan does and does not cover for CRM and HR. We make MyTaskly, so we say where it is the weaker choice.",
    ],
    sections: [
      {
        heading: "What is the best Asana alternative for a small agency?",
        paragraphs: [
          "It depends on what Asana is missing for you. If the gap is client billing, budgets and utilisation, a project tool built for agencies such as Teamwork.com or Productive is the closer fix. If the gap is a sales pipeline and HR records next to the projects, a flat-price workspace such as Bitrix24 or MyTaskly can cost less once the team passes about ten people, because Asana bills per seat. Price your real headcount before you compare features.",
        ],
      },
      {
        heading: "How does Asana charge for 20 people?",
        paragraphs: [
          "Asana’s pricing page, which we read on December 30, 2026, lists Starter at US$10.99 per user per month billed annually (US$13.49 billed monthly) and Advanced at US$24.99 billed annually (US$30.49 billed monthly). The page has no date, so we also checked The Digital Project Manager’s Asana pricing guide, which shows “Last updated December 28, 2026” and the same four figures.",
          "Seats come in blocks. The guide’s example is a 12-person team paying for 15 seats, with blocks of five up to 30 users and blocks of ten up to 100. Asana’s own plan table, which we read on December 31, 2026, says time tracking is included from Advanced, but “Timesheets and Budgets” is a paid add-on on every paid plan, and it publishes AI request prices (US$0.50 prepaid, US$0.60 pay-as-you-go) as the only other dollar figures. So a 20-person agency that wants goals, portfolios and time tracking pays for 20 Advanced seats, then asks about the add-on separately.",
        ],
      },
      {
        heading: "What do the top Asana alternative guides leave out?",
        paragraphs: [
          "We read three pages that rank for this topic before writing. Teamwork.com’s guide (published July 1, 2026, updated November 17, 2026) reviews nine tools, quotes no Asana price, mentions CRM only through integrations and does not mention HR. ActiveCollab’s guide (updated December 15, 2026) reviews ten tools with prices for each, notes that ActiveCollab itself has no built-in CRM, and does not mention HR. Productive’s guide (published December 22, 2025, page modified May 26, 2026) reviews twelve tools, prices only Productive, and is the one guide that discusses time off.",
          "None of them prices a 20-person agency across projects, CRM and HR, and none mentions Asana’s seat blocks. That is the gap here. This page is also written by a vendor, so every figure carries its source and the date we read it.",
        ],
      },
      {
        heading: "What do the alternatives cost for 20 people?",
        paragraphs: [
          "The table multiplies each published price by 20 seats and 12 months, using annual billing where the vendor offers it. Bitrix24 and MyTaskly price per workspace, not per person. These are list prices, not quotes, and tax and currency are not included.",
          "Two cautions. Productive’s own pricing page was inconsistent when we read it: it showed US$10 and US$12 for Essential and US$25 and US$29 for Professional depending on the toggle and the detail text, and its “total for 10 users” lines did not match a flat per-seat rate. We used US$10 and US$25 and you should confirm both with Productive. And MyTaskly’s own pricing page could not be loaded today, so its figure is the one we read on December 18, 2026.",
        ],
        table: {
          head: ["Option", "Published price", "20 people, one year", "What the plan lists"],
          rows: [
            ["Asana Starter", "US$10.99 per user per month, billed annually (Asana, December 30, 2026)", "US$2,638", "Timeline, dashboards, automations. No CRM or HR on the plan list"],
            ["Asana Advanced", "US$24.99 per user per month, billed annually (Asana, December 30, 2026)", "US$5,998", "Adds portfolios, goals, time tracking. Timesheets and Budgets is a paid add-on. No CRM or HR on the plan list"],
            ["Teamwork.com Basics", "US$9.99 per user per month, billed yearly, 3-user minimum (Teamwork.com, December 31, 2026)", "US$2,398", "Projects. Timesheets, workload and capacity are on the page; no time off management, no built-in CRM listed"],
            ["Teamwork.com Accelerate", "US$24.99 per user per month, billed yearly, 5-user minimum (Teamwork.com, December 31, 2026)", "US$5,998", "Adds HubSpot integration; no built-in CRM listed"],
            ["Productive Essential", "US$10 per user per month (Productive, December 30, 2026; page inconsistent)", "US$2,400", "Includes basic time off management. Sales CRM features are listed without a plan tag"],
            ["Bitrix24 Standard", "US$99 per month billed annually, up to 50 users (Bitrix24, December 31, 2026)", "US$1,188", "CRM included. HR tools are not on this plan"],
            ["Bitrix24 Professional", "US$199 per month billed annually, up to 100 users (Bitrix24, December 31, 2026)", "US$2,388", "Adds HR management tools and employee hours tracking"],
            ["MyTaskly Growth", "US$100 per workspace per month, up to 30 members (last read December 18, 2026)", "US$1,200", "Projects, CRM, HR (directory, attendance, shifts, leave, payroll records), chat and resources"],
          ],
        },
      },
      {
        heading: "Where does a flat workspace price start to win?",
        paragraphs: [
          "Divide the flat price by the seat price, then add Asana’s blocks. MyTaskly Growth at US$100 a month equals 9.1 seats of Asana Starter at US$10.99, and only 4 seats of Advanced at US$24.99. Because Asana sells seats in blocks, a team of 6 to 10 people buys 10 Starter seats, which is US$109.90 a month. A 12-person team buys 15, which is US$164.85. Past five people, the flat price is lower than Starter on those figures, and the gap widens with each block.",
          "That comparison is only fair if you would otherwise add a CRM and an HR tool. Asana’s plan list shows neither, and its page describes HR and facilities as a separate product, Asana Service Management. If you only need boards, a five-person team on Asana Starter or the free Personal plan is hard to beat on price. Our [savings calculator](/savings) shows how the stack adds up when you need all of it, and our [monday.com guide](/blog/monday-com-alternatives-small-agencies) and [ClickUp guide](/blog/clickup-alternatives-small-agencies) run the same seat maths for two other per-seat tools.",
          "The table below applies the block rule to the plan lists above, using annual billing. It assumes Asana seats are bought in blocks of five from six users up to 30, as The Digital Project Manager’s guide describes. MyTaskly Growth stays at one price up to 30 members, so the same figure repeats in every row.",
        ],
        table: {
          head: ["Team size", "Seats Asana bills", "Asana Starter, one year", "Asana Advanced, one year", "MyTaskly Growth, one year"],
          rows: [
            ["6 to 10 people", "10", "US$1,319", "US$2,999", "US$1,200"],
            ["11 to 15 people", "15", "US$1,978", "US$4,498", "US$1,200"],
            ["16 to 20 people", "20", "US$2,638", "US$5,998", "US$1,200"],
            ["21 to 25 people", "25", "US$3,297", "US$7,497", "US$1,200"],
            ["26 to 30 people", "30", "US$3,956", "US$8,996", "US$1,200"],
          ],
        },
      },
      {
        heading: "Asana: when it is still the right choice",
        paragraphs: [
          "Stay on Asana if your pain is delivery work: tasks, timelines, goals and portfolios across a few departments, with the people who need access already counted. Its plan table shows unlimited users on Starter and Advanced, and a free Personal plan for two users. Two trade-offs come with it: seats are bought in blocks, so a 16-person team pays for 20, and CRM and HR are not on the plan list, so they sit in other tools.",
        ],
      },
      {
        heading: "Teamwork.com and Productive: when the gap is client billing",
        paragraphs: [
          "If you bill clients by the hour and need budgets, workload and utilisation, Teamwork.com and Productive are built for that. Teamwork.com’s page lists timesheets, workload planning and capacity, with Basics from US$9.99 and Accelerate from US$24.99 per user per month billed yearly. It does not list time off management, and ActiveCollab’s guide says it has no built-in CRM. Productive’s guide says it includes a sales CRM and, on its Essential plan, basic time off management, with advanced time off and an approval flow on Professional.",
          "Their price grows with each person, like Asana’s, so run the same 20-seat sum before you move. Our [Jira alternative guide](/blog/jira-alternative-with-crm-and-hr) covers the case where engineering tickets, not client billing, drive the choice.",
        ],
      },
      {
        heading: "Bitrix24: the closest match on shape",
        paragraphs: [
          "Bitrix24 prices a whole team on one fee. Its page, which says prices are “as of November, 2026” and which we read on December 31, 2026, lists Standard at US$99 a month billed annually for up to 50 users and Professional at US$199 for up to 100. Every plan includes some CRM, and HR management tools and employee hours tracking appear only from Professional. Our [Bitrix24 alternatives guide](/blog/bitrix24-alternatives-small-agencies) and the [MyTaskly vs Bitrix24 page](/compare/bitrix24) go deeper.",
        ],
      },
      {
        heading: "MyTaskly: projects, CRM and HR on one person record",
        paragraphs: [
          "MyTaskly is a workspace with projects, CRM, chat and HR. Its [HR module](/hr) covers an employee directory, attendance with shifts, leave requests with manager approval and payroll records. Its [CRM](/crm) takes a lead to a deal on a pipeline in the same workspace. Plans are priced per workspace: on December 18, 2026 the [pricing page](/pricing) listed Free at US$0 for up to 3 members, Starter at US$20 for up to 8, Team at US$49 for up to 15 (adds CRM) and Growth at US$100 for up to 30 (adds HR and resources). A 20-person agency that wants CRM and HR needs Growth. We could not load the live page today, so confirm the price before you decide.",
          "The limits matter more than the features. MyTaskly is not an ERP: it has no accounting, and inventory is not part of any public plan. It does not match Asana’s goals, portfolios and automation depth. We checked our own site code on December 31, 2026 for the plan contents above. The backend code was not available to this update, so we make no claims about features that the site does not describe.",
        ],
      },
      {
        heading: "How do you test an Asana alternative in one week?",
        paragraphs: [
          "Use real work, not sample data. Day one: list every person who has a login, including clients and contractors, and ask each vendor how they are counted. Day two: rebuild one live client project with tasks, assignees and due dates. Day three: add one real lead and move it to a deal. Day four: file and approve one leave request. Day five: export everything and open the file. Then ask each vendor, in writing, for the total at your headcount and renewal date.",
        ],
      },
      {
        heading: "How do you choose in three questions?",
        paragraphs: [
          "Is the gap delivery tooling, client billing, or sales and HR? Delivery: stay on Asana. Billing and utilisation: price Teamwork.com or Productive. Sales and HR: price a flat-price workspace.",
          "How many people need a login, counting Asana’s blocks? Under about six, per-seat pricing is usually fine. From about ten up, per-workspace pricing starts to win on the figures above.",
          "Do you need accounting or inventory in the same system? If yes, none of the options here covers it, and you should look at an ERP.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does Asana cost for a 20-person agency?",
        a: "Asana’s pricing page, read December 30, 2026, lists Starter at US$10.99 and Advanced at US$24.99 per user per month billed annually. For 20 seats that is about US$2,638 and US$5,998 a year. Timesheets and Budgets is a paid add-on on every paid plan, so ask for the total with it.",
      },
      {
        q: "Does Asana charge for seats in blocks?",
        a: "Yes, according to The Digital Project Manager’s Asana guide, last updated December 28, 2026. Seats go up one at a time to five users, then in blocks of five up to 30 and blocks of ten up to 100. A 12-person team pays for 15 seats. Confirm the rule on your own quote.",
      },
      {
        q: "Does Asana have CRM and HR?",
        a: "Neither appears on the plan lists we read. Asana’s page shows Salesforce, Tableau and Power BI connectors from Advanced and describes IT, HR, facilities and legal work as a separate product, Asana Service Management. Ask Asana whether leave approval and a sales pipeline fit what you can build.",
      },
      {
        q: "Does MyTaskly replace Asana?",
        a: "For most agency project work, yes: boards, timelines, assignees and chat are included, and CRM and HR come on higher plans. It lacks Asana’s goals, portfolios and automation depth, has no accounting or inventory, and is not cheaper for a team of about five or fewer. Run a one-week trial on a live project first.",
      },
    ],
    disclosure:
      "We make MyTaskly, so we know it best and have listed what it does not do. Asana’s prices were read from its pricing page on December 30, 2026, which shows no date; the Digital Project Manager guide shows a last-updated date of December 28, 2026. Teamwork.com and Bitrix24 prices were read on December 31, 2026, and Productive’s page on December 30, 2026 and was inconsistent, so confirm it. MyTaskly’s plans were last read on December 18, 2026 and could not be re-read today, and our backend code was not available for this update. Prices change and may differ by country, so confirm them with each vendor before you buy.",
    cta: true,
  },
  {
    slug: "clickup-alternatives-small-agencies",
    title: "ClickUp Alternatives for Small Agencies: Count Your Seats Before the 2027 Price Change",
    metaTitle: "ClickUp Alternatives for Small Agencies: 20-Seat Cost",
    description:
      "Comparing ClickUp alternatives for a 5 to 60 person agency? Work out what 20 seats cost, where CRM and HR fit, and when a flat workspace price starts to win.",
    date: "2026-12-27",
    kicker: "Compare",
    paragraphs: [
      "ClickUp started as the one tool that would hold your tasks, docs and chat. Then the agency grew. Sales wants a pipeline, someone keeps a leave spreadsheet, and the renewal email arrives with a bill that counts every person who ever logged in, including the part-timer who only reads one board.",
      "This guide is for owners and operations leads at software companies and agencies of 5 to 60 people. It shows how to price 20 seats on ClickUp, where the break-even sits against a flat workspace price, and what you still have to find elsewhere for CRM and HR. We make MyTaskly, so we say where it is the weaker choice.",
    ],
    sections: [
      {
        heading: "What is the best ClickUp alternative for a small agency?",
        paragraphs: [
          "It depends on what is missing from ClickUp for you. If your problem is too much configuration or weak client-side tools, another project tool such as Teamwork.com or ActiveCollab is the closer fix. If the gap is a sales pipeline and HR records next to your projects, a flat-price workspace such as Bitrix24 or MyTaskly can cost less once you have more than about ten people, because ClickUp bills per person. Price your real headcount first.",
        ],
      },
      {
        heading: "Why look at ClickUp pricing now?",
        paragraphs: [
          "ClickUp’s own help article on pricing, which we read on December 27, 2026, says “Price updates begin no earlier than January 2027” and that a price changes at your stated renewal, not mid-term. It gives no new figures, and its page for the plans lists names including Core, Unlimited, Business, Business Plus, Enterprise and Max. So the plan names and prices you remember may not be the ones on your next invoice. Open your renewal date and your seat count before you compare anything.",
          "One more rule matters for agencies. ClickUp’s help article says one seat is assigned to every user in a workspace, and that owners, admins, members, limited members and permission-controlled guests can all carry a fee. Each paid plan includes some guest seats, and when you run out, inviting another permission-controlled guest adds a paid member seat. If clients and contractors have logins, count them.",
        ],
      },
      {
        heading: "What do the top ClickUp alternative guides leave out?",
        paragraphs: [
          "We read three pages that rank for this topic before writing. ActiveCollab’s guide (last updated December 8, 2025) reviews five tools for agencies with no prices at all, and describes Bitrix24’s CRM and HR in a few lines. Productive’s guide (January 23, 2026) reviews ten tools and quotes no ClickUp price. Teamwork.com’s guide (published October 20, 2026, updated December 3, 2026) reviews eleven, includes a 20-seat example and lists prices for each, but mentions CRM only as a HubSpot integration and does not mention HR.",
          "None of them prices a 20-person agency across projects, CRM and HR, and none says what happens to leave and attendance. That is the gap here. It is also written by a vendor, so every figure carries its source and the date we read it.",
        ],
      },
      {
        heading: "What does ClickUp cost for 20 people?",
        paragraphs: [
          "We could not read dollar prices from ClickUp’s own pricing page. The copy we retrieved describes each paid tier as “billed per user per month” and gives no figures, and it carries no date. So the numbers below come from Teamwork.com’s ClickUp guide, updated December 3, 2026, which lists ClickUp Unlimited at US$7 and Business at US$12 per user per month billed yearly, and also a newer lineup with Business at US$17 and Max at US$100. The same guide works out 20 Business seats at US$2,880 a year. Treat these as a second-hand reading, and check ClickUp’s pricing page for your renewal.",
          "On the same page we read, the plan lists mention real-time chat from the free tier, native time tracking from Unlimited and advanced time tracking from Business. They do not mention CRM or HR. ClickUp’s own site presents CRM as something you set up inside ClickUp, which is a build, not a plan inclusion.",
        ],
        table: {
          head: ["Option", "Published price", "20 people, one year", "What the price covers"],
          rows: [
            ["ClickUp Unlimited", "US$7 per user per month, billed yearly (per Teamwork.com, December 3, 2026)", "US$1,680", "Projects, docs, chat, time tracking. CRM and HR are not listed"],
            ["ClickUp Business", "US$12 per user per month, billed yearly (per Teamwork.com, December 3, 2026)", "US$2,880", "Adds advanced time tracking and workload views. CRM and HR are not listed"],
            ["ClickUp Business, newer lineup", "US$17 per user per month, billed yearly (per Teamwork.com, December 3, 2026)", "US$4,080", "Same scope as above; confirm on ClickUp’s page"],
            ["MyTaskly Growth", "US$100 per workspace per month, up to 30 members (last read December 18, 2026)", "US$1,200", "Projects, CRM, HR (attendance, shifts, leave, payroll records), chat and resources"],
          ],
        },
      },
      {
        heading: "Where does a flat workspace price start to win?",
        paragraphs: [
          "Divide the flat price by the seat price. MyTaskly Growth at US$100 a month equals 8.3 seats of ClickUp Business at US$12, and 14.3 seats of ClickUp Unlimited at US$7. Under those figures, a team below about eight people pays less on ClickUp Business, and below about fourteen pays less on Unlimited. Above that, the flat price is lower, and the gap grows with every hire. A 30-person agency pays US$4,320 a year for ClickUp Business at US$12, against US$1,200 for the workspace.",
          "That comparison is only fair if you would otherwise add a CRM and an HR tool. If you would not, you are comparing project tools only, and a small team on ClickUp Unlimited is hard to beat on price. Our [savings calculator](/savings) shows how the stack adds up when you do need all of it, and our [monday.com guide](/blog/monday-com-alternatives-small-agencies) runs the same seat maths for another per-seat tool.",
        ],
      },
      {
        heading: "ClickUp: when it is still the right choice",
        paragraphs: [
          "Stay on ClickUp if your pain is delivery work: tasks, docs, goals, time estimates and dashboards. Its feature range is wide, and a five-person team on a lower plan pays little. It also suits teams with a person who enjoys configuring views. Be ready for two trade-offs: seat cost grows with every login, and CRM and HR are things you assemble, not plans you switch on.",
        ],
      },
      {
        heading: "Other options: Teamwork.com, ActiveCollab and Bitrix24",
        paragraphs: [
          "Teamwork.com’s guide lists its own Accelerate plan at US$24.99 per user per month billed annually, with a five-user minimum, and Free for up to five users. ActiveCollab’s guide positions its tool for agencies and lists a 14-day free trial but no prices. Both are project tools first, so CRM and HR still sit elsewhere.",
          "Bitrix24 is the closest match on shape: one price for a whole team with CRM included. Its pricing page, which we read on December 24, 2026 and did not re-read today, listed Standard at US$99 a month billed annually for 50 users and Professional at US$199 for 100 users, with HR management tools and employee hours tracking on Professional. Our [MyTaskly vs Bitrix24 page](/compare/bitrix24) sets the two side by side, and our [Bitrix24 alternatives guide](/blog/bitrix24-alternatives-small-agencies) covers it in depth.",
        ],
      },
      {
        heading: "MyTaskly: projects, CRM and HR on one person record",
        paragraphs: [
          "MyTaskly is a workspace with projects, CRM, chat and HR. Its [HR module](/hr) covers an employee directory, attendance with shifts, leave requests with manager approval and payroll records. Its [CRM](/crm) turns a lead into a deal on a pipeline in the same workspace. Plans are priced per workspace, not per person: Starter covers projects, timelines and chat, Team adds CRM, and Growth adds HR and resources. The [pricing page](/pricing) loads the live plans. The last figure we read was US$100 a month for Growth on December 18, 2026. We could not load the page on December 27, so confirm the current price before you decide.",
          "The limits matter more than the features. MyTaskly is not an ERP: it has no accounting, and inventory is not part of any public plan. It has no ClickUp-style depth in goals, docs or dashboards. We checked our own site code on December 27, 2026 for the plan contents above. The backend code was not available to this update, so features not described on the site were not checked.",
        ],
      },
      {
        heading: "How do you test a ClickUp alternative in one week?",
        paragraphs: [
          "Use real work, not sample data. Day one: add every person who has a login today, including clients and contractors, and note how each one is counted in the price. Day two: rebuild one live client project with tasks, assignees and due dates. Day three: add one real lead and move it to a deal. Day four: file and approve one leave request. Day five: export everything and open the file. Then ask each vendor, in writing, what the total is for your headcount at your renewal date.",
        ],
      },
      {
        heading: "How do you choose in three questions?",
        paragraphs: [
          "Is the gap delivery tooling, or sales and HR? If it is delivery, stay on ClickUp or try an agency project tool. If it is sales and HR, price a flat-price workspace.",
          "How many people need a login? Under about eight, per-seat pricing is usually fine. From about fifteen up, per-workspace pricing starts to win on the figures above.",
          "Do you need accounting or inventory in the same system? If yes, none of the options here covers it, and you should look at an ERP.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does ClickUp cost for a 20-person agency?",
        a: "Teamwork.com’s ClickUp guide, updated December 3, 2026, lists Unlimited at US$7 and Business at US$12 per user per month billed yearly, which is US$1,680 and US$2,880 a year for 20 seats. A newer lineup it lists puts Business at US$17. We could not read figures on ClickUp’s own page, so confirm before you buy.",
      },
      {
        q: "Is ClickUp changing its prices in 2027?",
        a: "ClickUp’s help article on pricing, read December 27, 2026, says price updates begin no earlier than January 2027 and take effect at your stated renewal, not mid-term. It gives no new figures. Check your renewal date, your seat count and the plan name on your current invoice.",
      },
      {
        q: "Does ClickUp have CRM and HR?",
        a: "The plan lists we read mention neither CRM nor HR. ClickUp’s own site shows CRM as something you build in ClickUp, and we found no leave or attendance module on its plan list. Confirm with ClickUp whether your needs, such as leave approval, fit what you can build.",
      },
      {
        q: "Does MyTaskly replace ClickUp?",
        a: "For most agency project work, yes: boards, timelines, assignees and chat are included, and CRM and HR come on higher plans. It lacks ClickUp’s depth in goals, docs and dashboards, has no accounting or inventory, and is not cheaper below roughly eight seats. Run a one-week trial on a live project before you move.",
      },
    ],
    disclosure:
      "We make MyTaskly, so we know it best and have listed what it does not do. ClickUp’s help articles were read on December 27, 2026; its pricing page showed no dollar figures or date, so the ClickUp prices above come from Teamwork.com’s guide, updated December 3, 2026, and may differ from what ClickUp charges you. Bitrix24 details come from its pricing page, read on December 24, 2026, and were not re-read today. MyTaskly’s plans were last read on December 18, 2026 and could not be re-read on December 27, and our backend code was not available for this update. Prices change and may differ by country, so confirm them with each vendor before you buy.",
    cta: true,
  },
  {
    slug: "monday-com-alternatives-small-agencies",
    title: "monday.com Alternatives for Small Agencies: Price 20 Seats Before You Switch",
    metaTitle: "monday.com Alternatives for Small Agencies (Prices Checked)",
    description:
      "Looking for a monday.com alternative with CRM and HR for a 5 to 60 person agency? Price 20 seats on monday.com, Bitrix24 and MyTaskly, with dates and limits.",
    date: "2026-12-24",
    kicker: "Compare",
    paragraphs: [
      "Your agency started on monday.com for boards and deadlines. Then the pipeline needed a CRM, and monday CRM turned out to have its own pricing. Leave requests are still in a shared spreadsheet, and someone has asked whether the same tool can track hours. Each question adds another subscription, and every one of them is billed per person.",
      "This guide is for owners and operations leads at software companies and agencies of 5 to 60 people. It prices a 20-person team on monday.com, sets it beside Bitrix24 and MyTaskly, and lists what each one does not do. We make MyTaskly, so we say plainly where it is the weaker choice.",
    ],
    sections: [
      {
        heading: "What is the best monday.com alternative for a small agency?",
        paragraphs: [
          "It depends on what is missing from monday.com for you. If you only need better time tracking and client budgets, an agency-focused project tool is the closer fix. If the gap is a sales pipeline and HR next to your projects, a flat-price workspace such as Bitrix24 or MyTaskly can cost less per year, because monday.com bills per seat. Price your real headcount first.",
        ],
      },
      {
        heading: "What do the top monday.com alternative guides leave out?",
        paragraphs: [
          "We read three pages that rank for this topic before writing. Teamwork.com’s guide (published September 18, 2026, updated December 9, 2026) reviews ten tools with prices and a decision matrix, but it ranks its own product first and says almost nothing on CRM and nothing on HR. Bitrix24’s guide (originally 2020, updated March 13, 2026) lists ten tools, labels its comparison table October 2025, names no author and ranks Bitrix24 first. Startups.co.uk’s page (2022, updated January 2024) is about CRM only, and its monday price differs between its table and its text.",
          "None of them prices a 20-person agency across projects, CRM and HR, and none says what happens to leave and attendance. That is the gap this guide fills. It is also written by a vendor, so every price carries a source link and a date you can check.",
        ],
      },
      {
        heading: "What does monday.com cost for 20 people?",
        paragraphs: [
          "monday.com’s [pricing guide](https://monday.com/blog/product/monday-com-pricing-which-plan-is-right-for-you/), which shows “Updated on Dec 11, 2026” and which we read on December 24, 2026, lists Basic at US$9, Standard at US$12 and Pro at US$19 per seat per month billed annually. Free covers two seats. Paid plans start at three seats and are sold in bundles of 3, 5, 10, 15 and higher, so your real bill can round up to the next bundle. Time tracking columns are listed on Pro. The page says monday CRM, monday dev and monday service have separate pricing and gives no CRM prices. It describes no HR feature. We read the pricing guide, not the interactive pricing page, so confirm the final figure there.",
        ],
        table: {
          head: ["Option", "Published price", "20 people, one year", "What the price covers"],
          rows: [
            ["monday.com Basic", "US$9 per seat per month, billed annually", "US$2,160", "Work management boards. CRM and HR are not part of this price"],
            ["monday.com Standard", "US$12 per seat per month, billed annually", "US$2,880", "More automation and views than Basic. CRM is priced separately"],
            ["monday.com Pro", "US$19 per seat per month, billed annually", "US$4,560", "Adds time tracking columns. CRM is priced separately"],
            ["Bitrix24 Standard", "US$99 per month billed annually (US$144 monthly), 50 users included", "US$1,188", "CRM, tasks and projects. HR tools are not listed on this plan"],
            ["Bitrix24 Professional", "US$199 per month billed annually (US$289 monthly), 100 users included", "US$2,388", "Adds HR management tools and employee hours tracking"],
            ["MyTaskly Growth", "US$100 per workspace per month, up to 30 members (last read December 18, 2026)", "US$1,200", "Projects, CRM, HR (attendance, shifts, leave, payroll records), chat and resources"],
          ],
        },
      },
      {
        heading: "Why do the totals differ so much?",
        paragraphs: [
          "monday.com bills per seat, so a 20-person team pays twenty times the seat price and a 30-person team pays thirty times. Bitrix24 and MyTaskly bill per workspace within a user limit, so those two teams can sit on the same price. That one difference explains most of the gap in the table.",
          "It is not the whole story. The monday.com figures above buy work management only. Add a CRM and an HR tool and you are comparing a stack with a single product. In our own savings calculator, BambooHR’s Core plan was listed at a flat US$250 a month for up to 25 employees when we checked on December 4, 2026, which is US$3,000 a year before payroll. See the [savings calculator](/savings) to test your own headcount, and our [Bitrix24 alternatives guide](/blog/bitrix24-alternatives-small-agencies) for the other flat-price option.",
        ],
      },
      {
        heading: "monday.com: when it is still the right choice",
        paragraphs: [
          "Stay on monday.com if your problem is boards, automations and reporting, and your sales and HR needs are already handled well elsewhere. Its template and integration range is wide, and a five-person team on Basic pays little. It is also the better fit when time tracking is the missing piece and you are willing to move up to Pro.",
          "Be ready for one trade-off. Every extra person, including part-timers and contractors who only need to see a board, is a seat. If the agency grows from 20 to 30, the bill grows by half.",
        ],
      },
      {
        heading: "Bitrix24: flat price, HR only on a higher plan",
        paragraphs: [
          "Per [Bitrix24’s pricing page](https://www.bitrix24.com/prices/), read on December 24, 2026, Standard is US$99 a month billed annually with 50 users included, and Professional is US$199 a month billed annually with 100 users. HR management tools and employee hours tracking are listed on Professional. The page does not name leave or attendance. The copy we read said prices were as of November 2026 and gave no retrieval date, so we cannot say how fresh it was. Ask Bitrix24 what the HR tools cover before you rely on them.",
          "Bitrix24 is the closest match on shape: one price for a whole team, with CRM included. The difference to check is where HR starts, and whether a suite with telephony, websites and marketing tools feels like too much for a 10-person team. Our [MyTaskly vs Bitrix24 page](/compare/bitrix24) sets the two side by side.",
        ],
      },
      {
        heading: "MyTaskly: projects, CRM and HR on one person record",
        paragraphs: [
          "MyTaskly is a workspace with projects, CRM, chat and HR. Its [HR module](/hr) covers an employee directory with departments and teams, attendance with branches and shifts, leave requests with manager approval and payroll batches. Its [CRM](/crm) turns a lead into a deal and a deal into planned delivery on a board in the same workspace. Plans are priced per workspace, not per person. CRM starts on the Team plan and HR on Growth, which is the plan in the table above. The [pricing page](/pricing) loads the live plans. The last figures we read were on December 18, 2026. We could not load the page on December 24, so confirm the current price before you decide.",
          "The limits matter more than the features. MyTaskly is not an ERP: it has no accounting, and inventory is not part of any public plan. A won deal does not create a project by itself, so you create the project in the same workspace and assign the same people. Email sequences in the CRM are listed as coming soon. We checked our own site content and code on December 24, 2026 for these statements. The backend code was not available for this update, so features not described on the site were not checked.",
          "MyTaskly will also not be the cheapest for every team. A five-person team on monday.com Basic pays US$540 a year at the listed US$9 a seat, which can be less than a workspace plan. Where the price flips depends on how many seats you need and whether you need HR and CRM at all.",
        ],
      },
      {
        heading: "How do you test a monday.com alternative in one week?",
        paragraphs: [
          "Use real work, not sample data. Day one: add every person, including part-timers and contractors, and note how each one is counted in the price. Day two: rebuild one live client project with tasks, assignees and due dates. Day three: add one real lead and move it to a deal. Day four: file and approve a leave request, and record attendance for one day. Day five: export everything and open the file. Then ask each vendor, in writing, what the total is for your headcount.",
        ],
      },
      {
        heading: "How do you choose in three questions?",
        paragraphs: [
          "Is the gap boards and reporting, or sales and HR? If it is boards and reporting, stay on monday.com or try an agency project tool. If it is sales and HR, price a flat-price workspace.",
          "How many people need a login? Under about eight, per-seat pricing is usually fine. From fifteen up, per-workspace pricing starts to win, and you should compare it on your real headcount.",
          "Do you need accounting or inventory in the same system? If yes, none of the three options here covers it fully, and you should look at an ERP.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does monday.com cost for a 20-person agency?",
        a: "monday.com’s pricing guide, updated December 11, 2026, lists Basic at US$9, Standard at US$12 and Pro at US$19 per seat per month billed annually. For 20 seats that is US$2,160, US$2,880 or US$4,560 a year, before bundle rounding. monday CRM is priced separately and the page lists no HR feature.",
      },
      {
        q: "Is there a monday.com alternative with CRM and HR in one price?",
        a: "Yes, with different depth. Bitrix24 includes CRM on its flat-price plans and lists HR tools and hours tracking from Professional at US$199 a month billed annually. MyTaskly includes CRM from its Team plan and HR from Growth. Test each with a real lead and a real leave request before you commit.",
      },
      {
        q: "Does monday.com have time tracking?",
        a: "Its pricing guide lists time tracking columns on the Pro plan at US$19 per seat per month billed annually, not on Basic or Standard. Confirm on the interactive pricing page whether your needs, such as timesheets or client budgets, fit what that column offers before you upgrade.",
      },
      {
        q: "Does MyTaskly replace monday.com?",
        a: "For most agency project work, yes: boards, timelines, assignees and chat are included. It does not match monday.com’s template and integration range, it has no accounting or inventory, and a won deal does not create a project automatically. Run a one-week trial on a live project before you move.",
      },
    ],
    disclosure:
      "We make MyTaskly, so we know it best and have listed what it does not do. monday.com details come from its public pricing guide, updated December 11, 2026 and read on December 24, 2026; we did not read its interactive pricing page. Bitrix24 details come from its public pricing page, read on December 24, 2026, which gave no retrieval date. BambooHR’s price comes from our savings calculator, checked December 4, 2026. MyTaskly’s plans were last read on December 18, 2026 and could not be re-read on December 24, and our backend code was not available for this update. Prices change and may differ by country, so confirm them with each vendor before you buy.",
    cta: true,
  },
  {
    slug: "odoo-alternatives-small-agencies",
    title: "Odoo Alternatives for Small Agencies: Price a 20-Person Team Before You Choose",
    metaTitle: "Odoo Alternatives for Small Agencies (Prices Checked)",
    description:
      "Looking for an Odoo alternative for a 5 to 60 person agency? Compare Odoo, Bitrix24 and MyTaskly on a 20-person team with dated prices, plus what each one leaves out.",
    date: "2026-12-22",
    kicker: "Compare",
    paragraphs: [
      "You asked Odoo for a quote because it does projects, CRM and HR in one system. Then the questions started: which apps do we switch on, who sets them up, and does every person on the team count as a paid user? For a 20-person agency that is a lot of decisions before anyone logs a single hour.",
      "This guide is for owners and operations leads at software companies and agencies of 5 to 60 people. It prices Odoo for a 20-person team, sets it beside Bitrix24 and MyTaskly, and lists what each option does not do. We make MyTaskly, so we say plainly where it is the weaker choice.",
    ],
    sections: [
      {
        heading: "What is the best Odoo alternative for a small agency?",
        paragraphs: [
          "It depends on what you need to replace. If you want a full ERP with accounting and inventory, Odoo itself, or a larger ERP, is the honest answer. If you mainly need projects, a sales pipeline and HR in one place for a team under 60, a flat-price workspace such as Bitrix24 or MyTaskly can cost far less per year. Price your real headcount before you decide, because Odoo charges per user and the other two do not.",
        ],
      },
      {
        heading: "What do the top Odoo alternative guides leave out?",
        paragraphs: [
          "We read four pages that rank for this topic before writing. ClickUp’s “10 Best Odoo Alternatives” (published June 2025, modified November 2026) lists ten tools, mostly ERPs and accounting products such as NetSuite, SAP Business One and Sage 100, and has no section for small agencies or attendance. Bitrix24’s guide (March 2026, updated June 2026) lists 15 alternatives with Bitrix24 first and has no table. Bonsai’s page (2025) lists ten and gives no prices. Agiled’s page (March 2026, updated April 2026) is the most useful, with a 10-user and 30-user cost table, but it is written by a vendor that ranks itself first.",
          "None of them prices a small agency team on Odoo’s current per-user plans, and none compares leave and attendance. That is the gap this guide fills. It does not repeat the ERP lists, and it is also written by a vendor, so every price below has a source link and a date you can check.",
        ],
      },
      {
        heading: "What does Odoo cost for 20 people?",
        paragraphs: [
          "Odoo’s [pricing page](https://www.odoo.com/pricing) lists three plans in US dollars per user per month. One App Free is US$0 for one app with unlimited users. Standard is listed at US$31.10 and US$38.90 and includes all apps. Custom is listed at US$61.00 and US$76.20 and adds multi-company, Odoo Studio, an external API and your choice of hosting. A Light User is listed at US$8.90. The page shows two figures for each plan and does not say which is annual billing and which is monthly, and it shows US$24.90 for Standard in what looks like a first-year discount for initial users. We read this through a stored copy of the page whose retrieval date we cannot confirm, so treat these as a range and ask Odoo which basis applies to you.",
          "Support is by email, Monday to Friday. Implementation services and maintenance of custom code are not included, so a setup partner or your own time is an extra cost that no pricing page shows.",
        ],
        table: {
          head: ["Option", "Published price", "20 people, one year", "What the price covers"],
          rows: [
            ["Odoo One App Free", "US$0, one app, unlimited users", "US$0", "One app only. Projects, CRM and HR together need a paid plan"],
            ["Odoo Standard, lower listed figure", "US$31.10 per user per month", "US$7,464", "All apps, Odoo Online hosting, email support"],
            ["Odoo Standard, higher listed figure", "US$38.90 per user per month", "US$9,336", "Same plan. The page does not say which figure is annual"],
            ["Bitrix24 Standard", "US$99 per month billed annually (US$144 monthly), up to 50 users", "US$1,188 billed annually", "CRM, unlimited projects, invoices. HR tools are not listed on this plan"],
            ["Bitrix24 Professional", "US$199 per month billed annually (US$289 monthly), up to 100 users", "US$2,388 billed annually", "Adds HR management tools and employee hours tracking"],
            ["MyTaskly Growth", "US$100 per workspace per month, up to 30 members (read December 18, 2026)", "US$1,200", "Projects, CRM, HR (attendance, shifts, leave, payroll records), chat and resources"],
          ],
        },
      },
      {
        heading: "Why do the totals differ so much?",
        paragraphs: [
          "Odoo bills per person, so a 20-person team pays twenty times the user price. Bitrix24 and MyTaskly bill per workspace within a user limit, so a 20-person team and a 30-person team can sit on the same price. That one difference is most of the gap in the table.",
          "It is not the whole story. Odoo is an ERP with accounting, inventory and manufacturing, and you are paying for that breadth even if you only open three apps. If you will use it, the price is fair. If you will not, you are paying for a system built for a bigger problem than yours. For the Bitrix24 side of this decision see our [Bitrix24 alternatives guide](/blog/bitrix24-alternatives-small-agencies), and for the Zoho side our [Zoho One guide](/blog/zoho-one-alternatives).",
        ],
      },
      {
        heading: "Odoo: when it is still the right choice",
        paragraphs: [
          "Choose Odoo if you need accounting, invoicing or inventory in the same system, if you run more than one company entity (that needs Custom), or if you have a partner or developer who will configure it for you. The free One App plan is also a real option if one app, with unlimited users, solves your problem.",
          "Be ready for the setup effort. The vendor guides we read describe Odoo as complex to implement and customise, and its pricing page lists implementation as a separate service. We did not install or test Odoo for this guide, so we make no claim about how its apps behave in use.",
        ],
      },
      {
        heading: "Bitrix24: flat price, HR only on a higher plan",
        paragraphs: [
          "Per [Bitrix24’s pricing page](https://www.bitrix24.com/prices/), read on December 22, 2026, Standard is US$99 a month billed annually for up to 50 users, with CRM, unlimited projects and boards. HR management tools and employee hours tracking appear from Professional at US$199 a month billed annually. The page does not mention leave management or attendance by name, so ask what the HR tools cover before you rely on them.",
          "That makes Bitrix24 a close match on shape: one price for a whole team. The difference to check is where the HR features start, and how large the product feels to a 10-person team.",
        ],
      },
      {
        heading: "MyTaskly: HR, CRM and projects on one person record",
        paragraphs: [
          "MyTaskly is a workspace with projects, CRM, chat and HR. Its [HR module](/hr) covers an employee directory with departments and teams, attendance with branches and shifts, leave requests with manager approval and payroll batches. The employee record is the same one projects use for assignees. Plans are priced per workspace, not per person, and the [pricing page](/pricing) loads the live plans. The last figures we read were on December 18, 2026: Growth at US$100 a month for up to 30 members, with HR on that plan. We could not re-read the page on December 22, so confirm it before you decide.",
          "The limits matter more than the features. MyTaskly is not an ERP: it has no accounting, and inventory is not part of any public plan. HR is built for small and mid-size teams, not enterprise HR departments. Email sequences in the CRM are still listed as coming soon, and a won deal does not create a project by itself yet. We could not check our backend code for this run, so these statements come from our own site content and our December 18 check. Confirm anything that decides your purchase on a trial.",
          "MyTaskly will also not be the cheapest for every team. If you only need one app, Odoo’s free plan or a single-purpose tool costs less. See the [savings calculator](/savings) for how the sums change with team size.",
        ],
      },
      {
        heading: "How do you test an Odoo alternative in one week?",
        paragraphs: [
          "Use real work, not sample data. Day one: add every person, including part-timers and contractors, and note how each one is counted for the price. Day two: create one live client project with tasks and assignees. Day three: add one real lead and move it to a deal. Day four: file and approve a leave request, and record attendance for one day. Day five: export everything and open the file. Ask each vendor, in writing, what the total is for your headcount including setup.",
        ],
      },
      {
        heading: "How do you choose in three questions?",
        paragraphs: [
          "Do you need accounting, invoicing or inventory in the same system? If yes, start with Odoo and price a setup partner.",
          "Is your team under 30 people and do you mainly need projects, a pipeline and HR? Then a flat-price workspace is worth a trial, and you should compare where HR starts on each plan.",
          "Who will set it up? If nobody on your team has the time, count that cost first, because it decides which option is cheap in practice.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does Odoo cost for a small agency?",
        a: "Odoo’s pricing page lists Standard at US$31.10 and US$38.90 per user per month, so 20 users come to about US$7,464 to US$9,336 a year before tax, setup and add-ons. The page does not label which figure is annual billing, so confirm the basis with Odoo before you budget.",
      },
      {
        q: "Is Odoo’s free plan enough for an agency?",
        a: "Only if one app solves your problem. The One App Free plan allows one app with unlimited users. An agency that wants projects, CRM and HR together needs a paid plan, because the free plan covers a single app only.",
      },
      {
        q: "Is there an Odoo alternative with HR and leave management?",
        a: "Yes, but the HR depth varies. Bitrix24 lists HR management tools and employee hours tracking from its Professional plan, without naming leave or attendance. MyTaskly includes attendance, shifts, leave requests and payroll records on its Growth plan. Test each with a real leave request before you commit.",
      },
      {
        q: "Does MyTaskly replace Odoo?",
        a: "Only for part of it. MyTaskly covers projects, CRM, chat and HR for small and mid-size teams. It does not do accounting or inventory, which Odoo does, so a company that needs those should keep an ERP or pair MyTaskly with a separate accounting tool.",
      },
    ],
    disclosure:
      "We make MyTaskly, so we know it best and have listed what it does not do. Bitrix24 details come from its public pricing page, read on December 22, 2026. Odoo details come from its public pricing page through a stored copy whose retrieval date we could not confirm, and the page does not label annual or monthly billing. MyTaskly’s plans were last read on December 18, 2026 and could not be re-read on December 22, and our backend code was not available for this update. Prices change and may differ by country, so confirm them with each vendor before you buy.",
    cta: true,
  },
  {
    slug: "leave-and-attendance-software-small-software-companies",
    title: "Leave and Attendance Software for Small Software Companies: What to Check Before You Pay",
    metaTitle: "Leave and Attendance Software for Small Software Companies",
    description:
      "Choosing leave and attendance software for a small software company? Compare Leaveboard, Timetastic, CharlieHR, Sage HR, BambooHR and MyTaskly on a 20-person team, with dated prices and limits.",
    date: "2026-12-20",
    kicker: "Compare",
    paragraphs: [
      "A sprint is planned on Monday. On Thursday you find that two of the four developers on it have approved leave next week, and the leave sits in a tool the delivery lead never opens. Nobody did anything wrong. The leave tool did its job. It just does not know your projects exist.",
      "This guide is for owners, delivery leads and operations managers at software companies and agencies of 5 to 60 people. It helps you choose between a standalone leave tool, a leave tool with a timesheet add-on, and an HR module inside a project workspace. We compare Leaveboard, Timetastic, CharlieHR, Sage HR, BambooHR and MyTaskly on a 20-person team. We make MyTaskly.",
    ],
    sections: [
      {
        heading: "What is the best leave and attendance software for a small software company?",
        paragraphs: [
          "If you only need leave requests and balances, a standalone tool is usually the cheapest route: Leaveboard lists a free plan for up to 9 employees and US$1.35 per employee per month after that. If you also need attendance, shifts or timesheets, compare Sage HR and BambooHR add-ons or an HR module such as MyTaskly’s. If your delivery lead needs to see leave while assigning work, check how each option shares data with your project tool before you buy.",
          "On the prices we read, leave alone runs from about US$324 a year for 20 people on Leaveboard PRO to £1,296 a year (before VAT) on CharlieHR. Adding attendance raises the bill: for example US$1,320 a year on Timetastic’s Rota and Time Clock plan and £2,400 on Sage HR with Timesheets and Shift scheduling. The table below shows each figure and its date.",
        ],
      },
      {
        heading: "What is the difference between leave management and attendance software?",
        paragraphs: [
          "Leave management records time off: requests, approvals, balances and an absence calendar. Attendance software records who actually worked and when: clock-in and clock-out, shifts, breaks and overtime. Many vendors sell the first as the base product and the second as an add-on or a higher plan, so a search for “leave and attendance software” often lands on tools that only do one half.",
          "You can see this in the prices we read. Timetastic’s Business and Pro plans cover leave and absence only, and clock-in, timesheets and overtime tracking sit on its Rota and Time Clock plan. Sage HR charges £2.50 per employee per month for Timesheets and another £2.50 for Shift scheduling on top of its £5.00 core. BambooHR lists time off in every plan and sells time and attendance as a separate add-on with no published price. A team that bills clients by the hour, or runs a support rota, usually needs both halves. A team on flexible hours that only needs to know who is away can stop at leave.",
        ],
      },
      {
        heading: "What does a software company need that a generic leave tool skips?",
        paragraphs: [
          "Three of the leave guides we read before writing this are written for general small businesses. Fit Small Business (updated December 16, 2024) reviews six tools and says nothing about client projects or billable utilisation. Programming Insider (published November 4, 2026) covers seven tools and lists integrations with Slack, Microsoft Teams, Google Workspace and Xero, with no engineering tools. Capterra’s small-business category is a ranked product list with no buying guide. None of the three speaks to a team that plans two-week sprints.",
          "So the buying questions for a software company are different. Use the list below on a trial, with real people, not sample data.",
        ],
        table: {
          head: ["Check", "Why it matters for a software team", "What to ask the vendor"],
          rows: [
            ["Can the person who plans sprints see approved leave?", "Capacity is wrong if leave lives in another tool", "Is there a shared calendar, an export, or a direct link to projects?"],
            ["Does the tool warn when work is assigned to someone on leave?", "This is the Thursday surprise", "Show it, do not describe it"],
            ["Are contractors and part-timers supported?", "Many small teams mix them", "Can a person have a different allowance, and can they be excluded from payroll records?"],
            ["How are public holidays handled for staff in different countries?", "Distributed teams share a sprint, not a holiday calendar", "Per-person or per-location calendars, and who maintains them"],
            ["Is attendance in the base price?", "Attendance and timesheets are often add-ons", "Get the add-on price in writing"],
            ["What happens to records when you leave?", "Leave history can matter for disputes", "Export format and whether it is included on your plan"],
          ],
        },
      },
      {
        heading: "What do the options cost for a 20-person team?",
        paragraphs: [
          "These are published list prices, before tax. Vendors quote in different currencies and on different bases, so the table keeps each one in its own currency. We read BambooHR and Sage HR on December 29, 2026, and Timetastic and CharlieHR on the same day through stored copies of their pricing pages. Leaveboard was read on December 20, 2026 and could not be re-read on December 29. MyTaskly’s figure is from our own pricing page as we read it on December 18, 2026; our own site could not be reached on December 29, so confirm it on the page before you decide.",
        ],
        table: {
          head: ["Option", "Published price", "20 people, one year", "What the price covers"],
          rows: [
            ["Leaveboard Free", "US$0, up to 9 employees", "Not available at 20", "Time off, leave policies, absence calendar"],
            ["Leaveboard PRO", "US$1.35 per employee per month, billed monthly", "US$324", "Adds advanced leave policies and priority support. The page lists no attendance feature"],
            ["Timetastic Business", "US$1.50 per user per month", "US$360", "Leave and absence only. 30-day free trial, no card needed"],
            ["Timetastic Pro", "US$2.50 per user per month", "US$600", "Adds reporting and insights. Still no clock-in or timesheets"],
            ["Timetastic Rota and Time Clock", "US$5.50 per user per month on the plan table; the page’s FAQ says £4", "US$1,320 at the plan table price", "Adds rotas, clock-in and out, break and overtime tracking, timesheets and payroll export. The page does not explain the two figures"],
            ["CharlieHR (core HR)", "£108 per month for a team of 15 to 29, before UK VAT", "£1,296 before VAT", "Leave management is in every plan. The page does not mention attendance or timesheets. 7-day free trial"],
            ["Sage HR Core", "£5.00 per employee per month", "£1,200", "Core HR and leave management"],
            ["Sage HR Core plus Timesheets", "£7.50 per employee per month", "£1,800", "Adds the Timesheets add-on at £2.50"],
            ["Sage HR Core plus Timesheets and Shift scheduling", "£10.00 per employee per month", "£2,400", "Adds Shift scheduling at £2.50"],
            ["BambooHR", "Flat rate from US$250 a month for 25 employees or fewer", "US$3,000 at the starting rate", "Time off is in every plan. Time and attendance is a separate add-on with no price on the page"],
            ["MyTaskly Growth", "US$100 per workspace per month, up to 30 members", "US$1,200 at the monthly price", "HR (attendance, shifts, leave, payroll records) plus projects, CRM and chat"],
          ],
        },
      },
      {
        heading: "Leaveboard: cheapest for leave alone",
        paragraphs: [
          "The [Leaveboard pricing page](https://leaveboard.com/pricing/) lists a free plan for up to 9 employees and PRO at US$1.35 per employee per month, with a 14-day trial. It says yearly billing saves 17% but does not show the yearly figure. Enterprise, for companies above 81 employees, has no published price.",
          "The plan lists we read do not include attendance tracking. If clocking in and shifts matter to you, ask Leaveboard directly before you assume it is covered. For a 20-person team that only needs requests, approvals and an absence calendar, it is hard to beat on price, and MyTaskly will not be cheaper.",
        ],
      },
      {
        heading: "Sage HR: leave first, other modules as add-ons",
        paragraphs: [
          "Sage’s [leave management page](https://www.sage.com/en-gb/sage-business-cloud/hr/features/leave-management/) lists unlimited custom time off policies, employee self-service on web and mobile, custom approval flows that can be actioned from email, the mobile app or Slack, a shared company calendar and automated reports that can go to payroll. Core HR with leave management is £5.00 per employee per month, Timesheets £2.50 and Shift scheduling £2.50, with a 30-day trial and no payment details needed for it. We re-read these prices on December 29, 2026 and found no change.",
          "The page describes Timesheets as a way for employees to track overtime. It does not describe project-level time. A software company that bills by project should check whether that is enough.",
        ],
      },
      {
        heading: "Timetastic: leave-only plans, attendance on a separate plan",
        paragraphs: [
          "Timetastic’s [pricing page](https://www.timetastic.co.uk/pricing) lists Business at US$1.50 per user per month for leave and absence, Pro at US$2.50 with reporting and insights, and Rota and Time Clock at US$5.50 with rotas, clock-in and out, break and overtime tracking, timesheet management and payroll data export. Every plan has a 30-day free trial with no card needed, and Business lists unlimited users and departments. The page’s FAQ gives the Rota and Time Clock price as £4 per user per month, which conflicts with the plan table, so ask Timetastic which applies to you.",
          "Timetastic’s own [guide to leave systems for small businesses](https://timetastic.co.uk/blog/leave-management-system-small-business), last updated August 19, 2026, recommends Timetastic and says nothing about software teams or capacity planning. The page lists no way to see leave next to project assignments, so test that on a trial.",
        ],
      },
      {
        heading: "CharlieHR: priced by team size, leave in every plan",
        paragraphs: [
          "CharlieHR’s [pricing page](https://charliehr.com/pricing) prices core HR by team-size band, excluding UK VAT: £47 a month for 5 to 9 people, £108 for 15 to 29 and £185 for 30 to 49. A 20-person team sits in the £108 band, and the page says your price changes on the next invoice if your band changes. Leave management is listed in every plan. The page does not mention attendance or timesheets, so we cannot say whether they are included. The trial is 7 days with no card.",
          "A team that grows from 14 to 15 people moves from £47 to £108 a month on this page, so price your headcount in six months, not only today.",
        ],
      },
      {
        heading: "BambooHR: flat rate for small teams, attendance as an add-on",
        paragraphs: [
          "The [BambooHR pricing page](https://www.bamboohr.com/pricing-international/), read on December 29, 2026, says plans start at US$10 per employee per month, and that companies with 25 or fewer employees pay a flat monthly rate starting at US$250. It also says no annual contract is required. Time off is in every plan. Time and attendance is a separate add-on that lists a time clock, shift scheduling, breaks, project tracking with billable hours, timesheets with approval and overtime calculation. The page publishes no price for it, so request one.",
          "For a team of 20 the flat rate starts well above a per-seat leave tool. What you get for it is a broader HR system. Whether you need that is the real question.",
        ],
      },
      {
        heading: "MyTaskly: HR on the same record as your projects",
        paragraphs: [
          "MyTaskly’s [HR module](/hr) covers an employee directory with departments and teams, attendance with branches and shift schedules, leave requests with manager approval, payroll batches, and reporting managers captured when someone is invited. The employee record is the same one projects use for assignees, so leave is visible when you plan. HR sits on the Growth plan next to projects, CRM, chat and resources, so you pay for the workspace, not per employee. See our [pricing page](/pricing) for the current plans.",
          "Be clear about the limits. HR is built for small and mid-size teams, not enterprise HR departments with custom approval chains. If you need country-specific tax filing handled in software, confirm payroll on a setup call first. We have not verified per-country public holiday calendars or leave rules, so check that on a trial if your team spans countries. CRM email sequences are still coming soon.",
          "One gap matters for the Thursday surprise above. As of our last code check on December 18, 2026, assigning a task in MyTaskly does not warn you when the person is on approved leave. Our backend code was not available for this update, so we have not re-checked it since. Leave and tasks share one people directory, so you can see it, but the check is still yours to make.",
          "MyTaskly is also not the cheapest. If you only need leave, a standalone tool costs less. It makes sense when you also need projects, CRM and chat and would otherwise pay for them separately. Our [Jira alternative guide](/blog/jira-alternative-with-crm-and-hr) and [savings calculator](/savings) show that sum.",
        ],
      },
      {
        heading: "Who should not use a project workspace for leave and attendance?",
        paragraphs: [
          "If you have fewer than ten people and no shifts, a free or low-cost leave-only tool is enough, and a workspace plan is money you do not need to spend. If you need country-specific statutory leave rules or tax filing handled in software, start with a dedicated HR vendor in your country and confirm coverage in writing. If your team does not plan work in a shared tool today, a better leave tool will not fix the planning problem.",
        ],
      },
      {
        heading: "How do you test leave and attendance software in one week?",
        paragraphs: [
          "Use your real team and one live project. Day one: add everyone, set allowances, and add one contractor if you have them. Day two: file three real leave requests, one of them across a public holiday, and approve them from a phone. Day three: assign a task to someone who is on approved leave and note what the tool says. Day four: have two people record attendance for a day, and ask whoever runs payroll to pull the report. Day five: try to export everything and open the file.",
          "Decide with that list, not with the feature page. Ask each vendor what moves in and out, and in which format, before you set a cancel date on whatever you use now. If you move HR into a project workspace, [set a reporting manager when you invite people](/learn/invite-with-a-reporting-manager) so approvals have a route from day one.",
        ],
      },
      {
        heading: "How do you choose in three questions?",
        paragraphs: [
          "Do you only need leave? Then start with a leave-only tool and price your real headcount against the per-seat and free-plan limits.",
          "Do you also need attendance, shifts or timesheets? Get the add-on prices in writing for Sage HR and BambooHR, and compare them with an HR module that is already in your project workspace.",
          "Does the person planning sprints need to see leave in the same place? If yes, test that exact moment on every trial. It is the one thing a generic leave guide will not tell you to check.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is the difference between leave management and attendance software?",
        a: "Leave management handles requests, approvals, balances and an absence calendar. Attendance software records clock-in and clock-out, shifts, breaks and overtime. Vendors often sell attendance as an add-on or a higher plan, as Timetastic, Sage HR and BambooHR do on the pages we read on December 29, 2026.",
      },
      {
        q: "Is there free leave and attendance software for a small software company?",
        a: "Partly. Leaveboard lists a free plan for up to 9 employees with time off tracking, leave policies and an absence calendar, but its plan lists we read do not include attendance. MyTaskly’s Free plan covers up to 3 members and does not include HR, which starts on Growth.",
      },
      {
        q: "Do I need attendance tracking or only leave management?",
        a: "Leave management records time off and balances. Attendance records who worked when, and usually matters for shifts, overtime or payroll. A team that works flexibly and bills by project may only need leave, while a team with shifts or support rotas usually needs both.",
      },
      {
        q: "How much does leave software cost for 20 employees?",
        a: "On the prices we read between December 20 and 29, 2026: about US$324 a year on Leaveboard PRO billed monthly, US$360 on Timetastic Business, £1,296 before VAT on CharlieHR, £1,200 on Sage HR Core, and from US$3,000 on BambooHR at its flat starting rate. Those are leave-focused prices. Attendance add-ons, tax and currency change them, so confirm each figure with the vendor.",
      },
      {
        q: "Can leave software warn me when I assign work to someone on leave?",
        a: "Some do, many do not, and it is rarely on the feature page. Ask the vendor to show it. In MyTaskly, as of our December 18, 2026 code check, assigning a task does not warn you about approved leave, although leave is visible on the shared employee record.",
      },
    ],
    disclosure:
      "We make MyTaskly, so we know it best, and we have listed what it does not do. Leaveboard details come from its public pricing page, read on December 20, 2026. BambooHR and Sage HR were re-read on December 29, 2026, and Timetastic and CharlieHR were read the same day through stored copies of their pricing pages. Sage HR and CharlieHR prices are in pounds as shown on their UK pages. MyTaskly’s plans were last read on December 18, 2026; our own site could not be reached on December 29, and our backend code was not available for this update. This post was refreshed on December 29, 2026. Prices and plans change and may differ by country, so confirm them with each vendor before you buy.",
    cta: true,
  },
  {
    slug: "jira-alternative-with-crm-and-hr",
    title: "Jira Alternative With CRM and HR: When Agencies Should Switch",
    metaTitle: "Jira Alternative With CRM and HR for Agencies",
    description:
      "Looking for a Jira alternative with CRM and HR? Compare keeping Jira, Bitrix24, Zoho One and MyTaskly for a 20-person agency, with limits of each.",
    date: "2026-12-18",
    kicker: "Compare",
    paragraphs: [
      "Picture a common week. A deal closes on Tuesday. On Wednesday someone retypes the client into Jira, plans the first sprint, and puts a developer on it who is on leave next week. Jira did its job. The leave sat in a spreadsheet and the deal sat in another tool, and Jira was never told.",
      "This guide is for owners and delivery leads at agencies and software houses of 5 to 60 people. It helps you decide whether to replace Jira with one tool that also covers sales and HR, or keep it and fix the gap another way. We compare Jira itself, Bitrix24, Zoho One and MyTaskly. We make MyTaskly.",
    ],
    sections: [
      {
        heading: "What is the best Jira alternative with CRM and HR?",
        paragraphs: [
          "For an agency that runs client work on boards and wants sales, leave and attendance beside them, look at Bitrix24, Zoho One or MyTaskly. Bitrix24 and Zoho One are broad suites. MyTaskly is narrow. If your engineers depend on custom Jira workflows or developer-tool integrations, keep Jira.",
        ],
      },
      {
        heading: "Should you replace Jira at all?",
        paragraphs: [
          "Often the problem is not Jira. It is that three other things live outside it. Before you compare tools, open your Jira project settings with a lead developer and answer the questions below.",
          "If any answer in the first three rows is yes, keep Jira for engineering and solve CRM and HR separately, at least for now. If all three are no, a replacement is worth a trial.",
        ],
        table: {
          head: ["Check", "If yes", "If no"],
          rows: [
            ["Do your boards rely on custom statuses, rules or required fields that block work?", "Keep Jira, or test those exact rules before moving", "Simple boards move easily"],
            ["Does code activity need to update tickets through an integration?", "Keep Jira for engineering", "One less thing to rebuild"],
            ["Does a client contract require Jira, or does the client work in your Jira?", "Keep Jira for that client", "You choose the tool"],
            ["Do account managers or HR avoid opening Jira?", "A shared workspace may help", "The gap may be smaller than it feels"],
            ["Has anyone been assigned work while on approved leave this quarter?", "Projects and leave need to share a record", "A calendar feed may be enough"],
          ],
        },
      },
      {
        heading: "What does Jira cost, and what is missing for an agency?",
        paragraphs: [
          "Atlassian’s [Jira pricing page](https://www.atlassian.com/en/software/jira/pricing) showed Free at US$0 for up to 10 users, Standard at US$8.48 and Premium at US$15.56 per user per month, with Enterprise quoted by sales. The page text we read does not say what team size those per-user figures apply to, so do not multiply them by your headcount. It also says annual subscriptions are charged at the user tier closest to your count and can save up to 17%. Get your own number from Atlassian’s calculator. We read it on December 16, 2026 (UTC).",
          "Jira Free already lists backlog, board, timeline and calendar views. If you have 10 people or fewer and only need delivery tracking, switching to save money makes little sense. Atlassian’s [plan guide](https://support.atlassian.com/jira-cloud-administration/docs/explore-jira-cloud-plans/) says permissions, roles and audit logs are limited on Free.",
          "What an agency adds around it is a sales pipeline, a leave and attendance record, and team chat. So compare the whole bill: your Jira quote plus your CRM, HR and chat invoices, against one suite.",
        ],
      },
      {
        heading: "How do the options compare for a 20-person agency?",
        paragraphs: [
          "Licence list prices in US dollars, before tax, setup and migration. Bitrix24’s page was read on December 17, 2026, MyTaskly’s on December 18, 2026, and the Jira and Zoho One pages on December 16, 2026 (UTC).",
        ],
        table: {
          head: ["Option", "Published price", "20 people", "Main reason to pass"],
          rows: [
            ["Keep Jira Standard", "US$8.48 per user per month", "Get a quote from Atlassian’s calculator", "CRM and HR still live elsewhere"],
            ["Bitrix24 Standard", "US$99 a month for up to 50 users, billed yearly", "US$1,188 a year", "HR management tools are not listed until Professional"],
            ["Bitrix24 Professional", "US$199 a month for up to 100 users, billed yearly", "US$2,388 a year", "A large toolset to set up"],
            ["Zoho One, all employees", "US$37 per employee per month, annual licensing, first year only", "US$8,880 in year one", "Every employee on payroll must be licensed"],
            ["MyTaskly Growth", "US$100 per workspace per month, up to 30 members", "US$1,200 a year at the monthly price", "Not built for deep engineering workflows"],
          ],
        },
      },
      {
        heading: "Bitrix24: one price for the organisation",
        paragraphs: [
          "The [Bitrix24 pricing page](https://www.bitrix24.com/prices/) lists tasks with Kanban and Gantt and a basic CRM from the Free plan, which covers 1 to 2 users. Unlimited projects start on Standard. HR management tools and employee hours tracking are first listed on Professional.",
          "That makes the choice simple to test. If you only need delivery and sales, price Standard at US$99 a month billed yearly (US$144 billed monthly). If you want HR in the same place, price Professional at US$199 (US$289 monthly). Our [Bitrix24 alternatives guide](/blog/bitrix24-alternatives-small-agencies) looks at it in more detail.",
        ],
      },
      {
        heading: "Zoho One: the broad suite",
        paragraphs: [
          "Zoho One is a suite that Zoho describes as 50+ apps, far more than this comparison needs. Its Standard edition showed US$37 per employee per month if you license everyone, or US$90 per user per month if you license only some. Zoho’s page describes these as per user per month with annual licensing. The US$37 figure was labelled first year only, and Zoho says the prices do not include VAT.",
          "For an agency where only the sales team needs most of the suite, run the headcount sum before you commit. We show it in the [Zoho One alternatives guide](/blog/zoho-one-alternatives). Source: [Zoho One pricing](https://www.zoho.com/one/pricing/).",
        ],
      },
      {
        heading: "MyTaskly: projects, CRM, HR and chat in one workspace",
        paragraphs: [
          "MyTaskly has [projects](/projects) with board, list, calendar and timeline views, a [CRM](/crm) for leads, contacts, companies and deals, [HR](/hr) for attendance, shifts, leave and payroll records, and team chat.",
          "Its [pricing page](/pricing), read on December 18, 2026, lists four plans per workspace: Free at US$0 for up to 3 members with projects and chat, Starter at US$20 for up to 8 members, Team at US$49 for up to 15 members and adds CRM, and Growth at US$100 for up to 30 members and adds HR and resources. A 20-person agency that wants everything in this guide needs Growth. The Free plan does not include CRM or HR.",
          "What it does not do matters more when you are leaving Jira. It is not built for custom issue schemes or developer-tool integrations. Winning a deal does not create a project by itself. CRM email sequences are still marked coming soon. There is no accounting. If you rely on statutory payroll or tax filing, confirm it on a setup call first.",
          "One gap relates to the Tuesday-to-Wednesday story above. We checked our own code on December 18, 2026: assigning a task in MyTaskly does not currently warn you when the person is on approved leave. Leave and tasks share one people directory, but the check is still yours to make. For a direct two-tool view, see [MyTaskly vs Jira](/compare/jira).",
        ],
      },
      {
        heading: "How do you test a replacement in one week?",
        paragraphs: [
          "Use one live client project, not sample data, and leave Jira running. Day one: recreate the board and add the real team. Day two: enter the client and the deal, convert the lead, create the project, and count what you had to type twice. Day three: put one person on approved leave and try to assign them work. Day four: ask two developers to run their normal day in the new tool. Day five: list every report you pulled from Jira last month and try to get each one.",
          "Decide with that list. Do not assume your Jira history, attachments or workflows will import. Ask each vendor what moves, what does not, and in which format, before you set a cancel date.",
        ],
      },
      {
        heading: "How do you choose in three questions?",
        paragraphs: [
          "Do your engineers need Jira’s workflows? If yes, keep Jira and look for a CRM and HR tool around it.",
          "Do you want a wide suite or only the delivery side of the business? For wide, trial Bitrix24 or Zoho One. For projects, CRM, HR and chat only, trial MyTaskly.",
          "Will the whole company use it? Price your real headcount. A per-employee price, a user band and a workspace price behave very differently as you hire.",
        ],
      },
    ],
    faqs: [
      {
        q: "Does Jira have a CRM or HR module?",
        a: "The Jira pricing and plan pages we read describe project and work tracking: goals, projects, tasks, forms, boards, timelines and reports. They do not present a sales CRM or leave and attendance records as part of Jira, so most agencies pair it with separate tools or a wider suite.",
      },
      {
        q: "Is there a free Jira alternative with CRM and HR?",
        a: "Be careful with the word free. Bitrix24’s Free plan covers 1 to 2 users and lists a basic CRM, but HR management tools are first listed on Professional. In MyTaskly, HR is part of the Growth plan, and the Free plan does not include CRM or HR.",
      },
      {
        q: "Can I keep Jira for developers and use MyTaskly for everyone else?",
        a: "Yes, as separate tools. Developers stay in Jira, while sales, leave and attendance sit in MyTaskly. The trade-off is that project assignments in Jira will not see leave held in MyTaskly, so someone still has to check the two.",
      },
    ],
    disclosure:
      "We make MyTaskly, so we know it best, and we have listed what it does not do. Competitor details come from each vendor’s public pages: Bitrix24 read on December 17, 2026, Atlassian and Zoho on December 16, 2026 (UTC). MyTaskly’s own plans were read on December 18, 2026. Prices and plans change and may differ by country, so confirm them with each vendor before you buy.",
    cta: true,
  },
  {
    slug: "zoho-one-alternatives",
    title: "Zoho One Alternatives for Small Agencies: Do the Licence Maths First",
    metaTitle: "Zoho One Alternatives for Small Agencies (2026)",
    description:
      "Zoho One alternatives for agencies of 5 to 60 people: when all-employee pricing beats per-user, plus Odoo, Bitrix24 and MyTaskly, with limits of each.",
    date: "2026-12-13",
    kicker: "Compare",
    paragraphs: [
      "The quote looks reasonable per person until you notice who it counts. Zoho One’s lower price applies only if you license every employee on payroll, including the designer who will never open the CRM. Take an agency of 20 where only six people in sales and account management need the suite. At list prices, licensing just those six on Flexible User Pricing costs US$6,480 a year, against US$8,880 for licensing all 20 in year one. If ten need it, licensing everyone is cheaper.",
      "This guide is for owners and operations leads at agencies and software houses of 5 to 60 people. It shows where the two Zoho One prices cross over, then compares Odoo, Bitrix24 and MyTaskly as alternatives, with what each one does not do. We make MyTaskly. Vendor pages were read on December 13, 2026.",
    ],
    sections: [
      {
        heading: "What is the best Zoho One alternative for a small agency?",
        paragraphs: [
          "It depends on what you use. Choose Odoo if you need accounting or stock in the same system, Bitrix24 if you want one price per organisation and a broad toolset, and MyTaskly if you need only projects, CRM, HR and chat. Stay on Zoho One if most of your staff use many of its apps.",
        ],
      },
      {
        heading: "When is Zoho One’s all-employee price worth it?",
        paragraphs: [
          "Zoho’s pricing page showed Standard at US$37 per employee per month on All Employee Pricing and US$90 per user per month on Flexible User Pricing, both on annual licensing. The US$37 figure carried the label “First year only”, so ask what you will pay at renewal before you sign.",
          "Divide US$37 by US$90 and you get the crossover: about 41%. If fewer than roughly four in ten employees need Zoho One, the flexible price costs less. Above that, licensing everyone is cheaper in year one. The table uses the listed US dollar prices. At renewal, divide your renewal all-employee price by your flexible price to get your new crossover.",
        ],
        table: {
          head: ["Employees on payroll", "All-employee price, first year", "Flexible is cheaper if you license", "Flexible cost at that number, per year"],
          rows: [
            ["10", "US$4,440", "4 people or fewer", "US$4,320 for 4"],
            ["20", "US$8,880", "8 people or fewer", "US$8,640 for 8"],
            ["40", "US$17,760", "16 people or fewer", "US$17,280 for 16"],
            ["60", "US$26,640", "24 people or fewer", "US$25,920 for 24"],
          ],
        },
      },
      {
        heading: "What happens to the crossover at renewal?",
        paragraphs: [
          "The first-year label matters because a higher renewal price moves the line. The renewal prices below are hypothetical, not Zoho’s: they show how to run the sum for 20 employees if Flexible stayed at US$90.",
        ],
        table: {
          head: ["All-employee price at renewal", "All 20 licensed, per year", "Crossover", "What it means for 20 people"],
          rows: [
            ["US$37 (first-year figure)", "US$8,880", "About 41%", "Flexible is cheaper up to 8 licences"],
            ["US$45 (hypothetical)", "US$10,800", "50%", "Flexible is cheaper up to 9 licences; 10 costs the same"],
            ["US$54 (hypothetical)", "US$12,960", "60%", "Flexible is cheaper up to 11 licences; 12 costs the same"],
          ],
        },
      },
      {
        heading: "What should you check on a Zoho One quote?",
        paragraphs: [
          "Currency and tax first. Zoho says you pay in the currency of the country where you create your account, and that Zoho One prices do not include VAT. If you are in the Netherlands, Ireland, Canada or Australia, compare your own quote, not a US dollar headline.",
          "Then count heads. Under Flexible User Pricing, people without a licence are not covered, so a developer who needs leave requests or project boards inside Zoho One needs a seat. The FAQ page we read did not say how contractors count, which matters for agencies, so ask in writing. Zoho also lists an Essentials edition, but the page we read showed no price for it.",
          "Zoho offers a 30-day trial of Zoho One for up to 10 users. Use it with one real client project rather than sample data. Sources: [Zoho One pricing](https://www.zoho.com/one/pricing/) and the [Zoho One pricing FAQ](https://www.zoho.com/one/pricing/faq.html), read December 13, 2026.",
        ],
      },
      {
        heading: "How do the Zoho One alternatives compare?",
        paragraphs: [
          "Prices and plan details change and often differ by country. We quote a figure only where we could confirm it on the vendor’s own page for this guide.",
        ],
        table: {
          head: ["Option", "How you pay", "HR for a small agency", "Main reason to pass"],
          rows: [
            ["Odoo", "Free for one app; per user for all apps", "Included among the apps on paid all-app plans", "In our view, more to configure than a narrow tool"],
            ["Bitrix24", "Per organisation, by user band", "HR management tools listed first on Professional", "Employee hours tracking needs Professional, US$199 a month billed yearly"],
            ["MyTaskly", "Per workspace, see the pricing page", "Attendance, shifts, leave and payroll records on Growth", "No accounting or inventory"],
          ],
        },
      },
      {
        heading: "Odoo: when you also need finance or stock",
        paragraphs: [
          "Odoo is the closest match for the breadth of Zoho One. Its [pricing page](https://www.odoo.com/pricing) lists One App Free for unlimited users of a single app, a Standard plan with all apps on Odoo Online, and a Custom plan that adds Odoo.sh or on-premise hosting, Odoo Studio, multi-company and the external API.",
          "Odoo’s prices can differ by country and billing period, so read the figure for yours on that page. Check the footnote too: the advertised discount is valid for 12 months and for the users on your first order. Implementation services are not included in the plan price.",
        ],
      },
      {
        heading: "Bitrix24: when you want one price for the organisation",
        paragraphs: [
          "Bitrix24 charges per organisation, not per seat. Billed yearly, its page showed Basic at US$49 a month for 5 users, Standard at US$99 for 50 and Professional at US$199 for 100. Billed monthly the same plans were US$69, US$144 and US$289. A Free plan covers 1 to 2 users.",
          "For a 20-person agency, look closely at HR. The pricing page first lists HR management tools and employee hours tracking on Professional, which is US$2,388 a year on annual billing against US$1,188 for Standard. Its [plan comparison](https://www.bitrix24.com/prices/compare_cloud_plans.php) also lists absence management, but its text does not show which plans include it, so check that row before you pay for Professional. Our [Bitrix24 alternatives guide](/blog/bitrix24-alternatives-small-agencies) goes further. Source: [Bitrix24 pricing](https://www.bitrix24.com/prices/), read December 13, 2026.",
        ],
      },
      {
        heading: "MyTaskly: when you only need the delivery side",
        paragraphs: [
          "MyTaskly is much narrower than Zoho One. It covers [projects](/projects) with boards, lists, calendars and timelines, a [CRM](/crm) for leads, contacts, companies and deals, [HR](/hr) for attendance, shifts, leave and payroll records, and team chat. All of them use one company directory, so the person you assign a task to is the same record that holds their leave.",
          "Starter covers projects, timelines and chat, Team adds CRM, and Growth adds HR and resources. Growth, the plan with HR, is written for teams of 10 to 30, so if you are larger, book a setup call to confirm the right plan. Paid plans are priced per workspace rather than per person. Current prices and member limits are on the [pricing page](/pricing), which is the source of truth.",
          "What it does not do: no accounting, no inventory on current plans, CRM email sequences are still marked coming soon, and winning a deal does not create the project for you. If you need statutory payroll or tax filing for your country, confirm that on a setup call before you rely on it.",
        ],
      },
      {
        heading: "What if you only need two or three Zoho apps?",
        paragraphs: [
          "Leaving Zoho is not the only way to stop paying for the bundle. If your team really uses Zoho CRM and one other app, price those apps on their own Zoho pages and set the total against your Zoho One quote. You keep your data where it is and skip a migration. The trade-off is a separate subscription for each app.",
        ],
      },
      {
        heading: "How do you move without breaking delivery?",
        paragraphs: [
          "Before you cancel anything, list every Zoho app your team opens in a normal week and name what will replace each one. Use the worksheet below. The last column shows where each job sits if MyTaskly is the tool you are testing.",
          "Note your renewal date and work back at least one full month, so the new tool can run alongside the old one through a real leave approval and a real project kickoff. Move one team first. Keep finance wherever it is unless the new system is meant to replace it.",
        ],
        table: {
          head: ["Job", "Export and check first", "Test in the new tool", "In MyTaskly"],
          rows: [
            ["Clients and pipeline", "Contacts, companies, deals and their notes", "Find one client and read its history", "CRM, from the Team plan"],
            ["Delivery", "Projects, tasks, comments and attachments", "Run one real project kickoff", "Projects, from Starter"],
            ["Leave and attendance", "Leave balances, attendance history", "Approve one real leave request", "HR, on Growth"],
            ["Team chat", "Messages and files you must keep", "Hold one week of project talk there", "Chat, from Starter"],
            ["Accounting and help desk", "Invoices, ledgers, open tickets", "Confirm the replacement before you cancel", "Not included, keep a separate tool"],
          ],
        },
      },
      {
        heading: "How do you choose in three questions?",
        paragraphs: [
          "Do you need accounting, stock or a website in the same system? If yes, shortlist Zoho One and Odoo. If you want one price per organisation with a broad toolset, add Bitrix24.",
          "What share of your staff will use the suite? Above about 41%, Zoho’s all-employee price beats its flexible one in the first year. Below it, price Flexible, single Zoho apps and at least one alternative.",
          "Are your daily jobs just clients, projects, people and chat? Then try a narrower workspace with your own data. Our [four-way comparison](/blog/all-in-one-hr-crm-project-management-software) gives a handoff test to run. You can [estimate what your separate tools cost](/savings), or start on the MyTaskly Free plan and run one client project through it before deciding.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do I have to buy Zoho One for every employee?",
        a: "No. All Employee Pricing requires a licence for every employee on payroll. Flexible User Pricing lets you license only the people you choose, at a higher rate: US$90, against a first-year US$37, per month on the page we read on December 13, 2026. Zoho says neither plan has a minimum number of licences.",
      },
      {
        q: "How much does Zoho One cost for 20 people?",
        a: "At the listed US dollar prices, US$8,880 a year on All Employee Pricing, or US$21,600 if all 20 are licensed on Flexible User Pricing, before VAT. The US$37 rate was labelled “First year only” when we checked on December 13, 2026, so confirm the renewal price.",
      },
      {
        q: "Is there a free alternative to Zoho One?",
        a: "Partly. Odoo lists one app free for unlimited users, Bitrix24 has a Free plan for 1 to 2 users, and MyTaskly has a Free plan for very small teams covering projects and chat. None of these gives an agency a full free replacement for a suite.",
      },
      {
        q: "Does Zoho One include CRM, projects and HR?",
        a: "Yes, on the Standard edition. Zoho’s plan details page lists Zoho CRM, Zoho Projects, Zoho People and Cliq for chat. If your team will use those and several more apps, the bundle can be good value, especially when most staff need it.",
      },
      {
        q: "Is MyTaskly a full replacement for Zoho One?",
        a: "No. It covers projects, CRM, HR records and team chat. Zoho One reaches much further, including finance and support apps. MyTaskly suits agencies and software houses whose daily work is clients, delivery and people, and who keep accounting in a separate tool.",
      },
    ],
    disclosure:
      "We make MyTaskly, so we know it best, and we have described its limits as plainly as the others. Competitor details come from each vendor’s own website, read on December 13, 2026. Prices change and differ by country, so confirm current details with each vendor before you buy.",
    cta: true,
  },
  {
    slug: "bitrix24-alternatives-small-agencies",
    title: "Bitrix24 Alternatives for Small Agencies: Prices Checked December 11, 2026",
    metaTitle: "Bitrix24 Alternatives for Small Agencies (2026)",
    description:
      "Bitrix24 alternatives for a 20-person agency: Odoo, Zoho One and MyTaskly compared on published prices, HR and CRM coverage, and who each one fits.",
    date: "2026-12-11",
    kicker: "Compare",
    paragraphs: [
      "People look for a Bitrix24 alternative for a few common reasons: the plan that includes HR costs more than expected, the tool does more than a small agency needs, or the team wants projects, CRM and leave records to feel like one product. This guide compares three alternatives for a 20-person agency using prices read on each vendor’s own page on December 11, 2026.",
      "We make MyTaskly, one of the options, so we say where it fits and where it does not. The tools you pick should come out of a trial with your own data, not out of a table.",
    ],
    sections: [
      {
        heading: "What does Bitrix24 cost for a small agency?",
        paragraphs: [
          "Bitrix24 lists a Free plan for 1 to 2 users, then Basic at US$49 a month for 5 users, Standard at US$99 for 50 users and Professional at US$199 for 100 users, all billed yearly and priced per organisation, not per seat. Enterprise starts at US$399 for 250 users. A second set of plans with its Vibecode app builder runs US$69, US$144 and US$289 for the same user bands.",
          "The detail that decides most agency purchases: on its pricing page, HR management tools and employee hours tracking first appear on Professional, so a 20-person agency that wants HR in the same tool pays US$199 a month, about US$2,388 a year, for a plan sized for 100 users. Standard at US$99 covers CRM, tasks and projects without those HR tools.",
        ],
      },
      {
        heading: "How do the alternatives compare for 20 people?",
        paragraphs: [
          "Published prices on December 11, 2026 for 20 people, before tax and setup. Check each vendor again before you buy.",
        ],
        table: {
          head: ["Option", "Published price", "20 people, per year", "CRM, projects and HR?"],
          rows: [
            ["Bitrix24 Standard", "US$99 per month per organisation, up to 50 users, billed yearly", "US$1,188", "CRM and tasks; HR tools start on Professional"],
            ["Bitrix24 Professional", "US$199 per month per organisation, up to 100 users, billed yearly", "US$2,388", "Includes HR management tools and employee hours tracking"],
            ["Odoo Standard", "US$7.25 per user per month with a 12-month discount on initial users; US$8.95 regular, billed yearly", "US$1,740 (US$2,148 at the regular price)", "All apps on the plan, including CRM, HR and Project"],
            ["Zoho One, all-employee", "US$37 per employee per month, billed yearly; every employee must be licensed", "US$8,880 (US$21,600 on the US$90 flexible per-user price)", "Includes CRM, projects and HR apps among 50+"],
            ["MyTaskly Growth", "US$100 per workspace per month, shown on the monthly pricing view; not per seat", "US$1,200 at the monthly price", "CRM, HR, projects and chat in one workspace"],
          ],
        },
      },
      {
        heading: "Which alternative fits which agency?",
        paragraphs: [
          "Among the larger suites, Odoo has the lowest per-year list price for 20 people with CRM, HR and Project included, and it reaches well beyond them into accounting, inventory and more. Plan time to configure it, and note that its first-year discount applies to the initial users only.",
          "Zoho One is the broadest and the most expensive at 20 people. The all-employee price requires licences for everyone on payroll, so it suits agencies that will use many of its 50+ apps.",
          "MyTaskly is narrower on purpose: projects, CRM, HR and team chat on one directory, at one workspace price instead of a seat count. At US$1,200 a year on monthly billing it is below Odoo (US$1,740 for 20 people with its first-year discount) and Bitrix24 Professional (US$2,388), and level with Bitrix24 Standard (US$1,188), which has no HR tools. It fits agencies and software houses of roughly 10 to 30 people who want the lead, the project and the employee record to share one directory. It does not cover accounting or inventory.",
          "Bitrix24 stays a reasonable pick if you want its wider toolset, telephony and automation, and you are happy to pay for the Professional tier to get HR.",
        ],
      },
      {
        heading: "How should you test them?",
        paragraphs: [
          "Three handoffs decide whether an all-in-one tool really is one system. Mark a deal won and create its project: does the client carry over? Put a teammate on leave next week and open the board: can you see it? Invite someone with a reporting manager: does approval go to the right person? Run these on real data in a free trial. If a step needs an export or a second login, you have bought a bundle.",
          "See our [all-in-one comparison for a 20-person software house](/blog/all-in-one-hr-crm-project-management-software) and the [stack cost breakdown](/blog/one-workspace-instead-of-a-stack) for more prices.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is a good alternative to Bitrix24 for a small agency?",
        a: "Odoo, Zoho One and MyTaskly are three. Odoo lists the lowest yearly price of the larger suites for 20 people with HR included, Zoho One is the broadest, and MyTaskly is the narrowest, covering projects, CRM, HR and chat. Trial each on your own data.",
      },
      {
        q: "How much does Bitrix24 cost?",
        a: "On its pricing page on December 11, 2026: Free for 1 to 2 users, Basic US$49, Standard US$99 and Professional US$199 a month per organisation billed yearly, for 5, 50 and 100 users. HR tools first appear on Professional.",
      },
      {
        q: "Is MyTaskly cheaper than Bitrix24?",
        a: "Not always. MyTaskly Growth is US$100 a month on monthly billing, about half of Bitrix24 Professional at US$199 billed yearly and close to Bitrix24 Standard at US$99, which has no HR tools. Billing terms differ, so compare like for like.",
      },
      {
        q: "Does Odoo include HR and CRM?",
        a: "Yes. Odoo Standard lists all apps for one fee per user, including CRM, HR and Project, at US$7.25 per user per month with a 12-month discount for initial users and US$8.95 regular, billed yearly.",
      },
    ],
    disclosure:
      "We make MyTaskly, so we know it best, and we have described its limits as plainly as the others. Competitor details come from each vendor’s public pricing page, checked on December 11, 2026. Prices change, so confirm current details with each vendor before you buy.",
    cta: true,
  },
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
          "MyTaskly. Starter covers projects, timelines and team chat. Team adds CRM. Growth adds HR (directory, attendance, shifts, leave and payroll records) and Resources, and is written for agencies and software houses of 10 to 30 people. The Free plan allows up to three team members with no card. The limits: inventory is off on every plan today, and email sequences in CRM are still marked coming soon. It is a focused tool, not an accounting or e-commerce suite.",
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
          "The Free plan covers projects and team chat for up to three people, so you can try the boards at no cost. CRM starts on Team and HR on Growth. Book a 15-minute setup call, bring your three handoffs, and we will walk through them in the product with you.",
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
    title: "What Jira, HubSpot, BambooHR and Slack Cost for a 20-Person Team (2026)",
    metaTitle: "Jira + HubSpot + BambooHR + Slack Cost for 20 People",
    description:
      "Real list prices checked on December 4, 2026: what a 10, 20 and 40-person team pays for Jira, HubSpot, BambooHR and Slack, and why the HR line barely moves.",
    date: "2026-12-04",
    kicker: "Cost",
    paragraphs: [
      "You added Jira for delivery, HubSpot for sales, BambooHR for leave and Slack for chat, one hire at a time. Each has its own seats, its own directory and its own invoice, so nobody has ever seen the total in one place.",
      "This guide adds it up from each vendor’s own pricing page, for a team of 10, 20 and 40 people, and shows which lines grow with every hire and which do not. Use it to price your own stack before you decide whether one workspace is worth the move.",
    ],
    sections: [
      {
        heading: "How much do Jira, HubSpot, BambooHR and Slack cost for 20 people?",
        paragraphs: [
          "For 20 people, Jira Standard, HubSpot Sales Hub Starter, BambooHR Core and Slack Pro add up to about $9,230 a year with HubSpot’s current promotional price, or about $12,350 at HubSpot’s regular price. That is before tax, add-ons and payroll, on prices checked December 4, 2026.",
        ],
      },
      {
        heading: "The cost table for 10, 20 and 40 people",
        paragraphs: [
          "All figures are yearly list prices in US dollars. Jira is billed annually, HubSpot is per seat, BambooHR is its Core plan and Slack is Pro on monthly billing. HubSpot is shown at its current $7 promotional seat price, with the regular $20 price in the last row.",
        ],
        table: {
          head: ["Tool", "10 people", "20 people", "40 people"],
          rows: [
            ["Jira Standard (annual band)", "$950", "$2,450", "$4,850"],
            ["HubSpot Sales Hub Starter (promo $7)", "$840", "$1,680", "$3,360"],
            ["BambooHR Core", "$3,000", "$3,000", "from $4,920"],
            ["Slack Pro (monthly billing)", "$1,050", "$2,100", "$4,200"],
            ["Total with HubSpot promo", "$5,840", "$9,230", "$17,330"],
            ["Total with HubSpot at $20", "$7,400", "$12,350", "$23,570"],
          ],
        },
      },
      {
        heading: "Why does the HR line barely move below 25 people?",
        paragraphs: [
          "BambooHR charges a flat $250 a month for companies with 25 employees or fewer, so a team of 6 and a team of 25 pay the same $3,000 a year. Above 25 it moves to a per-employee price starting at $10.25, with volume discounts applied automatically.",
          "That makes HR the single biggest line for a small team. It also means a 10-person company pays $300 per person per year for leave and attendance, while Jira costs it $95.",
        ],
      },
      {
        heading: "Why does Jira get cheaper per person as you grow?",
        paragraphs: [
          "Jira Standard on annual billing is priced per team-size band, not per head: $950 up to 10 users, $1,450 up to 15, $2,450 up to 25, $4,850 up to 50 and $9,700 up to 100. Hiring person number 16 therefore adds $1,000 in one step, while person 17 through 25 add nothing.",
          "Billed monthly, Jira charges more per user. At 25 users the page showed $9.70 per user per month, against about $8.17 a month on the annual band.",
        ],
      },
      {
        heading: "What these numbers leave out",
        paragraphs: [
          "They are published list prices, not quotes. They exclude tax, BambooHR’s payroll add-on, HubSpot’s required onboarding fees on higher plans, any negotiated discount, and tools you may also pay for such as a timer or a docs app. Jira also has a Free plan for up to 10 users with limits, and HubSpot has a free tier for up to 2 users.",
          "Your real number depends on which plans you need. Treat this as a starting estimate and replace each line with your invoice.",
        ],
      },
      {
        heading: "How do you compare that with one workspace?",
        paragraphs: [
          "Enter your own tools and team size in the [savings calculator](/savings), which uses the same prices and the live MyTaskly plans, and compare it with the [MyTaskly pricing page](/pricing). MyTaskly is narrower than a suite: projects, CRM, HR and chat only, so it is not a replacement for deep issue tracking or accounting.",
          "If you are weighing wider suites too, see the [comparison of four all-in-one options](/blog/all-in-one-hr-crm-project-management-software), and the [MyTaskly vs Jira](/compare/jira) page.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does Jira cost for 20 people?",
        a: "On annual billing, Jira Standard for 16 to 25 users is $2,450 a year, which is about $122 per person per year when 20 people use it. Billed monthly, the page listed $9.70 per user per month at 25 users. Prices checked December 4, 2026; Jira also has a free plan for up to 10 users.",
      },
      {
        q: "Does BambooHR charge per employee?",
        a: "Only above 25 employees. For 25 or fewer, Core is a flat $250 a month. Above that it starts at $10.25 per employee per month, with volume discounts applied automatically. Payroll is a separate add-on, so the figure here covers core HR only. Checked December 4, 2026.",
      },
      {
        q: "Is HubSpot’s $7 seat price permanent?",
        a: "It is a promotion. HubSpot’s Sales Hub page showed Starter at $7 per seat with the regular $20 price struck through when we checked on December 4, 2026. Because promotions can end, this guide shows both totals, so you can see the cost if the promo is gone.",
      },
      {
        q: "Why is Slack not on the annual price?",
        a: "The Slack pricing page showed $8.75 per user per month when paying monthly, and that is the figure used here. Paying annually is usually cheaper per user, so treat the Slack line as a ceiling for a team that commits for a year. Checked December 4, 2026.",
      },
    ],
    disclosure:
      "We make MyTaskly. Figures come from each vendor’s public pricing page, checked on December 4, 2026, and prices change, so confirm with each vendor. Sources: [Jira pricing](https://www.atlassian.com/software/jira/pricing), [HubSpot Sales Hub pricing](https://www.hubspot.com/pricing/sales), [BambooHR pricing](https://www.bamboohr.com/pricing/), [Slack pricing](https://slack.com/pricing).",
    cta: true,
  },
  {
    slug: "from-lead-to-board",
    title: "CRM and Project Management in One Workspace: From Lead to Delivery",
    metaTitle: "CRM and Project Management in One Workspace",
    description:
      "Why a deal and the project that delivers it break apart in two tools, a five-point check for any CRM and project tool, and how MyTaskly handles it.",
    date: "2026-12-04",
    kicker: "Workflow",
    paragraphs: [
      "A deal is signed in the CRM. Then someone opens the project tool, types the client’s name again, and guesses who is free to start. Three weeks later the account lead and the delivery lead are different people in different systems, and nobody can say who is on leave.",
      "This guide explains where that handoff breaks, gives you a five-point check to run on any CRM and project management setup, and shows how MyTaskly keeps both on one directory. It also says when two separate tools are still the better choice.",
    ],
    sections: [
      {
        heading: "Can one tool handle both CRM and project management?",
        paragraphs: [
          "Yes, for small teams that sell and deliver the same work. A combined workspace keeps leads, deals and projects on one list of people, so the client and the owner are not typed twice. It is a worse fit when you need very deep sales automation or very deep issue tracking from the same tool.",
        ],
      },
      {
        heading: "Where the lead-to-delivery handoff breaks",
        paragraphs: [
          "Three things get lost between a CRM and a separate board. The client record is retyped. The person who sold the work is not a person the board knows. And leave or availability sits in a third place, so the plan ignores it.",
        ],
      },
      {
        heading: "How MyTaskly handles it",
        paragraphs: [
          "Leads, contacts, companies and deals live in the CRM module. A lead can be converted into a deal, and follow-ups and activities are logged on the record you are working. The project that delivers the work uses the same organization members, so a follow-up and a task can name the same person because there is one directory.",
          "If HR is on, the person on a task is the same employee record used for leave and attendance. A company that does not sell can turn CRM off; the sales menu and dashboard disappear for every role, and projects, people and chat remain. MyTaskly does not create a project from a deal automatically today, so a person still sets up the project; the client and the team are already there.",
        ],
      },
      {
        heading: "Five questions to ask any CRM and project setup",
        paragraphs: [
          "1. Can I find a client once and see its deals and its projects? 2. Is the salesperson in the project tool as the same person? 3. Does the project plan show who is on leave? 4. Do roles and permissions work across both, or do I set them twice? 5. Can I switch off the half I do not use without leaving dead menus?",
          "Run them against your current tools and against any replacement. The [three-handoff test](/blog/all-in-one-hr-crm-project-management-software) turns the same idea into a pass or fail you can run in an afternoon.",
        ],
      },
      {
        heading: "When separate tools are the better choice",
        paragraphs: [
          "Keep a dedicated CRM if you run complex outbound sequences, territory rules or a large sales team. Keep a dedicated issue tracker if your engineers rely on advanced workflows. MyTaskly is built for software houses, agencies and small businesses of roughly 5 to 60 people, where one shared directory matters more than depth in any single tool.",
        ],
      },
    ],
    faqs: [
      {
        q: "Does MyTaskly create a project when a deal is won?",
        a: "Not automatically. You convert a lead into a deal in the CRM module, then set up the project in the same workspace. The client record, the organization members and their roles are shared, so you do not retype them, but a person still creates the project and assigns the team.",
      },
      {
        q: "Can I use only the CRM and projects, without HR?",
        a: "Yes. Platform admins turn modules on per company, so a team can run CRM and projects without HR or chat. When a module is off, its menus and dashboards are hidden for every role rather than left as dead links.",
      },
      {
        q: "Who is this combined approach not right for?",
        a: "Teams that need deep sales automation, very advanced issue workflows, or accounting in the same tool. In those cases a specialist product per job is a better fit, and our comparison pages for Jira and Bitrix24 say where each is stronger.",
      },
    ],
    disclosure:
      "We make MyTaskly, so we know it best, and we have described what it does not do. See our [MyTaskly vs Jira](/compare/jira) and [MyTaskly vs Bitrix24](/compare/bitrix24) pages for dated competitor details.",
    cta: true,
  },
];

export const guides: Article[] = [
  {
    slug: "how-mytaskly-fits-together",
    title: "What Is MyTaskly? How the Workspace Fits Together",
    metaTitle: "What Is MyTaskly? How the Workspace Fits Together",
    description:
      "A short tour of MyTaskly: one company directory, the four modules (projects, CRM, HR, chat), and how roles and modules decide what each person sees.",
    date: "2026-12-04",
    kicker: "Start here",
    paragraphs: [
      "MyTaskly is an all-in-one workspace for project management, CRM, HR and team chat. Everything hangs off one company and one directory of people, so you set up who works here once and every module uses it.",
      "This tour explains the four building blocks in the order you meet them. It takes about three minutes to read and tells you what to switch on first.",
    ],
    sections: [
      {
        heading: "The company and its directory",
        paragraphs: [
          "You create an organization. That organization is the company: its members, its roles and its modules. Because the directory is shared, a person added once appears as an assignee on a task, a reporting line in HR and a contact in chat.",
        ],
      },
      {
        heading: "The four modules",
        paragraphs: [
          "Projects hold delivery work as boards, lists, calendars and timelines. CRM holds leads, contacts, companies and deals, with follow-ups and a sales dashboard. HR holds the employee record, attendance, leave, shifts, payroll batches and recruitment. Chat is direct messages and groups for the same members.",
        ],
      },
      {
        heading: "Modules follow the company, roles follow the person",
        paragraphs: [
          "A platform admin chooses which modules the company can see. If CRM is off, the sales dashboard and CRM menu stay hidden for every role, including someone who would otherwise see sales. If chat is off, the messenger and its unread count leave the sidebar. The same switch exists for HR and resources.",
          "Inside an enabled module, a role decides what one person can do. A member without HR access does not open the employee directory. An invite can require a reporting manager when the role asks for one.",
        ],
      },
      {
        heading: "What to switch on first",
        paragraphs: [
          "Start with Projects and Chat, add CRM when you track clients in MyTaskly, and add HR when attendance and leave move in. Then follow the guides to [run a project board](/learn/run-a-project-board), [work a pipeline](/learn/work-a-pipeline) and [invite someone with a reporting manager](/learn/invite-with-a-reporting-manager).",
        ],
      },
    ],
    faqs: [
      {
        q: "Do I have to use every module?",
        a: "No. Platform admins enable modules per company, so a team can start with projects and chat and add CRM or HR later. Menus follow those switches, and roles then limit what each person can open inside the modules that are on.",
      },
      {
        q: "Who is MyTaskly built for?",
        a: "Software houses, agencies and small businesses of roughly 5 to 60 people that want projects, clients and people in one place. It is not aimed at enterprises needing heavy customisation or at teams that need one tool done extremely deeply.",
      },
    ],
    cta: true,
  },
  {
    slug: "run-a-project-board",
    title: "How to Run a Project Board: Sections, Views and Assignees",
    metaTitle: "How to Run a Project Board in MyTaskly",
    description:
      "Set up a MyTaskly project board in four steps: create the project, add members, build columns, and switch between board, list, calendar and timeline views.",
    date: "2026-12-04",
    kicker: "Projects",
    paragraphs: [
      "A project board shows delivery work as columns you name and colour. In MyTaskly the same tasks also open as a list, a calendar or a timeline, so you plan on one view and report on another without copying anything.",
      "Follow these four steps to set one up. You need the Projects module on for your company and permission to create projects.",
    ],
    sections: [
      {
        heading: "Step 1: Create the project and add members",
        paragraphs: [
          "Open Projects and create a project. Add the people who should see it. Project membership is separate from the company directory, so not everyone in the company is on every board.",
        ],
      },
      {
        heading: "Step 2: Build the columns",
        paragraphs: [
          "The board is columns, called sections, that you name and colour to match how your team delivers, for example Backlog, In progress, Review and Done. Keep the number small enough that every card has an obvious next column.",
        ],
      },
      {
        heading: "Step 3: Add tasks with an owner",
        paragraphs: [
          "A task can have an assignee, labels, a priority, subtasks, comments and files. The assignee list is the project’s members. If HR is on, that person is the same employee record used for leave and attendance, so the plan can reflect who is away.",
        ],
      },
      {
        heading: "Step 4: Switch views for the job at hand",
        paragraphs: [
          "Use the board for daily work, the list for sorting and bulk review, the calendar for dates and the timeline for sequence and deadlines. All four read the same task, so a change in one shows in the others.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can everyone in the company see every project?",
        a: "No. Project members are separate from the company directory, so you add only the people who should see a board. Organization roles and permissions still apply, so a person also needs access to the Projects module itself to open any project.",
      },
      {
        q: "Which views does a project support?",
        a: "Kanban board, list, calendar and timeline. They show the same underlying tasks, so assignees, labels, priorities and subtasks stay consistent across views rather than being re-entered per view.",
      },
    ],
    cta: true,
  },
  {
    slug: "work-a-pipeline",
    title: "How to Work a Sales Pipeline: Leads, Follow-Ups and Deals",
    metaTitle: "How to Work a Sales Pipeline in MyTaskly",
    description:
      "Log follow-ups, convert a lead to a deal and read the sales dashboard in MyTaskly CRM, the same workspace that holds your projects and people.",
    date: "2026-12-04",
    kicker: "CRM",
    paragraphs: [
      "A pipeline is only useful if every lead has a next step. In MyTaskly, CRM sits in the same workspace as projects, so the people you follow up with and the people who deliver the work share one directory.",
      "These steps assume the CRM module is on for your company. Without it, the CRM menu and sales dashboard are hidden.",
    ],
    sections: [
      {
        heading: "Step 1: Capture leads, contacts and companies",
        paragraphs: [
          "Leads, contacts, companies and deals share the workspace with projects. Add a lead with the company and contact details, so the record you work from is the same one a manager sees later.",
        ],
      },
      {
        heading: "Step 2: Log a follow-up on every lead",
        paragraphs: [
          "Log a follow-up or an activity on the record you are working, so the next step has a date and an owner. Email templates and auto replies cover repeated outreach; sequences are coming soon.",
        ],
      },
      {
        heading: "Step 3: Convert the lead to a deal",
        paragraphs: [
          "When a lead is qualified, convert it to a deal from the lead’s follow-up view. The conversion asks you to confirm, and the deal keeps the link to the lead it came from.",
        ],
      },
      {
        heading: "Step 4: Read the sales dashboard",
        paragraphs: [
          "Managers open the sales dashboard for the numbers instead of asking for a spreadsheet. If the company later turns CRM off, those menus and the dashboard are hidden for every role.",
        ],
      },
    ],
    faqs: [
      {
        q: "Does MyTaskly have email sequences?",
        a: "Not yet. Today you can use email templates and auto replies for repeated outreach, and sequences are marked as coming soon. If automated multi-step sequences are essential to your sales process, check that against a dedicated CRM before choosing.",
      },
      {
        q: "Who can see the sales dashboard?",
        a: "Managers and roles that have access to the CRM module. A company that disables CRM hides the sales dashboard and the CRM menu for every role, so the sales view never appears as a dead link for people who do not sell.",
      },
    ],
    cta: true,
  },
  {
    slug: "invite-with-a-reporting-manager",
    title: "How to Invite a Team Member and Set a Reporting Manager",
    metaTitle: "Invite a Team Member and Set a Reporting Manager",
    description:
      "Invite someone from team settings, choose their role, and name a reporting manager so leave, attendance and approvals follow the right line.",
    date: "2026-12-04",
    kicker: "People",
    paragraphs: [
      "A reporting manager is the person a team member reports to, and leave requests go to managers for approval. MyTaskly asks for the manager at the invite, so the reporting line exists from the first day instead of being added to a spreadsheet later.",
      "Here is how an invite works, and when the manager field is required.",
    ],
    sections: [
      {
        heading: "Step 1: Invite the person and choose a role",
        paragraphs: [
          "From the team settings, invite a person and choose their organization role. The role decides which modules and screens they can open once they join.",
        ],
      },
      {
        heading: "Step 2: Name the reporting manager",
        paragraphs: [
          "The Member role always asks for a reporting manager. A custom role asks only when that option is turned on in the role editor. The manager you pick must be an employee whose role is allowed to receive reports, and the invite stores that choice.",
        ],
      },
      {
        heading: "Step 3: The person accepts",
        paragraphs: [
          "When the person accepts, the reporting line is written onto their employee record. Later leave and attendance use that same record, so approvals reach the right manager without anyone updating a separate list.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is a reporting manager always required?",
        a: "For the Member role, yes. For a custom role, only when the role editor has that option turned on. Where it is off for a role, the invite does not require a manager.",
      },
      {
        q: "Who can be chosen as a reporting manager?",
        a: "An employee whose role is allowed to receive reports. Roles are configured in your organization, so check the role editor if someone you expect to choose is not an option.",
      },
    ],
    cta: true,
  },
];

export function findPost(slug: string) {
  return posts.find((post) => post.slug === slug);
}

export function findGuide(slug: string) {
  return guides.find((guide) => guide.slug === slug);
}
