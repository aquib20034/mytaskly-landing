/**
 * Competitor prices used by the savings calculator.
 * Every number below was read from the vendor's own public pricing page on PRICES_CHECKED
 * (see `source`). They are published list prices, not quotes. Re-check them all and update
 * PRICES_CHECKED together whenever you edit this file. MyTaskly's own prices are never typed
 * here: the calculator reads them from the live plans list.
 */
export const PRICES_CHECKED = "4 December 2026";
export const PRICES_CHECKED_ISO = "2026-12-04";

/** Range the calculator can honestly cover with verified vendor data. */
export const MIN_PEOPLE = 5;
export const MAX_PEOPLE = 100;

export type VendorCost = {
  /** Cost for one year at this team size, in USD. */
  yearly: number;
  /** Short label shown on the row, for example "$9.70 / person". */
  label: string;
  /** True when part of the figure is extrapolated rather than read from the vendor page. */
  estimated?: boolean;
};

export type Vendor = {
  id: string;
  name: string;
  plan: string;
  /** The MyTaskly module that replaces this app. */
  module: string;
  logo: string;
  pad?: boolean;
  /** Billing basis the price on the vendor page is quoted in. */
  basis: string;
  source: string;
  note: string;
  cost: (people: number, opts: { promo: boolean }) => VendorCost;
};

const perSeat = (monthly: number) => (people: number): VendorCost => ({
  yearly: monthly * 12 * people,
  label: `$${monthly} / person / month`,
});

// Jira Standard, billed annually: one flat price per team-size band (read at 5, 15, 25, 50, 100 and 200 users).
const JIRA_BANDS: [maxUsers: number, yearly: number][] = [
  [10, 950],
  [15, 1450],
  [25, 2450],
  [50, 4850],
  [100, 9700],
  [200, 18000],
];

// monday.com Basic, billed annually: seats are bought in bundles. Monthly total per bundle.
const MONDAY_BUNDLES: [seats: number, monthly: number][] = [
  [5, 55],
  [10, 100],
  [15, 145],
  [20, 250],
  [25, 310],
  [30, 370],
  [40, 490],
];

export const vendors: Vendor[] = [
  {
    id: "jira",
    name: "Jira",
    plan: "Standard",
    module: "projects",
    logo: "/brands/jira.svg",
    pad: true,
    basis: "billed annually, flat price per team-size band",
    source: "https://www.atlassian.com/software/jira/pricing",
    note: "Jira Standard is priced by team-size band, so the price per person falls as the band fills.",
    cost: (people) => {
      const band = JIRA_BANDS.find(([max]) => people <= max) ?? JIRA_BANDS[JIRA_BANDS.length - 1];
      return { yearly: band[1], label: `$${band[1].toLocaleString("en-US")} / year for up to ${band[0]} users` };
    },
  },
  {
    id: "asana",
    name: "Asana",
    plan: "Starter",
    module: "projects",
    logo: "/brands/asana.png",
    basis: "per user per month, billed annually",
    source: "https://asana.com/pricing",
    note: "",
    cost: perSeat(10.99),
  },
  {
    id: "monday",
    name: "monday.com",
    plan: "Basic",
    module: "projects",
    logo: "/brands/monday.png",
    basis: "seat bundles, billed annually",
    source: "https://monday.com/pricing",
    note: "monday.com sells seats in bundles (5, 10, 15, 20, 25, 30, 40), so you pay for the next bundle up. Above 40 seats the figure is extrapolated from the 40-seat bundle.",
    cost: (people) => {
      const bundle = MONDAY_BUNDLES.find(([seats]) => people <= seats);
      if (bundle) {
        return { yearly: bundle[1] * 12, label: `$${bundle[1]} / month for ${bundle[0]} seats` };
      }
      const [seats, monthly] = MONDAY_BUNDLES[MONDAY_BUNDLES.length - 1];
      const rate = monthly / seats;
      return {
        yearly: rate * 12 * people,
        label: `about $${rate.toFixed(2)} / person / month`,
        estimated: true,
      };
    },
  },
  {
    id: "hubspot",
    name: "HubSpot",
    plan: "Sales Hub Starter",
    module: "crm",
    logo: "/brands/hubspot.png",
    basis: "per seat per month",
    source: "https://www.hubspot.com/pricing/sales",
    note: "HubSpot currently advertises Starter at $7 per seat, marked down from a regular $20. Untick the promo to see the regular price.",
    cost: (people, { promo }) => {
      const price = promo ? 7 : 20;
      return { yearly: price * 12 * people, label: `$${price} / person / month${promo ? " (promo)" : ""}` };
    },
  },
  {
    id: "bamboohr",
    name: "BambooHR",
    plan: "Core",
    module: "hr",
    logo: "/brands/bamboohr.png",
    basis: "per employee per month; flat monthly rate up to 25 employees",
    source: "https://www.bamboohr.com/pricing/",
    note: "BambooHR charges a flat $250 a month for up to 25 employees, then from $10.25 per employee with automatic volume discounts. Payroll is a separate add-on.",
    cost: (people) =>
      people <= 25
        ? { yearly: 250 * 12, label: "$250 / month flat (up to 25)" }
        : { yearly: 10.25 * 12 * people, label: "from $10.25 / person / month" },
  },
  {
    id: "slack",
    name: "Slack",
    plan: "Pro",
    module: "chat",
    logo: "/brands/slack.png",
    basis: "per user per month, paying monthly",
    source: "https://slack.com/pricing",
    note: "The Slack page lists $8.75 per user when paying monthly; a promotion of 50% off for 3 months is ignored here.",
    cost: perSeat(8.75),
  },
  {
    id: "notion",
    name: "Notion",
    plan: "Plus",
    module: "resources",
    logo: "/brands/notion.png",
    basis: "per seat per month, billed yearly",
    source: "https://www.notion.com/pricing",
    note: "",
    cost: perSeat(10),
  },
  {
    id: "toggl",
    name: "Toggl Track",
    plan: "Starter",
    module: "projects",
    logo: "/brands/toggl.png",
    basis: "per user per month, billed annually",
    source: "https://toggl.com/track/pricing/",
    note: "",
    cost: perSeat(9),
  },
];
