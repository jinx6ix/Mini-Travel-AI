"use client";
import { useState } from "react";
import { INTEREST_OPTIONS, REGION_META, type EARegion } from "@/data/knowledge-base";
import type { ItineraryResult, ItineraryDay, ScoredActivity } from "@/lib/engine";

// ── Helpers ───────────────────────────────────────────────────────────────────
const fmt = (n: number) => `$${n.toLocaleString()}`;
const REGIONS = Object.entries(REGION_META) as [EARegion, typeof REGION_META[EARegion]][];

// ── Activity Row ─────────────────────────────────────────────────────────────
function ActivityRow({ act, index }: { act: ScoredActivity; index: number }) {
  const isLogistics = act.type?.includes("logistics");
  const maxScore = 5 * 5 + 5.0 * 3 + 2;
  const pct = act.score ? Math.min(100, Math.round((act.score / maxScore) * 100)) : 0;

  if (isLogistics) {
    return (
      <div className="flex items-center gap-3 py-2 opacity-50">
        <span className="text-lg w-7 shrink-0">{act.emoji}</span>
        <span className="text-sm text-stone-500 italic">{act.name}</span>
      </div>
    );
  }

  return (
    <div className="flex items-start gap-3 py-3 border-b border-stone-100 last:border-0"
      style={{ animationDelay: `${index * 50}ms` }}>
      <span className="text-xl w-8 shrink-0 mt-0.5">{act.emoji}</span>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-charcoal leading-snug">{act.name}</p>
        {act.notes && (
          <p className="text-xs text-stone-500 mt-1 leading-relaxed">{act.notes}</p>
        )}
        <div className="flex flex-wrap items-center gap-3 mt-1.5">
          {act.cost_usd > 0 && (
            <span className="text-xs font-mono font-semibold text-savanna-600 bg-savanna-50 px-2 py-0.5 rounded-full border border-savanna-200">
              {fmt(act.cost_usd)}/pp
            </span>
          )}
          {act.cost_usd === 0 && !isLogistics && (
            <span className="text-xs font-mono text-mist-600 bg-mist-50 px-2 py-0.5 rounded-full border border-mist-200">
              Included / Free
            </span>
          )}
          {act.rating > 0 && (
            <span className="text-xs text-stone-400">★ {act.rating}</span>
          )}
          {act.duration > 0 && (
            <span className="text-xs text-stone-400">⏱ {act.duration}h</span>
          )}
          {act.type.filter(t => !["logistics"].includes(t)).slice(0, 2).map(t => (
            <span key={t} className="text-[10px] text-stone-400 bg-stone-100 px-1.5 py-0.5 rounded-full capitalize">{t.replace("_", " ")}</span>
          ))}
        </div>
      </div>
      {act.score > 0 && (
        <div className="shrink-0 flex flex-col items-end gap-1">
          <div className="w-16 h-1.5 bg-stone-200 rounded-full overflow-hidden">
            <div className="h-full rounded-full bg-gradient-to-r from-savanna-500 to-savanna-400 transition-all duration-700"
              style={{ width: `${pct}%` }} />
          </div>
          <span className="text-[10px] font-mono text-stone-300">AI {pct}</span>
        </div>
      )}
    </div>
  );
}

// ── Day Card ─────────────────────────────────────────────────────────────────
function DayCard({ day, index }: { day: ItineraryDay; index: number }) {
  const [open, setOpen] = useState(index < 4);
  const totalCost = day.activities.filter(a => a.cost_usd > 0).reduce((s, a) => s + a.cost_usd, 0);

  return (
    <div className="day-card safari-card overflow-hidden" style={{ animationDelay: `${index * 70}ms` }}>
      <button onClick={() => setOpen(!open)}
        className="w-full flex items-center gap-4 p-5 text-left hover:bg-white/60 transition-colors group">
        {/* Day number */}
        <div className="w-10 h-10 rounded-full bg-charcoal text-dust flex items-center justify-center text-sm font-bold shrink-0 group-hover:bg-savanna-600 transition-colors">
          {day.day}
        </div>
        {/* Info */}
        <div className="flex-1 min-w-0">
          <p className="font-display font-semibold text-charcoal text-base leading-tight">{day.theme}</p>
          <div className="flex items-center gap-2 mt-0.5 flex-wrap">
            <span className="text-xs text-stone-500">{day.destination.label}</span>
            <span className="text-stone-300 text-xs">·</span>
            <span className="text-xs text-stone-500">{day.country}</span>
            {day.activities.filter(a => !a.type.includes("logistics")).length > 0 && (
              <>
                <span className="text-stone-300 text-xs">·</span>
                <span className="text-xs text-stone-400">
                  {day.activities.filter(a => !a.type.includes("logistics")).length} activities
                </span>
              </>
            )}
          </div>
        </div>
        {/* Cost + toggle */}
        <div className="flex items-center gap-3 shrink-0">
          {totalCost > 0 && (
            <span className="text-sm font-mono font-semibold text-savanna-600">{fmt(totalCost)}</span>
          )}
          <span className={`text-stone-400 text-lg font-light transition-transform duration-200 ${open ? "rotate-180" : ""}`}>
            ⌄
          </span>
        </div>
      </button>

      {open && (
        <div className="border-t border-stone-100">
          {/* Destination hero */}
          <div className="px-5 py-4 bg-stone-50/50">
            <p className="text-xs text-stone-600 leading-relaxed">{day.destination.description}</p>
            {(day.destination.best_time || day.destination.getting_there) && (
              <div className="flex flex-wrap gap-4 mt-2">
                {day.destination.best_time && (
                  <div className="flex items-start gap-1.5">
                    <span className="text-savanna-500 text-xs mt-0.5 shrink-0">🗓</span>
                    <p className="text-xs text-stone-500"><span className="font-medium">Best time:</span> {day.destination.best_time}</p>
                  </div>
                )}
                {day.destination.getting_there && (
                  <div className="flex items-start gap-1.5">
                    <span className="text-savanna-500 text-xs mt-0.5 shrink-0">✈️</span>
                    <p className="text-xs text-stone-500"><span className="font-medium">Getting there:</span> {day.destination.getting_there}</p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Activities */}
          <div className="px-5 py-2">
            <p className="text-[10px] font-semibold text-stone-400 uppercase tracking-widest mb-1">Activities</p>
            {day.activities.map((act, i) => <ActivityRow key={i} act={act} index={i} />)}
          </div>

          {/* Accommodation + meals */}
          <div className="px-5 pb-5 flex flex-wrap gap-3">
            {day.accommodation ? (
              <div className="flex items-start gap-2.5 bg-white border border-stone-200 rounded-xl px-3 py-2.5 max-w-sm">
                <span className="text-lg shrink-0">🏕</span>
                <div>
                  <p className="text-xs font-semibold text-charcoal">{day.accommodation.name}</p>
                  <div className="flex gap-1.5 mt-0.5">
                    <span className={`text-[10px] px-1.5 py-0.5 rounded-full border font-medium
                      ${day.accommodation.tier === "luxury" ? "bg-savanna-50 text-savanna-700 border-savanna-200"
                        : day.accommodation.tier === "budget" ? "bg-mist-50 text-mist-700 border-mist-200"
                        : "bg-stone-100 text-stone-600 border-stone-200"}`}>
                      {day.accommodation.tier}
                    </span>
                    <span className="text-[10px] text-stone-400 capitalize">{day.accommodation.type.replace("_", " ")}</span>
                  </div>
                  {day.accommodation.notes && (
                    <p className="text-[10px] text-stone-400 mt-1">{day.accommodation.notes}</p>
                  )}
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-2 bg-white border border-stone-200 rounded-xl px-3 py-2.5">
                <span className="text-lg">🏨</span>
                <span className="text-xs text-stone-500">No overnight stay</span>
              </div>
            )}
            <div className="flex items-center gap-2 bg-white border border-stone-200 rounded-xl px-3 py-2.5">
              <span className="text-lg">🍽</span>
              <span className="text-xs text-stone-600">{day.meal_plan}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ── Package Card ──────────────────────────────────────────────────────────────
function PackageCard({ pkg }: { pkg: any }) {
  const [open, setOpen] = useState(false);
  const p = pkg.price_usd_per_person;
  const lowestPrice = [p.two_pax, p.four_pax, p.from, p.high_season?.two_pax, p.low_season?.two_pax]
    .filter((x: any): x is number => typeof x === "number")[0];

  return (
    <div className="safari-card overflow-hidden">
      <button onClick={() => setOpen(!open)} className="w-full p-5 text-left hover:bg-white/60 transition-colors">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1">
            <p className="font-display font-semibold text-charcoal text-sm leading-snug">{pkg.name}</p>
            <p className="text-xs text-stone-400 mt-0.5">{pkg.source}</p>
          </div>
          <div className="text-right shrink-0">
            {lowestPrice ? (
              <p className="text-sm font-mono font-semibold text-savanna-600">
                {fmt(lowestPrice)}<span className="text-xs font-normal text-stone-400">/pp</span>
              </p>
            ) : (
              <p className="text-xs text-stone-400">Quote on request</p>
            )}
            <p className="text-[10px] text-stone-400 mt-0.5">{pkg.days}d / {pkg.nights}n</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-1 mt-2">
          {pkg.tags.slice(0, 4).map((t: string) => (
            <span key={t} className="text-[10px] bg-stone-100 text-stone-600 px-2 py-0.5 rounded-full capitalize">{t.replace("_", " ")}</span>
          ))}
        </div>
      </button>

      {open && (
        <div className="px-5 pb-5 border-t border-stone-100">
          {/* Highlights */}
          <div className="mt-4 space-y-1.5">
            {pkg.highlights.map((h: string, i: number) => (
              <div key={i} className="flex gap-2">
                <span className="text-savanna-500 text-xs mt-0.5 shrink-0">✦</span>
                <span className="text-xs text-stone-700 leading-relaxed">{h}</span>
              </div>
            ))}
          </div>
          {/* Includes / Excludes */}
          {(pkg.includes?.length || pkg.excludes?.length) && (
            <div className="grid grid-cols-2 gap-4 mt-4">
              {pkg.includes?.length && (
                <div>
                  <p className="text-[10px] font-semibold text-stone-400 uppercase tracking-widest mb-2">Included</p>
                  {pkg.includes.slice(0, 6).map((item: string, i: number) => (
                    <div key={i} className="flex gap-1.5 mb-1">
                      <span className="text-mist-500 text-xs shrink-0">✓</span>
                      <span className="text-xs text-stone-600 leading-snug">{item}</span>
                    </div>
                  ))}
                </div>
              )}
              {pkg.excludes?.length && (
                <div>
                  <p className="text-[10px] font-semibold text-stone-400 uppercase tracking-widest mb-2">Excluded</p>
                  {pkg.excludes.slice(0, 6).map((item: string, i: number) => (
                    <div key={i} className="flex gap-1.5 mb-1">
                      <span className="text-red-400 text-xs shrink-0">✗</span>
                      <span className="text-xs text-stone-500 leading-snug">{item}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
          {/* Important notes */}
          {pkg.important_notes?.length && (
            <div className="mt-4 bg-savanna-50 border border-savanna-200 rounded-xl p-3">
              <p className="text-[10px] font-semibold text-savanna-700 uppercase tracking-widest mb-2">Important Notes</p>
              {pkg.important_notes.map((n: string, i: number) => (
                <div key={i} className="flex gap-1.5 mb-1">
                  <span className="text-savanna-500 text-xs shrink-0">!</span>
                  <span className="text-xs text-savanna-800 leading-snug">{n}</span>
                </div>
              ))}
            </div>
          )}
          {pkg.tip_guideline && (
            <p className="text-xs text-stone-400 mt-3 pt-3 border-t border-stone-100">
              💡 Tip guideline: {pkg.tip_guideline}
            </p>
          )}
          {pkg.source_url && (
            <a href={pkg.source_url} target="_blank" rel="noopener noreferrer"
              className="inline-block mt-3 text-xs text-savanna-600 hover:underline">
              Visit {pkg.source} ↗
            </a>
          )}
        </div>
      )}
    </div>
  );
}

// ── Skeleton ──────────────────────────────────────────────────────────────────
function Skeleton() {
  return (
    <div className="space-y-4">
      <div className="safari-card p-5">
        <div className="skeleton h-7 w-64 rounded-lg mb-3" />
        <div className="grid grid-cols-4 gap-3">
          {[...Array(4)].map((_, i) => <div key={i} className="skeleton h-16 rounded-xl" />)}
        </div>
      </div>
      {[...Array(4)].map((_, i) => (
        <div key={i} className="safari-card p-5">
          <div className="flex gap-4">
            <div className="skeleton w-10 h-10 rounded-full" />
            <div className="flex-1">
              <div className="skeleton h-5 w-48 rounded mb-2" />
              <div className="skeleton h-3 w-32 rounded" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

// ── Main Page ─────────────────────────────────────────────────────────────────
export default function HomePage() {
  const [selectedRegions, setSelectedRegions] = useState<EARegion[]>(["kenya"]);
  const [days, setDays] = useState(7);
  const [budget, setBudget] = useState(2000);
  const [interests, setInterests] = useState<string[]>(["wildlife", "nature"]);
  const [groupSize, setGroupSize] = useState(2);
  const [season, setSeason] = useState<"high" | "low">("high");
  const [tripName, setTripName] = useState("");
  const [result, setResult] = useState<ItineraryResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [tab, setTab] = useState<"itinerary" | "packages" | "notes" | "highlights">("itinerary");

  function toggleRegion(r: EARegion) {
    setSelectedRegions(prev =>
      prev.includes(r)
        ? prev.length > 1 ? prev.filter(x => x !== r) : prev
        : [...prev, r]
    );
  }
  function toggleInterest(id: string) {
    setInterests(prev =>
      prev.includes(id)
        ? prev.length > 1 ? prev.filter(x => x !== id) : prev
        : [...prev, id]
    );
  }

  async function generate() {
    setLoading(true); setError(null); setResult(null); setTab("itinerary");
    try {
      const res = await fetch("/api/itinerary", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          regions: selectedRegions, days, budget_usd: budget,
          interests, group_size: groupSize, season, trip_name: tripName,
        }),
      });
      const json = await res.json();
      if (!json.success) setError((json.errors || [json.error]).join(", "));
      else {
        setResult(json.data);
        setTimeout(() => document.getElementById("result")?.scrollIntoView({ behavior: "smooth" }), 100);
      }
    } catch { setError("Failed to connect. Please try again."); }
    finally { setLoading(false); }
  }

  return (
    <main className="relative z-10 min-h-screen">
      {/* ── Header ── */}
      <header className="border-b border-stone-200/60 bg-white/50 backdrop-blur-sm sticky top-0 z-20 no-print">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-2xl">🌍</span>
            <div>
              <h1 className="font-display font-bold text-charcoal text-lg leading-none">Safari AI</h1>
              <p className="text-[11px] text-stone-400">East Africa — All Countries</p>
            </div>
          </div>
          <div className="flex items-center gap-2 flex-wrap justify-end">
            {selectedRegions.slice(0, 3).map(r => (
              <span key={r} className="text-[10px] px-2 py-1 rounded-full border font-medium"
                style={{ background: REGION_META[r].color + "15", color: REGION_META[r].color, borderColor: REGION_META[r].color + "40" }}>
                {REGION_META[r].flag} {REGION_META[r].label}
              </span>
            ))}
            {selectedRegions.length > 3 && (
              <span className="text-[10px] text-stone-400">+{selectedRegions.length - 3} more</span>
            )}
            <a href="/train" className="text-[10px] bg-charcoal text-dust px-2 py-1 rounded-full font-medium hover:opacity-80 transition-opacity ml-1">
              📚 Train AI
            </a>
          </div>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 py-8">
        {/* ── Hero ── */}
        <div className="text-center mb-10">
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-charcoal leading-tight mb-3">
            All of East Africa,<br />
            <span className="italic text-savanna-500">planned by AI</span>
          </h2>
          <p className="text-stone-500 text-base max-w-xl mx-auto">
            Kenya · Tanzania · Uganda · Rwanda · Ethiopia · Zanzibar · Djibouti · Eritrea · Burundi · South Sudan · Somaliland
          </p>
        </div>

        {/* ── FORM ── */}
        <div className="safari-card p-6 mb-8 no-print">

          {/* Region selector */}
          <div className="mb-6">
            <label className="block text-xs font-semibold text-stone-500 uppercase tracking-widest mb-3">
              Countries / Regions
              <span className="ml-2 text-stone-300 font-normal normal-case tracking-normal">(select one or more)</span>
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {REGIONS.map(([id, meta]) => {
                const active = selectedRegions.includes(id);
                return (
                  <button key={id} onClick={() => toggleRegion(id)}
                    className={`text-left p-3 rounded-xl border-2 transition-all ${active
                      ? "border-charcoal bg-charcoal text-dust"
                      : "border-stone-200 hover:border-stone-300 text-charcoal"}`}>
                    <p className="text-sm font-semibold">{meta.flag} {meta.label}</p>
                    <p className={`text-xs mt-0.5 leading-tight ${active ? "text-stone-400" : "text-stone-400"}`}>
                      {meta.tagline}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Days / Budget / Group / Season */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
            {[
              { label: "Days", key: "days", val: days, set: setDays, min: 1, max: 30, step: 1 },
              { label: "Budget (USD)", key: "budget", val: budget, set: setBudget, min: 200, max: 50000, step: 200 },
              { label: "Group size", key: "group", val: groupSize, set: setGroupSize, min: 1, max: 30, step: 1 },
            ].map(f => (
              <div key={f.key}>
                <label className="block text-xs font-semibold text-stone-500 uppercase tracking-widest mb-2">{f.label}</label>
                <input type="number" min={f.min} max={f.max} step={f.step} value={f.val}
                  onChange={e => f.set(Number(e.target.value))}
                  className="w-full px-3 py-2.5 rounded-xl border border-stone-200 bg-white text-charcoal text-sm font-mono focus:outline-none focus:border-savanna-400 focus:ring-2 focus:ring-savanna-100 transition-all" />
              </div>
            ))}
            <div>
              <label className="block text-xs font-semibold text-stone-500 uppercase tracking-widest mb-2">Season</label>
              <select value={season} onChange={e => setSeason(e.target.value as any)}
                className="w-full px-3 py-2.5 rounded-xl border border-stone-200 bg-white text-charcoal text-sm focus:outline-none focus:border-savanna-400 transition-all">
                <option value="high">High season</option>
                <option value="low">Low / shoulder</option>
              </select>
            </div>
          </div>

          {/* Interests */}
          <div className="mb-6">
            <label className="block text-xs font-semibold text-stone-500 uppercase tracking-widest mb-3">
              Interests
              <span className="ml-2 text-stone-300 font-normal normal-case tracking-normal">(pick all that apply)</span>
            </label>
            <div className="flex flex-wrap gap-2">
              {INTEREST_OPTIONS.map(opt => (
                <button key={opt.id} onClick={() => toggleInterest(opt.id)}
                  className={`tag-pill ${interests.includes(opt.id) ? "active" : "inactive"}`}>
                  {opt.emoji} {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Trip name */}
          <div className="mb-6">
            <label className="block text-xs font-semibold text-stone-500 uppercase tracking-widest mb-2">
              Trip name <span className="font-normal text-stone-300 normal-case tracking-normal">(optional)</span>
            </label>
            <input type="text" value={tripName} onChange={e => setTripName(e.target.value)}
              placeholder="e.g. Gorilla & Migration Safari — East Africa 2026"
              className="w-full px-3 py-2.5 rounded-xl border border-stone-200 bg-white text-charcoal text-sm focus:outline-none focus:border-savanna-400 focus:ring-2 focus:ring-savanna-100 transition-all" />
          </div>

          {/* Generate */}
          <button onClick={generate} disabled={loading}
            className="w-full py-4 rounded-xl bg-charcoal text-dust font-display font-bold text-lg hover:bg-earth-800 active:scale-[0.99] transition-all disabled:opacity-50 disabled:cursor-not-allowed">
            {loading ? "Building your East Africa itinerary…" : "Generate Full Itinerary ↗"}
          </button>
          {error && (
            <p className="mt-3 text-sm text-red-600 bg-red-50 border border-red-200 rounded-xl px-4 py-3">{error}</p>
          )}
        </div>

        {/* ── RESULT ── */}
        <div id="result">
          {loading && <Skeleton />}
          {result && !loading && (
            <div className="space-y-6">
              {/* Summary card */}
              <div className="safari-card p-6">
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div>
                    <h2 className="font-display text-2xl font-bold text-charcoal leading-tight">{result.summary.name}</h2>
                    <p className="text-sm text-stone-500 mt-1">
                      {result.summary.days} days · {result.summary.nights} nights · {result.summary.group_size} travellers
                    </p>
                  </div>
                  <span className={`shrink-0 text-xs font-semibold px-3 py-1.5 rounded-full ${result.summary.budget_status === "on_budget" ? "budget-ok" : "budget-over"}`}>
                    {result.summary.budget_status === "on_budget" ? "✓ Within budget" : "⚠ Slightly over budget"}
                  </span>
                </div>

                {/* Stats grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
                  {[
                    { label: "Countries", value: result.summary.countries_visited.length.toString() },
                    { label: "Destinations", value: result.summary.destinations_visited.length.toString() },
                    { label: "Activity cost", value: fmt(result.summary.estimated_activity_cost) },
                    { label: "Est. total", value: fmt(result.summary.estimated_total) },
                  ].map(m => (
                    <div key={m.label} className="bg-stone-50 rounded-xl p-3 text-center">
                      <p className="font-display text-2xl font-bold text-charcoal">{m.value}</p>
                      <p className="text-[11px] text-stone-400 mt-0.5">{m.label}</p>
                    </div>
                  ))}
                </div>

                {/* Countries + route */}
                <div className="mb-4">
                  <p className="text-[10px] font-semibold text-stone-400 uppercase tracking-widest mb-2">Countries</p>
                  <div className="flex flex-wrap gap-1.5">
                    {result.summary.countries_visited.map(c => (
                      <span key={c} className="text-xs bg-charcoal text-dust px-2.5 py-1 rounded-full font-medium">{c}</span>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-[10px] font-semibold text-stone-400 uppercase tracking-widest mb-2">Route</p>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {result.summary.destinations_visited.map((d, i) => (
                      <div key={d} className="flex items-center gap-1.5">
                        <span className="text-xs border border-stone-300 text-stone-600 px-2 py-0.5 rounded-full">{d}</span>
                        {i < result.summary.destinations_visited.length - 1 && (
                          <span className="text-stone-300 text-xs">→</span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Tabs */}
              <div className="flex gap-1 bg-white/60 backdrop-blur-sm border border-stone-200 rounded-xl p-1 no-print">
                {[
                  { id: "itinerary", label: `📅 Itinerary (${result.itinerary.length} days)` },
                  { id: "highlights", label: `⭐ Highlights (${result.highlights.length})` },
                  { id: "packages", label: `📦 Packages (${result.suggested_packages.length})` },
                  { id: "notes", label: `💡 Expert Notes (${result.ai_notes.length})` },
                ].map(t => (
                  <button key={t.id} onClick={() => setTab(t.id as any)}
                    className={`flex-1 py-2 px-2 rounded-lg text-xs font-medium transition-all ${tab === t.id
                      ? "bg-charcoal text-dust shadow-sm"
                      : "text-stone-500 hover:text-charcoal"}`}>
                    {t.label}
                  </button>
                ))}
              </div>

              {/* Itinerary tab */}
              {tab === "itinerary" && (
                <div className="space-y-4">
                  {result.itinerary.map((day, i) => <DayCard key={day.day} day={day} index={i} />)}
                </div>
              )}

              {/* Highlights tab */}
              {tab === "highlights" && (
                <div className="safari-card p-6">
                  <h3 className="font-display text-xl font-bold text-charcoal mb-5">Top Experiences on Your Trip</h3>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {result.highlights.map((h, i) => (
                      <div key={i} className="flex items-start gap-3 bg-stone-50 rounded-xl p-4">
                        <span className="text-xl shrink-0">{h.split(" ")[0]}</span>
                        <p className="text-sm text-charcoal font-medium leading-snug">{h.slice(h.indexOf(" ") + 1)}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Packages tab */}
              {tab === "packages" && (
                <div className="space-y-4">
                  {result.suggested_packages.length > 0 ? (
                    <>
                      <p className="text-sm text-stone-500">
                        These ready-made packages closely match your preferences — bookable directly with the operator.
                      </p>
                      {result.suggested_packages.map(pkg => <PackageCard key={pkg.id} pkg={pkg} />)}
                    </>
                  ) : (
                    <div className="safari-card p-10 text-center">
                      <p className="text-stone-400 text-sm">No matching packages for this exact combination. Try adjusting days or regions.</p>
                    </div>
                  )}
                </div>
              )}

              {/* Notes tab */}
              {tab === "notes" && (
                <div className="safari-card p-6">
                  <h3 className="font-display text-xl font-bold text-charcoal mb-5">Expert Notes & Recommendations</h3>
                  <div className="space-y-5">
                    {result.ai_notes.map((note, i) => (
                      <div key={i} className="flex gap-4">
                        <span className="font-mono text-savanna-400 text-sm mt-0.5 shrink-0">{String(i + 1).padStart(2, "0")}</span>
                        <p className="text-sm text-stone-700 leading-relaxed">{note}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Print */}
              <div className="flex justify-end gap-3 no-print">
                <button onClick={() => window.print()}
                  className="flex items-center gap-2 px-4 py-2 text-sm border border-stone-200 rounded-xl hover:bg-stone-50 text-stone-600 transition-colors">
                  🖨 Print / PDF
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <footer className="mt-16 pb-8 text-center no-print">
          <div className="border-t border-stone-200 pt-8">
            <p className="text-sm font-display italic text-stone-400 mb-2">
              "Live life with no excuses, travel with no regret"
            </p>
            <p className="text-xs text-stone-300">
              Safari AI · 11 East African countries · Powered by rule-based scoring engine
            </p>
          </div>
        </footer>
      </div>
    </main>
  );
}
