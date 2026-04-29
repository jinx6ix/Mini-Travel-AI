// lib/engine.ts
import {
  DESTINATIONS, PACKAGES, SCORING_WEIGHTS, REGION_META,
  type Destination, type Package, type EARegion,
} from "@/data/knowledge-base";

export interface UserInput {
  regions: EARegion[];
  days: number;
  budget_usd: number;
  interests: string[];
  group_size: number;
  season?: "high" | "low";
  trip_name?: string;
}

export interface ScoredActivity {
  name: string; type: string[]; duration: number; cost_usd: number;
  rating: number; notes?: string; emoji: string; score: number;
}

export interface ItineraryDay {
  day: number; theme: string; destination: Destination;
  activities: ScoredActivity[]; accommodation: Destination["accommodations"][0] | null;
  meal_plan: string; day_cost: number; country: string;
}

export interface ItineraryResult {
  summary: {
    name: string; days: number; nights: number; regions: EARegion[];
    interests: string[]; group_size: number; budget_usd: number;
    estimated_activity_cost: number; estimated_total: number;
    budget_status: "on_budget" | "over_budget";
    destinations_visited: string[]; countries_visited: string[];
    generated_at: string;
  };
  itinerary: ItineraryDay[];
  suggested_packages: Package[];
  ai_notes: string[];
  highlights: string[];
}

// ── Scoring ───────────────────────────────────────────────────────────────────
function scoreActivity(act: any, interests: string[], bpd: number): number {
  const m = act.type.filter((t: string) => interests.includes(t)).length;
  if (!m) return 0;
  const iScore = m * SCORING_WEIGHTS.interest_match;
  const rScore = (act.rating || 4) * SCORING_WEIGHTS.rating;
  const bScore = act.cost_usd <= bpd ? SCORING_WEIGHTS.budget_fit
    : act.cost_usd <= bpd * 1.4 ? SCORING_WEIGHTS.budget_fit * 0.4 : 0;
  return Math.round((iScore + rScore + bScore) * 10) / 10;
}

function scoreDestination(dest: Destination, interests: string[], bpd: number): number {
  const overlap = dest.tags.filter(t => interests.includes(t)).length;
  const avg = dest.activities.reduce((s, a) => s + scoreActivity(a, interests, bpd), 0)
    / Math.max(dest.activities.length, 1);
  return Math.round((overlap * 5 + avg) * 10) / 10;
}

function emoji(types: string[]): string {
  if (types.includes("gorillas")) return "🦍";
  if (types.includes("migration")) return "🦬";
  if (types.includes("primates")) return "🐒";
  if (types.includes("marine")) return "🐠";
  if (types.includes("diving")) return "🤿";
  if (types.includes("geology")) return "🌋";
  if (types.includes("extreme")) return "🔥";
  if (types.includes("wildlife")) return "🦁";
  if (types.includes("birds")) return "🦜";
  if (types.includes("hiking")) return "🥾";
  if (types.includes("culture")) return "🏘";
  if (types.includes("history")) return "🏛";
  if (types.includes("luxury")) return "🎈";
  if (types.includes("photography")) return "📷";
  if (types.includes("beach")) return "🏖";
  if (types.includes("food")) return "☕";
  if (types.includes("nature")) return "🌿";
  return "⭐";
}

function topActivities(
  dest: Destination, interests: string[], budget: number, limit: number, used: Set<string>
): ScoredActivity[] {
  return dest.activities
    .filter(a => !used.has(a.name))
    .map(a => ({ ...a, score: scoreActivity(a, interests, budget), emoji: a.emoji || emoji(a.type) }))
    .filter(a => a.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}

// ── Package matching ──────────────────────────────────────────────────────────
function matchPackages(input: UserInput): Package[] {
  const { regions, days, budget_usd, interests, group_size } = input;
  return PACKAGES.filter(pkg => {
    const regionOk = pkg.region === "multi"
      || regions.includes(pkg.region as EARegion)
      || regions.length === 0;
    const daysOk = Math.abs(pkg.days - days) <= 3;
    const interestOk = pkg.tags.some(t => interests.includes(t));
    const p = pkg.price_usd_per_person;
    const prices = [
      p.two_pax, p.four_pax, p.six_pax, p.from,
      p.high_season?.two_pax, p.low_season?.two_pax,
    ].filter((x): x is number => typeof x === "number");
    const minPrice = prices.length ? Math.min(...prices) : Infinity;
    const budgetOk = minPrice === Infinity || minPrice * group_size <= budget_usd * 1.5;
    return regionOk && daysOk && interestOk && budgetOk;
  }).slice(0, 4);
}

// ── AI Notes ──────────────────────────────────────────────────────────────────
function buildNotes(input: UserInput, budgetStatus: string, days: ItineraryDay[]): string[] {
  const { interests, regions } = input;
  const notes: string[] = [];
  const countryList = Array.from(new Set(days.map(d => d.country)));

  if (interests.includes("gorillas")) {
    if (regions.includes("uganda")) notes.push("Uganda gorilla permits cost $800pp and must be booked 3–6 months in advance through the Uganda Wildlife Authority (UWA). Jun–Sep dry season is peak — book further ahead. Porter hire ($15) is highly recommended for the physical trek.");
    if (regions.includes("rwanda")) notes.push("Rwanda gorilla permits cost $1,500pp — the most expensive but most accessible. Only 2.5 hrs from Kigali airport. Book 6–12 months ahead for Jun–Sep peak. The luxury lodges (Bisate, Singita Kwitonda) need 12+ months advance notice.");
  }
  if (interests.includes("migration")) notes.push("The Great Wildebeest Migration: Calving in southern Serengeti/Ndutu Jan–Mar. Heading north Apr–Jun. Mara/Talek river crossings in Kenya's Masai Mara Jul–Oct. Returning south Nov–Dec. For river crossings, plan 2–3 full days at the crossing points — the moment is unpredictable but always worth waiting for.");
  if (interests.includes("geology") || regions.includes("ethiopia")) notes.push("The Danakil Depression tour (Ethiopia) requires mandatory armed security escort — this is included in package prices. Tours run Oct–Mar ONLY due to extreme heat (50°C+). Yellow fever vaccination is required for Ethiopia entry.");
  if (regions.includes("djibouti")) notes.push("Djibouti whale shark season is Nov–Feb in the Gulf of Tadjoura. Lac Assal and Lac Abbé are half-day excursions from Djibouti City — highly recommended to combine both in a 3-day Djibouti visit.");
  if (countryList.length > 1) notes.push(`Your itinerary spans ${countryList.join(", ")}. The East African Tourist Visa ($100) covers Kenya, Uganda and Rwanda on a single visa — great value if your route includes these three countries.`);
  if (interests.includes("wildlife") && (regions.includes("kenya") || regions.includes("tanzania"))) notes.push("For the absolute best photography light, plan game drives at 0530–0930hrs (golden hour) and 1600–1900hrs. Midday is the least productive — most animals rest in shade. A good driver-guide who understands photography positioning is worth requesting specifically.");
  if (interests.includes("birds")) notes.push("East Africa is a birder's paradise: 1,000+ species across the region. Uganda's Bwindi has 23 Albertine Rift endemics. Tarangire NP has Africa's best overall birding (1,000+ recorded). The shoebill stork at Uganda's Mabamba Wetland is one of Africa's most sought-after species.");
  if (budgetStatus === "over_budget") notes.push("Your selected interests slightly exceed the activity budget. Shared safari vehicles (vs private) reduce costs 25–40%. Budget-tier tented camps offer excellent wildlife access at a fraction of luxury lodge prices. Consider cutting one destination and spending more time in fewer places — quality over quantity.");
  if (regions.includes("zanzibar")) notes.push("Zanzibar dives and snorkel trips are significantly cheaper booked locally vs. through a tour operator ($30–50 vs $80–100). Mnemba Atoll is the premium dive site — book through reputable operators (One Ocean or Dive 710). Whale shark season is Nov–Mar near Chwaka Bay.");
  if (regions.includes("ethiopia")) notes.push("Ethiopian domestic flights (Ethiopian Airlines) are essential for a circuit — Addis→Lalibela→Gondar→Danakil area (Mekele) covers the key sites. Overland is possible but adds days. Book domestic flights early — limited seats. A licensed guide is legally required for Danakil and strongly recommended for Lalibela.");

  return notes;
}

// ── Highlights ────────────────────────────────────────────────────────────────
function buildHighlights(days: ItineraryDay[], interests: string[]): string[] {
  const highlights: string[] = [];
  const seen = new Set<string>();
  for (const day of days) {
    for (const act of day.activities) {
      if (act.score >= 25 && !seen.has(act.name)) {
        highlights.push(`${act.emoji} ${act.name} — ${day.destination.label}`);
        seen.add(act.name);
        if (highlights.length >= 6) return highlights;
      }
    }
  }
  return highlights;
}

// ── Hub detection ─────────────────────────────────────────────────────────────
function getHub(region: EARegion): string {
  const hubs: Record<EARegion, string> = {
    kenya: "nairobi", tanzania: "arusha", zanzibar: "zanzibar_town",
    uganda: "kampala", rwanda: "kigali", ethiopia: "addis_ababa",
    djibouti: "djibouti_city", eritrea: "asmara", burundi: "bujumbura",
    south_sudan: "juba", somalia: "somaliland",
  };
  return hubs[region] || "nairobi";
}

// ── Main generator ────────────────────────────────────────────────────────────
export function generateItinerary(input: UserInput): ItineraryResult {
  const { regions, days, budget_usd, interests, group_size, trip_name } = input;
  const bpd = budget_usd / days;

  const primaryRegion = regions[0] || "kenya";
  const hubId = getHub(primaryRegion);
  const hubDest = DESTINATIONS[hubId];

  // Filter + score destinations
  const scored = Object.values(DESTINATIONS)
    .filter(d => {
      const regionOk = regions.length === 0 || regions.includes(d.region as EARegion);
      const interestOk = d.tags.some(t => interests.includes(t));
      return regionOk && interestOk && d.id !== hubId;
    })
    .map(d => ({ ...d, _score: scoreDestination(d, interests, bpd) }))
    .sort((a, b) => b._score - a._score);

  const itinerary: ItineraryDay[] = [];
  const usedNames = new Set<string>();

  // Day 1 — Arrival
  const arrivalActs = topActivities(hubDest, interests, bpd * 0.6, 2, usedNames);
  arrivalActs.forEach(a => usedNames.add(a.name));
  itinerary.push({
    day: 1, theme: `Arrival — ${hubDest.label}`,
    destination: hubDest, country: hubDest.country,
    activities: [
      { name: `International arrival & hotel check-in`, type: ["logistics"], duration: 2,
        cost_usd: 0, rating: 5, score: 0, emoji: "✈️" },
      ...arrivalActs,
    ],
    accommodation: hubDest.accommodations[0] || null,
    meal_plan: "Dinner at leisure — hotel restaurant recommended",
    day_cost: arrivalActs.reduce((s, a) => s + a.cost_usd, 0),
  });

  // Middle days
  const middleDays = Math.max(0, days - (days > 1 ? 2 : 1));
  let di = 0, cur: (typeof scored)[0] | null = null, daysHere = 0;
  const MAX = regions.length > 1 ? 3 : 2;

  for (let i = 0; i < middleDays; i++) {
    if (!cur || daysHere >= MAX) {
      if (di < scored.length) { cur = scored[di++]; daysHere = 0; }
    }
    if (!cur) break;

    const isFirst = daysHere === 0;
    const acts = topActivities(cur, interests, bpd, isFirst ? 2 : 3, usedNames);
    acts.forEach(a => usedNames.add(a.name));

    const allActs: ScoredActivity[] = isFirst
      ? [{ name: `Road/air transfer to ${cur.label}`, type: ["logistics"], duration: 3,
           cost_usd: 0, rating: 5, score: 0, emoji: "🚗" }, ...acts]
      : acts;

    itinerary.push({
      day: itinerary.length + 1,
      theme: isFirst ? `En route to ${cur.label}` : `Full day — ${cur.label}`,
      destination: cur, country: cur.country,
      activities: allActs,
      accommodation: cur.accommodations[0] || null,
      meal_plan: isFirst ? "Lunch en route · Dinner at camp/lodge" : "Full board (Breakfast, Lunch & Dinner)",
      day_cost: acts.reduce((s, a) => s + a.cost_usd, 0),
    });
    daysHere++;
  }

  // Last day
  if (days > 1) {
    itinerary.push({
      day: days, theme: `Departure — return to ${hubDest.label}`,
      destination: hubDest, country: hubDest.country,
      activities: [
        { name: `Return transfer to ${hubDest.label}`, type: ["logistics"],
          duration: 3, cost_usd: 0, rating: 5, score: 0, emoji: "🚗" },
        { name: "Airport check-in & international departure", type: ["logistics"],
          duration: 2, cost_usd: 0, rating: 5, score: 0, emoji: "✈️" },
      ],
      accommodation: null,
      meal_plan: "Breakfast at hotel · Packed lunch if required",
      day_cost: 0,
    });
  }

  const totalCost = itinerary.reduce((s, d) => s + d.day_cost, 0);
  const accomEst = (days - 1) * 100;
  const estTotal = totalCost + accomEst;
  const budgetStatus = estTotal <= budget_usd ? "on_budget" : "over_budget";
  const visited = Array.from(new Set(itinerary.map(d => d.destination.label)));
  const countries = Array.from(new Set(itinerary.map(d => d.country)));
  const regionLabel = regions.map(r => REGION_META[r]?.label).join(" · ");

  return {
    summary: {
      name: trip_name || `${days}-Day ${regionLabel || "East Africa"} Safari`,
      days, nights: days - 1, regions, interests, group_size,
      budget_usd, estimated_activity_cost: Math.round(totalCost),
      estimated_total: Math.round(estTotal),
      budget_status: budgetStatus,
      destinations_visited: visited, countries_visited: countries,
      generated_at: new Date().toISOString(),
    },
    itinerary,
    suggested_packages: matchPackages(input),
    ai_notes: buildNotes(input, budgetStatus, itinerary),
    highlights: buildHighlights(itinerary, interests),
  };
}
