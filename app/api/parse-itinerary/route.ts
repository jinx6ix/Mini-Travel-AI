// app/api/parse-itinerary/route.ts
// ROBUST multi-strategy extractor
// Strategy for URL mode:
//   1. Direct fetch (works for open sites)
//   2. Google Cache fetch (works for many blocked / JS-rendered sites)
//   3. DuckDuckGo text search for the URL domain + path
//   4. Deep rule-based parser on whatever text was retrieved
//   5. Return "blocked" with clear copy-paste instructions for the user
//
// No API key required. Add ANTHROPIC_API_KEY to .env.local for richer AI extraction.

import { NextRequest, NextResponse } from "next/server";

// ─── Prompt ──────────────────────────────────────────────────────────────────
const EXTRACTION_PROMPT = `You are an East African safari data specialist.
Extract ALL structured itinerary data from the text below.

Return ONLY valid JSON — no markdown, no backticks, no preamble:
{
  "destinations": [
    {
      "id": "snake_case_id",
      "label": "Full Display Name",
      "country": "Country Name",
      "region": "kenya|tanzania|zanzibar|uganda|rwanda|ethiopia|djibouti|eritrea|burundi|south_sudan|somalia",
      "tags": ["wildlife","nature","culture","adventure","gorillas","primates","migration","photography","luxury","birds","history","beach","diving","conservation","food","geology","family","extreme"],
      "description": "2-3 sentence description from the text",
      "best_time": "best visiting season if mentioned",
      "getting_there": "transport info if mentioned",
      "accommodations": [
        { "name": "Camp/Lodge Name", "type": "tented_camp|lodge|hotel|resort|camp|guesthouse", "tier": "budget|mid|luxury", "url": "", "notes": "" }
      ],
      "activities": [
        { "name": "Activity Name", "type": ["interest_tags"], "duration": 3, "cost_usd": 0, "rating": 4.7, "notes": "details from text", "emoji": "🦁" }
      ]
    }
  ],
  "package": {
    "id": "pkg_snake_case",
    "name": "Full Package Name",
    "source": "Company Name",
    "source_url": "",
    "source_contact": "",
    "days": 6, "nights": 5,
    "region": "kenya|tanzania|zanzibar|uganda|rwanda|ethiopia|djibouti|eritrea|burundi|south_sudan|somalia|multi",
    "tags": ["interest_tags"],
    "route": ["destination_id_1","destination_id_2"],
    "highlights": [
      "Day 1: full description of what happens on day 1",
      "Day 2: full description of day 2 activities and accommodation"
    ],
    "price_usd_per_person": {
      "two_pax": 1500, "four_pax": 1300, "six_pax": 1200,
      "single_supplement": 300,
      "note": "use this field if pricing is complex or missing"
    },
    "meal_plan": "exact meal plan from text e.g. Nil Day 1, Full board Days 2–5",
    "includes": ["list every included item from the text"],
    "excludes": ["list every excluded item from the text"],
    "season_notes": "seasonal pricing or availability notes",
    "tip_guideline": "tipping recommendation if mentioned",
    "important_notes": ["any booking requirements, permit info, health requirements"]
  },
  "summary": "2-sentence human-readable summary of what was extracted"
}

Rules:
- Extract EVERYTHING from the text — all days, all accommodations, all activities, all prices
- Do NOT invent data not in the text. If price is missing use: {"note": "Quote on request"}
- Activity cost_usd: 0 if free or included in package price
- Activity rating: estimate 4.0–5.0 from description sentiment if not stated
- Emojis: 🦁 wildlife, 🦍 gorillas, 🐒 primates, 🦬 migration, 🌿 nature, 🏛 history,
  🏘 culture, 🥾 hiking/trekking, 📷 photography, 🎈 luxury, 🏖 beach, 🤿 diving,
  🌋 geology, 🦜 birds, ☕ food/coffee, 💧 water/waterfall, 🚗 game drive`;

// ─── HTML → clean text ────────────────────────────────────────────────────────
function htmlToText(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<nav[\s\S]*?<\/nav>/gi, " ")
    .replace(/<footer[\s\S]*?<\/footer>/gi, " ")
    .replace(/<header[\s\S]*?<\/header>/gi, " ")
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, " ")
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s{3,}/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

// ─── Fetch helpers ────────────────────────────────────────────────────────────
const HEADERS = {
  "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
  "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
  "Accept-Language": "en-US,en;q=0.9",
};

async function tryDirectFetch(url: string): Promise<string | null> {
  try {
    const res = await fetch(url, {
      headers: HEADERS,
      signal: AbortSignal.timeout(12000),
    });
    if (!res.ok) return null;
    const html = await res.text();
    const text = htmlToText(html);
    return text.length > 300 ? text.substring(0, 12000) : null;
  } catch {
    return null;
  }
}

async function tryGoogleCache(url: string): Promise<string | null> {
  try {
    const cacheUrl = `https://webcache.googleusercontent.com/search?q=cache:${encodeURIComponent(url)}`;
    const res = await fetch(cacheUrl, {
      headers: HEADERS,
      signal: AbortSignal.timeout(10000),
    });
    if (!res.ok) return null;
    const html = await res.text();
    const text = htmlToText(html);
    return text.length > 300 ? text.substring(0, 12000) : null;
  } catch {
    return null;
  }
}

async function tryDDGSearch(url: string): Promise<string | null> {
  try {
    // Extract domain + path as search query
    const parsed = new URL(url);
    const query = `site:${parsed.hostname} ${parsed.pathname.replace(/[_/-]/g, " ").replace(/\s+/g, " ").trim()} safari itinerary`;
    const ddgUrl = `https://api.duckduckgo.com/?q=${encodeURIComponent(query)}&format=json&no_html=1&skip_disambig=1`;
    const res = await fetch(ddgUrl, {
      headers: { "Accept": "application/json" },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return null;
    const data = await res.json();
    const parts = [
      data.AbstractText || "",
      data.Answer || "",
      ...(data.RelatedTopics || []).slice(0, 8).map((t: any) => t.Text || ""),
    ].filter(Boolean).join("\n\n");
    return parts.length > 100 ? parts.substring(0, 8000) : null;
  } catch {
    return null;
  }
}

async function tryBingSearch(query: string): Promise<string | null> {
  // Use Bing HTML search (no key needed, scrape snippets)
  try {
    const bingUrl = `https://www.bing.com/search?q=${encodeURIComponent(query)}&count=10`;
    const res = await fetch(bingUrl, {
      headers: HEADERS,
      signal: AbortSignal.timeout(10000),
    });
    if (!res.ok) return null;
    const html = await res.text();
    // Extract <p> and <li> text from results
    const snippets: string[] = [];
    const pMatches = html.match(/<p[^>]*>([\s\S]*?)<\/p>/g) || [];
    pMatches.slice(0, 30).forEach(p => {
      const t = htmlToText(p).trim();
      if (t.length > 40) snippets.push(t);
    });
    return snippets.join("\n\n").substring(0, 8000) || null;
  } catch {
    return null;
  }
}

// ─── Deep rule-based parser (fallback) ───────────────────────────────────────
function deepRuleParser(text: string, sourceUrl = ""): any {
  const t = text.toLowerCase();
  const result: any = { destinations: [], summary: "" };

  // Detect region
  const regionMap: [string, string][] = [
    ["serengeti", "tanzania"], ["ngorongoro", "tanzania"], ["tarangire", "tanzania"],
    ["kilimanjaro", "tanzania"], ["arusha", "tanzania"], ["zanzibar", "zanzibar"],
    ["masai mara", "kenya"], ["mara", "kenya"], ["amboseli", "kenya"],
    ["samburu", "kenya"], ["nairobi", "kenya"], ["nakuru", "kenya"],
    ["tsavo", "kenya"], ["laikipia", "kenya"], ["ol pejeta", "kenya"],
    ["bwindi", "uganda"], ["queen elizabeth", "uganda"], ["murchison", "uganda"],
    ["kampala", "uganda"], ["kibale", "uganda"], ["kidepo", "uganda"],
    ["volcanoes", "rwanda"], ["kigali", "rwanda"], ["nyungwe", "rwanda"],
    ["lalibela", "ethiopia"], ["simien", "ethiopia"], ["danakil", "ethiopia"],
    ["addis", "ethiopia"], ["gondar", "ethiopia"],
    ["djibouti", "djibouti"], ["lac assal", "djibouti"],
    ["asmara", "eritrea"], ["massawa", "eritrea"],
    ["bujumbura", "burundi"], ["tanganyika", "burundi"],
  ];

  let region = "kenya";
  const detectedDests: string[] = [];
  for (const [kw, r] of regionMap) {
    if (t.includes(kw)) {
      region = r;
      if (!detectedDests.includes(kw)) detectedDests.push(kw);
    }
  }

  // Extract days/nights
  const daysMatch = text.match(/(\d+)\s*days?\s*[/\\|,]\s*(\d+)\s*nights?/i)
    || text.match(/(\d+)\s*days?/i);
  const days = daysMatch ? parseInt(daysMatch[1]) : 5;
  const nights = daysMatch?.[2] ? parseInt(daysMatch[2]) : days - 1;

  // Extract company name
  const companyPatterns = [
    /(?:by|from|with|©|copyright)\s+([A-Z][a-zA-Z\s&]+(?:Safari|Adventures?|Tours?|Travel|Expeditions?|Africa)[s]?)/,
    /([A-Z][a-zA-Z\s&]+(?:Safari|Adventures?|Tours?|Travel|Expeditions?)[s]?)\s+(?:presents?|offers?|is)/i,
  ];
  let company = "Tour Operator";
  for (const pat of companyPatterns) {
    const m = text.match(pat);
    if (m) { company = m[1].trim(); break; }
  }

  // Extract price
  const pricePatterns = [
    /(?:USD|US\$|\$)\s*([\d,]+)\s*(?:per person|pp|\/person)/i,
    /(?:price|cost|rate|from)\s*:?\s*(?:USD|US\$|\$)\s*([\d,]+)/i,
    /(?:USD|US\$|\$)\s*([\d,]+)/,
  ];
  let price: number | null = null;
  for (const pat of pricePatterns) {
    const m = text.match(pat);
    if (m) { price = parseInt(m[1].replace(/,/g, "")); break; }
  }

  // Extract accommodations
  const accomPatterns = [
    /(?:stay(?:ing)?|check[- ]in|overnight)\s+(?:at|in)\s+(?:the\s+)?([A-Z][^\n.]{5,50}(?:Camp|Lodge|Hotel|Resort|Inn|Villa|Tent))/g,
    /([A-Z][a-zA-Z\s&']+(?:Camp|Lodge|Hotel|Resort|Tented Camp|Safari Camp))/g,
  ];
  const accommodations: any[] = [];
  const seenAccom = new Set<string>();
  for (const pat of accomPatterns) {
    let m;
    while ((m = pat.exec(text)) !== null) {
      const name = m[1].trim();
      if (!seenAccom.has(name) && name.length < 60) {
        seenAccom.add(name);
        const tl = name.toLowerCase();
        const tier = tl.includes("luxury") || tl.includes("premium") ? "luxury"
          : tl.includes("budget") || tl.includes("basic") ? "budget" : "mid";
        const type = tl.includes("camp") || tl.includes("tent") ? "tented_camp"
          : tl.includes("lodge") ? "lodge" : "hotel";
        accommodations.push({ name, type, tier, url: "", notes: "" });
      }
    }
  }

  // Extract day-by-day highlights
  const dayPattern = /Day\s+(\d+)[:\s–-]+([^\n]{10,200})/gi;
  const highlights: string[] = [];
  let dm;
  while ((dm = dayPattern.exec(text)) !== null) {
    highlights.push(`Day ${dm[1]}: ${dm[2].trim().replace(/\s+/g, " ")}`);
    if (highlights.length >= 10) break;
  }

  // Extract activities from text
  const activityKeywords = [
    { kws: ["game drive", "game viewing", "game watch"], name: "Game drive", type: ["wildlife","nature"], emoji: "🚗", rating: 4.8 },
    { kws: ["balloon safari", "hot air balloon"], name: "Hot air balloon safari", type: ["luxury","adventure"], emoji: "🎈", rating: 5.0 },
    { kws: ["gorilla trek", "gorilla track"], name: "Gorilla trekking", type: ["gorillas","wildlife"], emoji: "🦍", rating: 5.0 },
    { kws: ["chimp track", "chimpanzee"], name: "Chimpanzee tracking", type: ["primates","wildlife"], emoji: "🐒", rating: 4.7 },
    { kws: ["boat cruise", "boat ride", "boat trip"], name: "Boat cruise", type: ["wildlife","nature"], emoji: "⛵", rating: 4.6 },
    { kws: ["nature walk", "bush walk", "forest walk", "guided walk"], name: "Guided nature walk", type: ["nature","adventure"], emoji: "🥾", rating: 4.6 },
    { kws: ["cultural visit", "maasai village", "village visit"], name: "Cultural village visit", type: ["culture","history"], emoji: "🏘", rating: 4.5 },
    { kws: ["bird watch", "birding"], name: "Bird watching", type: ["birds","nature"], emoji: "🦜", rating: 4.5 },
    { kws: ["crater", "ngorongoro"], name: "Ngorongoro Crater game drive", type: ["wildlife","nature","photography"], emoji: "🌋", rating: 5.0 },
    { kws: ["migration", "wildebeest"], name: "Wildebeest Migration viewing", type: ["migration","wildlife"], emoji: "🦬", rating: 5.0 },
    { kws: ["waterfall", "falls"], name: "Waterfall visit", type: ["nature","adventure"], emoji: "💧", rating: 4.5 },
    { kws: ["snorkel", "diving", "dive"], name: "Snorkeling / diving", type: ["diving","marine"], emoji: "🤿", rating: 4.7 },
    { kws: ["beach", "swimming"], name: "Beach & swimming", type: ["beach","relaxation"], emoji: "🏖", rating: 4.6 },
  ];

  const extractedActivities: any[] = [];
  for (const act of activityKeywords) {
    if (act.kws.some(kw => t.includes(kw))) {
      extractedActivities.push({
        name: act.name,
        type: act.type,
        duration: 3,
        cost_usd: 0,
        rating: act.rating,
        notes: "Extracted from itinerary text",
        emoji: act.emoji,
      });
    }
  }

  // Extract included / excluded items
  const includesSection = text.match(/(?:included|what'?s included)[:\s\n]([\s\S]{0,800})(?:excluded|not included|what'?s not)/i)?.[1] || "";
  const excludesSection = text.match(/(?:excluded|not included|what'?s not included)[:\s\n]([\s\S]{0,600})/i)?.[1] || "";

  function extractListItems(block: string): string[] {
    return block.split(/[•\n\r,]/)
      .map(s => s.replace(/^[-*✓✗·]+\s*/, "").trim())
      .filter(s => s.length > 5 && s.length < 120)
      .slice(0, 12);
  }

  // Extract meal plan
  const mealMatch = text.match(/meal\s*plan[:\s]+([^\n.]{5,100})/i)
    || text.match(/((?:full board|half board|bed and breakfast|b&b|lunch|dinner|breakfast)[^.\n]{0,80})/i);
  const mealPlan = mealMatch ? mealMatch[1].trim() : "As per itinerary";

  // Extract package name
  const titleMatch = text.match(/^([A-Z][^\n]{10,80}(?:safari|tour|package|expedition|adventure)[^\n]*)/im)
    || text.match(/(\d+\s*days?[^\n]{5,60}(?:safari|tour|kenya|tanzania|uganda|rwanda)[^\n]*)/i);
  const packageName = titleMatch ? titleMatch[1].trim() : `${days}-Day ${region.charAt(0).toUpperCase() + region.slice(1)} Safari`;

  // Build destination entries from detected keywords
  const destMap: Record<string, { label: string; country: string; tags: string[] }> = {
    "nairobi":        { label: "Nairobi", country: "Kenya", tags: ["city","culture","wildlife","gateway"] },
    "masai mara":     { label: "Masai Mara National Reserve", country: "Kenya", tags: ["wildlife","nature","migration","big_five"] },
    "amboseli":       { label: "Amboseli National Park", country: "Kenya", tags: ["wildlife","nature","photography","elephants"] },
    "samburu":        { label: "Samburu Game Reserve", country: "Kenya", tags: ["wildlife","nature","northern_endemics"] },
    "nakuru":         { label: "Lake Nakuru National Park", country: "Kenya", tags: ["wildlife","birds","nature"] },
    "tsavo":          { label: "Tsavo National Park", country: "Kenya", tags: ["wildlife","nature","adventure"] },
    "ol pejeta":      { label: "Ol Pejeta Conservancy", country: "Kenya", tags: ["wildlife","conservation","rhino"] },
    "serengeti":      { label: "Serengeti National Park", country: "Tanzania", tags: ["wildlife","migration","nature","big_five"] },
    "ngorongoro":     { label: "Ngorongoro Conservation Area", country: "Tanzania", tags: ["wildlife","nature","luxury","UNESCO"] },
    "tarangire":      { label: "Tarangire National Park", country: "Tanzania", tags: ["wildlife","nature","elephants"] },
    "arusha":         { label: "Arusha", country: "Tanzania", tags: ["city","culture","gateway"] },
    "zanzibar":       { label: "Zanzibar", country: "Tanzania (Zanzibar)", tags: ["beach","culture","history","diving"] },
    "bwindi":         { label: "Bwindi Impenetrable Forest", country: "Uganda", tags: ["gorillas","primates","wildlife","hiking"] },
    "queen elizabeth":{ label: "Queen Elizabeth National Park", country: "Uganda", tags: ["wildlife","nature","primates"] },
    "murchison":      { label: "Murchison Falls National Park", country: "Uganda", tags: ["wildlife","nature","waterfall"] },
    "volcanoes":      { label: "Volcanoes National Park", country: "Rwanda", tags: ["gorillas","primates","luxury"] },
    "kigali":         { label: "Kigali", country: "Rwanda", tags: ["city","history","culture"] },
    "lalibela":       { label: "Lalibela", country: "Ethiopia", tags: ["history","culture","religion","UNESCO"] },
    "simien":         { label: "Simien Mountains", country: "Ethiopia", tags: ["hiking","wildlife","nature","adventure"] },
    "danakil":        { label: "Danakil Depression", country: "Ethiopia", tags: ["geology","extreme","adventure"] },
  };

  const builtDests = detectedDests.slice(0, 6).map(kw => {
    const meta = destMap[kw];
    if (!meta) return null;
    const id = kw.replace(/\s+/g, "_");
    return {
      id, label: meta.label, country: meta.country, region,
      tags: meta.tags,
      description: `${meta.label} — a key destination on this ${days}-day itinerary.`,
      best_time: "",
      getting_there: "",
      accommodations: accommodations.slice(0, 2),
      activities: extractedActivities.slice(0, 4),
    };
  }).filter(Boolean);

  result.destinations = builtDests;
  result.package = {
    id: `pkg_${packageName.toLowerCase().replace(/[^a-z0-9]/g, "_").substring(0, 30)}_${Date.now()}`,
    name: packageName,
    source: company,
    source_url: sourceUrl,
    source_contact: "",
    days, nights, region,
    tags: Array.from(new Set(builtDests.flatMap((d: any) => d?.tags || []))).slice(0, 6),
    route: builtDests.map((d: any) => d?.id).filter(Boolean),
    highlights: highlights.length ? highlights : [`${days}-day safari through ${region}`],
    price_usd_per_person: price ? { two_pax: price, note: `From $${price}pp — verify current pricing with operator` } : { note: "Quote on request — visit operator website for current pricing" },
    meal_plan: mealPlan,
    includes: extractListItems(includesSection),
    excludes: extractListItems(excludesSection),
    season_notes: "",
    tip_guideline: "",
    important_notes: ["Prices and availability should be confirmed directly with the operator before booking"],
  };

  result.summary = `Extracted ${days}-day ${region} safari package from ${company}. ${builtDests.length} destinations and ${extractedActivities.length} activities identified. Prices should be verified with the operator.`;
  return result;
}

// ─── AI extraction (if key available) ────────────────────────────────────────
async function aiExtract(text: string, sourceUrl: string): Promise<any | null> {
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) return null;

  try {
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": key,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 4000,
        messages: [{
          role: "user",
          content: `${EXTRACTION_PROMPT}\n\nSOURCE: ${sourceUrl}\n\n---\n${text}`,
        }],
      }),
    });
    if (!res.ok) return null;
    const data = await res.json();
    const raw = data.content.filter((b: any) => b.type === "text").map((b: any) => b.text).join("");
    const match = raw.match(/\{[\s\S]*\}/);
    if (!match) return null;
    return JSON.parse(match[0]);
  } catch {
    return null;
  }
}

// ─── Main handler ─────────────────────────────────────────────────────────────
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { mode, query, url, text } = body;

    // ── PASTE TEXT mode ──────────────────────────────────────────────────────
    if (mode === "text") {
      if (!text || text.trim().length < 50)
        return NextResponse.json({ success: false, error: "Not enough text to extract from." });

      const content = text.substring(0, 12000);
      const aiResult = await aiExtract(content, "pasted text");
      const result = aiResult || deepRuleParser(content, "pasted text");
      return NextResponse.json({ success: true, data: result, source: "Pasted text", method: aiResult ? "ai" : "rule-based" });
    }

    // ── SEARCH mode ──────────────────────────────────────────────────────────
    if (mode === "search") {
      if (!query?.trim())
        return NextResponse.json({ success: false, error: "Enter a search query." });

      // Try DuckDuckGo instant answers
      let searchText = "";
      try {
        const ddg = await fetch(
          `https://api.duckduckgo.com/?q=${encodeURIComponent(query + " safari itinerary price")}&format=json&no_html=1&skip_disambig=1`,
          { headers: { Accept: "application/json" }, signal: AbortSignal.timeout(8000) }
        );
        if (ddg.ok) {
          const d = await ddg.json();
          searchText = [
            d.AbstractText || "",
            d.Answer || "",
            ...(d.RelatedTopics || []).slice(0, 10).map((t: any) => t.Text || ""),
            ...(d.Results || []).slice(0, 5).map((t: any) => t.Text || ""),
          ].filter(Boolean).join("\n\n");
        }
      } catch { /* continue */ }

      // Supplement with Bing snippets if DDG was sparse
      if (searchText.length < 500) {
        const bingText = await tryBingSearch(query + " safari itinerary prices days");
        if (bingText) searchText += "\n\n" + bingText;
      }

      if (!searchText || searchText.length < 100) {
        return NextResponse.json({
          success: false,
          error: "No useful results found for this query. Try being more specific, e.g. include the operator name and country.",
        });
      }

      const content = searchText.substring(0, 10000);
      const aiResult = await aiExtract(content, `search: ${query}`);
      const result = aiResult || deepRuleParser(content, `search: ${query}`);
      return NextResponse.json({ success: true, data: result, source: `Search: ${query}`, method: aiResult ? "ai" : "rule-based" });
    }

    // ── URL mode ─────────────────────────────────────────────────────────────
    if (mode === "url") {
      if (!url?.trim())
        return NextResponse.json({ success: false, error: "Enter a URL." });

      let content: string | null = null;
      let fetchMethod = "";

      // 1. Direct fetch
      content = await tryDirectFetch(url);
      if (content) fetchMethod = "direct";

      // 2. Google Cache
      if (!content) {
        content = await tryGoogleCache(url);
        if (content) fetchMethod = "google_cache";
      }

      // 3. DDG search for this specific URL / page title
      if (!content) {
        try {
          const parsed = new URL(url);
          const pathQuery = parsed.pathname
            .replace(/[_/-]+/g, " ").replace(/\.(html?|php|asp)$/i, "").trim();
          const siteQuery = `${parsed.hostname} ${pathQuery} safari itinerary days prices`;
          content = await tryDDGSearch(url);
          if (!content) {
            const bingText = await tryBingSearch(siteQuery);
            content = bingText;
          }
          if (content) fetchMethod = "web_search";
        } catch { /* invalid URL */ }
      }

      // 4. If we got content — extract
      if (content && content.length > 200) {
        const aiResult = await aiExtract(content, url);
        const result = aiResult || deepRuleParser(content, url);
        return NextResponse.json({
          success: true,
          data: result,
          source: url,
          method: aiResult ? "ai" : "rule-based",
          fetch_method: fetchMethod,
        });
      }

      // 5. Site is fully blocked — return helpful instructions
      return NextResponse.json({
        success: false,
        blocked: true,
        error: "This site blocks automated access (robots.txt or firewall).",
        instructions: {
          message: "This website prevents automated fetching. Here's how to add it manually:",
          steps: [
            `Open ${url} in your browser`,
            "Select all text on the page (Ctrl+A / Cmd+A)",
            "Copy it (Ctrl+C / Cmd+C)",
            "Switch to the Train page and select '📋 Paste text' mode",
            "Paste and click Extract"
          ],
          tip: "Works best if you copy the full page text including the day-by-day itinerary, accommodation names and pricing table.",
          blocked_url: url,
        },
      });
    }

    return NextResponse.json({ success: false, error: "Invalid mode. Use: search | url | text" });
  } catch (err) {
    console.error("Parse error:", err);
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 });
  }
}
