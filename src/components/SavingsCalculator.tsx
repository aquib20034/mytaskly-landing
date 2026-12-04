"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { buildRegisterUrl, REGISTER_URL } from "@/lib/config";
import { planYearlyAmount } from "@/lib/api/plans";
import { planCoversModules } from "@/lib/plan-inclusions";
import { usePublicPlans } from "@/lib/use-public-plans";
import { MAX_PEOPLE, MIN_PEOPLE, PRICES_CHECKED, vendors as apps } from "@/lib/vendor-prices";
import type { Plan } from "@/lib/types/plan";

const DEFAULT_ON = new Set(["jira", "hubspot", "bamboohr", "slack"]);
/** Plan sizes MyTaskly's Growth plan is written for. Above this we say so instead of overclaiming. */
const GROWTH_MAX_PEOPLE = 30;

function money(value: number) {
  return Math.round(value).toLocaleString("en-US");
}

export function SavingsCalculator({ plans }: { plans: Plan[] }) {
  const { plans: livePlans, status } = usePublicPlans(plans);
  const priced = livePlans
    .map((plan) => ({ plan, year: planYearlyAmount(plan) }))
    .filter((item): item is { plan: Plan; year: number } => item.year !== null);
  const [people, setPeople] = useState(20);
  const [promo, setPromo] = useState(true);
  const [on, setOn] = useState(() => apps.map((app) => DEFAULT_ON.has(app.id)));
  const [manualId, setManualId] = useState<string | null>(null);

  // Compare against the cheapest plan that includes every module the ticked apps need,
  // so the saving is never measured against a plan that cannot replace those apps.
  const needed = Array.from(new Set(apps.filter((_, index) => on[index]).map((app) => app.module)));
  const covering = priced
    .filter((item) => planCoversModules(item.plan.slug, needed))
    .sort((a, b) => a.year - b.year);
  const fallback = covering[0] ?? priced.find((item) => item.plan.is_popular) ?? priced[0];
  const chosen = priced.find((item) => item.plan.id === manualId) ?? fallback;
  const chosenCovers = chosen ? planCoversModules(chosen.plan.slug, needed) : true;
  const selectedHasHubspot = on[apps.findIndex((app) => app.id === "hubspot")];
  const fill = ((people - MIN_PEOPLE) / (MAX_PEOPLE - MIN_PEOPLE)) * 100;

  const yearly = (() => {
    const selected = apps.filter((_, index) => on[index]);
    const costs = selected.map((app) => ({ app, cost: app.cost(people, { promo }) }));
    const stackYear = costs.reduce((sum, item) => sum + item.cost.yearly, 0);
    const mytasklyYear = chosen?.year ?? 0;
    return {
      selected,
      costs,
      stackYear,
      mytasklyYear,
      saved: chosen ? stackYear - mytasklyYear : 0,
    };
  })();

  return (
    <div className="rounded-[32px] bg-[#f4f6fb] p-4 sm:p-6 lg:p-8">
      <div className="grid items-stretch gap-4 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="flex flex-col rounded-[28px] bg-white p-6 shadow-card sm:p-8">
          <h3 className="text-xl font-semibold text-navy-950">Your apps today</h3>
          <p className="mt-6 text-sm text-ink-muted">Which apps do you use?</p>
          <div className="mt-4 grid grid-cols-4 gap-x-2 gap-y-5">
            {apps.map((app, index) => {
              const active = on[index];
              return (
                <button
                  key={app.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() =>
                    setOn((current) => current.map((value, i) => (i === index ? !value : value)))
                  }
                  className="relative flex flex-col items-center gap-2"
                >
                  <span
                    className={`grid h-14 w-14 place-items-center overflow-hidden rounded-2xl border border-black/5 shadow-sm transition hover:-translate-y-0.5 ${
                      app.pad ? "bg-[#0052CC]" : "bg-white"
                    } ${active ? "" : "opacity-40 grayscale"}`}
                  >
                    <img
                      src={app.logo}
                      alt=""
                      className={`object-contain ${app.pad ? "h-7 w-7" : "h-9 w-9"}`}
                    />
                  </span>
                  {active ? (
                    <span className="absolute right-1 top-0 grid h-5 w-5 place-items-center rounded-full bg-[#2a47b8] text-white ring-2 ring-white">
                      <Check className="h-3 w-3" strokeWidth={3} />
                    </span>
                  ) : null}
                  <span className="text-center text-[11px] font-medium leading-tight text-navy-900">
                    {app.name}
                  </span>
                </button>
              );
            })}
          </div>
          <div className="mt-6 rounded-2xl border border-[#dfe6fb] bg-white px-4 py-4">
            <div className="flex items-center justify-between gap-3">
              <span className="text-sm font-medium text-navy-950">People at your company</span>
              <span className="text-base font-semibold text-[#1c3080]">
                {people} {people === 1 ? "person" : "people"}
              </span>
            </div>
            <input
              type="range"
              min={MIN_PEOPLE}
              max={MAX_PEOPLE}
              value={people}
              onChange={(event) => setPeople(Number(event.target.value))}
              className="savings-range mt-4 w-full"
              style={{
                background: `linear-gradient(90deg, #2a47b8 ${fill}%, #dfe6fb ${fill}%)`,
              }}
              aria-label="Number of people"
              aria-valuemin={MIN_PEOPLE}
              aria-valuemax={MAX_PEOPLE}
              aria-valuenow={people}
            />
          </div>
        </div>

        <div className="rounded-[28px] bg-white p-6 shadow-card sm:p-8">
          <h3 className="text-xl font-semibold text-navy-950">Apps to replace</h3>
          <ul className="mt-5">
            {yearly.selected.length === 0 ? (
              <li className="border-b border-navy-100 py-3 text-sm text-ink-muted">
                Select at least one app.
              </li>
            ) : (
              yearly.costs.map(({ app, cost }) => (
                <li
                  key={app.id}
                  className="flex items-center justify-between gap-3 border-b border-navy-100 py-3 text-sm"
                >
                  <span className="text-navy-900">
                    {app.name}
                    <span className="mt-0.5 block text-[11px] text-ink-muted">
                      {app.plan}, {app.basis}
                    </span>
                  </span>
                  <span className="shrink-0 text-right text-ink-muted">
                    <span className="block text-sm font-medium text-navy-900">
                      ${money(cost.yearly)} / year{cost.estimated ? " (est.)" : ""}
                    </span>
                    <span className="block text-[11px]">{cost.label}</span>
                  </span>
                </li>
              ))
            )}
            <li className="flex items-center justify-between py-3 text-sm font-semibold text-navy-950">
              <span>Total today</span>
              <span>${money(yearly.stackYear)} / year</span>
            </li>
          </ul>
          {priced.length > 1 ? (
            <div className="mt-4 flex flex-wrap gap-2">
              {priced.map(({ plan }) => (
                <button
                  key={plan.id}
                  type="button"
                  onClick={() => setManualId(plan.id)}
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    chosen?.plan.id === plan.id
                      ? "bg-navy-950 text-white"
                      : "bg-paper text-navy-800"
                  }`}
                >
                  {plan.name}
                </button>
              ))}
            </div>
          ) : null}
          {chosen && !chosenCovers ? (
            <p className="mt-3 text-xs text-navy-700">
              {`${chosen.plan.name} doesn't include every module these apps need${covering[0] ? `. ${covering[0].plan.name} does.` : "."}`}
            </p>
          ) : null}
          <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.08em] text-ink-muted">
            {chosen
              ? `MyTaskly ${chosen.plan.name} = $${money(yearly.mytasklyYear)} / year`
              : status === "loading"
                ? "Loading MyTaskly plans"
                : "MyTaskly plan prices are unavailable"}
          </p>
          <div className="mt-5 rounded-2xl bg-[#f4f6fb] p-5">
            <div className="flex items-start justify-between gap-4">
              <p className="text-sm text-ink-muted">
                {yearly.saved >= 0 ? "Difference per year" : "MyTaskly costs more by"}
              </p>
              <p className="text-4xl font-semibold tracking-tight text-navy-950 sm:text-5xl">
                ${money(Math.abs(yearly.saved))}
              </p>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-ink-muted">
              {chosen
                ? `${yearly.saved >= 0 ? "You would save that much: " : "At this size the separate apps are cheaper. "}MyTaskly ${chosen.plan.name} is $${money(yearly.mytasklyYear)} a year for the whole workspace, against $${money(yearly.stackYear)} a year for the selected apps for ${people} people.`
                : status === "loading"
                  ? "Loading workspace prices from the MyTaskly plans list."
                  : "Workspace prices come from the MyTaskly plans list."}
            </p>
          </div>
          <a
            href={
              chosen
                ? buildRegisterUrl(
                    chosen.plan.id,
                    chosen.plan.price_yearly ? "yearly" : "monthly",
                  )
                : REGISTER_URL
            }
            data-track="start_saving_calculator"
            className="mt-4 flex h-12 items-center justify-center rounded-full bg-navy-950 text-sm font-semibold text-white hover:bg-navy-800"
          >
            Start saving with MyTaskly
          </a>
        </div>
      </div>
      {people > GROWTH_MAX_PEOPLE ? (
        <p className="mt-4 px-2 text-xs font-semibold leading-relaxed text-navy-700">
          Our Growth plan is written for teams of 10 to {GROWTH_MAX_PEOPLE}. For {people} people, book a setup call and we will confirm the right plan before you compare.
        </p>
      ) : null}
      {selectedHasHubspot ? (
        <label className="mt-4 flex items-center gap-2 px-2 text-xs text-ink-muted">
          <input type="checkbox" checked={promo} onChange={(event) => setPromo(event.target.checked)} />
          Use HubSpot&apos;s current promotional price ($7 per seat instead of the regular $20)
        </label>
      ) : null}
      <details className="mt-4 px-2 text-xs leading-relaxed text-ink-muted">
        <summary className="cursor-pointer font-semibold text-navy-800">
          Where these prices come from (checked {PRICES_CHECKED})
        </summary>
        <ul className="mt-2 space-y-1.5">
          {apps.map((app) => (
            <li key={app.id}>
              <a href={app.source} target="_blank" rel="noopener noreferrer" className="font-semibold text-navy-700 underline">
                {app.name} {app.plan}
              </a>
              : {app.basis}.{app.note ? ` ${app.note}` : ""}
            </li>
          ))}
        </ul>
        <p className="mt-2">
          These are published list prices read from each vendor&apos;s own pricing page, not quotes. Taxes,
          add-ons, onboarding fees and negotiated discounts are not included, and vendors change prices, so
          confirm with each vendor before deciding. MyTaskly prices come live from our plans list.
        </p>
      </details>
    </div>
  );
}
