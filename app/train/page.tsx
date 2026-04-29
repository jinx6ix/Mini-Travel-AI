"use client";
import { useState } from "react";

interface SearchResult { title: string; url: string; snippet: string; }
interface ExtractedData {
  destinations?: any[]; package?: any;
  summary?: string; error?: string;
}

const SUGGESTED_QUERIES = [
  "Uganda gorilla trekking itinerary 5 days Bwindi prices 2025",
  "Rwanda Volcanoes gorilla trekking safari package prices 2025",
  "Ethiopia Danakil Depression Lalibela tour itinerary prices",
  "Djibouti whale shark Lake Assal safari itinerary 2025",
  "Zanzibar beach safari package Tanzania 7 days",
  "Kenya Tanzania combined safari itinerary 10 days prices",
  "Eritrea Asmara art deco travel itinerary",
  "Burundi Lake Tanganyika chimpanzee safari",
  "South Sudan Mundari cattle camp photography tour",
  "Somaliland Laas Geel cave paintings travel itinerary",
];

const KNOWN_OPERATORS = [
  { name: "Berleen Safaris Ltd", url: "https://berleensafaris.com", regions: "Kenya, Tanzania" },
  { name: "Jae Travel Expeditions", url: "https://www.jaetravel.co.ke", regions: "Kenya" },
  { name: "EASTCO Safaris", url: "https://www.eastafricansafari.net", regions: "Uganda, Kenya, Tanzania" },
  { name: "Go Gorilla Trekking", url: "https://www.gogorillatrekking.com", regions: "Uganda, Rwanda" },
  { name: "Encounter Africa", url: "https://encounterafrica.com", regions: "Rwanda, Uganda" },
  { name: "WorldSun Ethiopia Tours", url: "https://worldsunethiopiatours.com", regions: "Ethiopia" },
  { name: "Grand Holidays Ethiopia", url: "https://www.grandholidaysethiopia.com", regions: "Ethiopia" },
  { name: "Focus East Africa Tours", url: "https://www.focuseastafricatours.com", regions: "Multi-country" },
  { name: "Nature Trails Safaris", url: "https://www.naturetrailssafaris.com", regions: "Uganda" },
  { name: "Kazuri Safaris", url: "https://kazurisafaris.com", regions: "Tanzania" },
  { name: "SafariBookings", url: "https://www.safaribookings.com/itineraries", regions: "All East Africa" },
];

function CodeBlock({ content }: { content: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="relative">
      <button onClick={() => { navigator.clipboard.writeText(content); setCopied(true); setTimeout(() => setCopied(false), 2000); }}
        className="absolute top-3 right-3 text-xs px-2 py-1 rounded bg-stone-700 text-stone-300 hover:bg-stone-600 z-10">
        {copied ? "✓ Copied" : "Copy code"}
      </button>
      <pre className="bg-charcoal text-stone-300 rounded-xl p-4 pt-10 text-xs overflow-x-auto max-h-80 font-mono leading-relaxed">
        <code>{content}</code>
      </pre>
    </div>
  );
}

function destToTS(dest: any): string {
  return `  ${dest.id}: {
    id: "${dest.id}", label: "${dest.label}", country: "${dest.country}", region: "${dest.region}",
    tags: ${JSON.stringify(dest.tags)},
    description: "${(dest.description || "").replace(/"/g, '\\"')}",
    best_time: "${dest.best_time || ""}",
    getting_there: "${dest.getting_there || ""}",
    accommodations: ${JSON.stringify(dest.accommodations || [], null, 2).split("\n").join("\n    ")},
    activities: ${JSON.stringify(dest.activities || [], null, 2).split("\n").join("\n    ")},
  },`;
}

function pkgToTS(pkg: any): string {
  return `  {
    id: "${pkg.id}", name: "${pkg.name}", source: "${pkg.source}",
    source_url: "${pkg.source_url || ""}", source_contact: "${pkg.source_contact || ""}",
    days: ${pkg.days}, nights: ${pkg.nights}, region: "${pkg.region}",
    tags: ${JSON.stringify(pkg.tags || [])},
    route: ${JSON.stringify(pkg.route || [])},
    highlights: ${JSON.stringify(pkg.highlights || [], null, 2).split("\n").join("\n    ")},
    price_usd_per_person: ${JSON.stringify(pkg.price_usd_per_person || {}, null, 2).split("\n").join("\n    ")},
    meal_plan: "${pkg.meal_plan || ""}",
    includes: ${JSON.stringify(pkg.includes || [], null, 2).split("\n").join("\n    ")},
    excludes: ${JSON.stringify(pkg.excludes || [], null, 2).split("\n").join("\n    ")},
    tip_guideline: "${pkg.tip_guideline || ""}",
    important_notes: ${JSON.stringify(pkg.important_notes || [])},
  },`;
}

export default function TrainPage() {
  const [query, setQuery] = useState("");
  const [url, setUrl] = useState("");
  const [mode, setMode] = useState<"search" | "url" | "paste">("search");
  const [pastedText, setPastedText] = useState("");
  const [loading, setLoading] = useState(false);
  const [extracted, setExtracted] = useState<ExtractedData | null>(null);
  const [tab, setTab] = useState<"summary" | "destinations" | "package" | "code">("summary");

  async function handleSearch() {
    if (!query.trim()) return;
    setLoading(true); setExtracted(null);
    try {
      const res = await fetch("/api/parse-itinerary", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode: "search", query }),
      });
      const json = await res.json();
      if (json.success) setExtracted(json.data);
      else setExtracted({ error: json.error || "Extraction failed" });
    } catch { setExtracted({ error: "Network error" }); }
    setLoading(false);
  }

  async function handleUrl() {
    if (!url.trim()) return;
    setLoading(true); setExtracted(null);
    try {
      const res = await fetch("/api/parse-itinerary", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode: "url", url }),
      });
      const json = await res.json();
      if (json.success) setExtracted(json.data);
      else setExtracted({ error: json.error || "Extraction failed" });
    } catch { setExtracted({ error: "Network error" }); }
    setLoading(false);
  }

  async function handlePaste() {
    if (!pastedText.trim()) return;
    setLoading(true); setExtracted(null);
    try {
      const res = await fetch("/api/parse-itinerary", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode: "text", text: pastedText }),
      });
      const json = await res.json();
      if (json.success) setExtracted(json.data);
      else setExtracted({ error: json.error || "Extraction failed" });
    } catch { setExtracted({ error: "Network error" }); }
    setLoading(false);
  }

  const destCode = extracted?.destinations?.map(destToTS).join("\n\n") || "";
  const pkgCode = extracted?.package ? pkgToTS(extracted.package) : "";
  const fullCode = `// ─── Add to DESTINATIONS in data/knowledge-base.ts ───\n${destCode}\n\n// ─── Add to PACKAGES array in data/knowledge-base.ts ───\n${pkgCode}`;

  return (
    <main className="relative z-10 min-h-screen">
      <header className="border-b border-stone-200/60 bg-white/50 backdrop-blur-sm sticky top-0 z-20">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
          <a href="/" className="flex items-center gap-3 hover:opacity-70 transition-opacity">
            <span className="text-2xl">🌍</span>
            <div>
              <h1 className="font-display font-bold text-charcoal text-lg leading-none">Safari AI</h1>
              <p className="text-[11px] text-stone-400">East Africa — All Countries</p>
            </div>
          </a>
          <span className="text-xs bg-savanna-50 text-savanna-700 border border-savanna-200 px-3 py-1 rounded-full font-medium">
            📚 Train the AI
          </span>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-10">
        <div className="mb-8">
          <h2 className="font-display text-4xl font-bold text-charcoal mb-2">Train with any itinerary</h2>
          <p className="text-stone-500 text-base max-w-2xl">
            Search globally for safari itineraries, paste a URL from any tour operator, or paste raw itinerary text.
            The AI extracts structured data — copy the code directly into your knowledge base.
          </p>
        </div>

        {/* How it works */}
        <div className="grid grid-cols-3 gap-3 mb-8">
          {[
            { n:"01", title:"Find an itinerary", desc:"Search, paste a URL or copy text from any East Africa tour operator" },
            { n:"02", title:"AI extracts data", desc:"Engine reads the content and structures destinations, activities and pricing" },
            { n:"03", title:"Copy code", desc:"Paste the generated TypeScript into data/knowledge-base.ts — done" },
          ].map(s => (
            <div key={s.n} className="safari-card p-4">
              <p className="font-mono text-savanna-400 text-sm mb-2">{s.n}</p>
              <p className="font-display font-semibold text-charcoal text-sm">{s.title}</p>
              <p className="text-xs text-stone-500 mt-1 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>

        {/* Mode selector */}
        <div className="flex gap-1 bg-white/60 border border-stone-200 rounded-xl p-1 mb-5">
          {[
            { id:"search", label:"🔍 Search globally" },
            { id:"url", label:"🌐 Paste a URL" },
            { id:"paste", label:"📋 Paste text" },
          ].map(m => (
            <button key={m.id} onClick={() => setMode(m.id as any)}
              className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-all ${mode === m.id ? "bg-charcoal text-dust" : "text-stone-500 hover:text-charcoal"}`}>
              {m.label}
            </button>
          ))}
        </div>

        {/* Search mode */}
        {mode === "search" && (
          <div className="safari-card p-5 mb-5">
            <label className="block text-xs font-semibold text-stone-500 uppercase tracking-widest mb-2">Search query</label>
            <div className="flex gap-2">
              <input type="text" value={query} onChange={e => setQuery(e.target.value)}
                onKeyDown={e => e.key === "Enter" && handleSearch()}
                placeholder="e.g. Uganda gorilla trekking 5 day itinerary prices 2025"
                className="flex-1 px-3 py-2.5 rounded-xl border border-stone-200 bg-white text-charcoal text-sm focus:outline-none focus:border-savanna-400 transition-all" />
              <button onClick={handleSearch} disabled={loading}
                className="px-5 py-2.5 rounded-xl bg-charcoal text-dust text-sm font-medium hover:bg-earth-800 transition-all disabled:opacity-50">
                {loading ? "Searching…" : "Search & Extract"}
              </button>
            </div>
            <div className="mt-3">
              <p className="text-[10px] font-semibold text-stone-400 uppercase tracking-widest mb-2">Suggested searches</p>
              <div className="flex flex-wrap gap-2">
                {SUGGESTED_QUERIES.map(q => (
                  <button key={q} onClick={() => { setQuery(q); }}
                    className="text-xs text-stone-500 bg-stone-100 hover:bg-stone-200 px-2.5 py-1 rounded-full transition-colors text-left">
                    {q}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* URL mode */}
        {mode === "url" && (
          <div className="safari-card p-5 mb-5">
            <label className="block text-xs font-semibold text-stone-500 uppercase tracking-widest mb-2">Tour operator URL</label>
            <div className="flex gap-2">
              <input type="url" value={url} onChange={e => setUrl(e.target.value)}
                placeholder="https://berleensafaris.com/itinerary-page"
                className="flex-1 px-3 py-2.5 rounded-xl border border-stone-200 bg-white text-charcoal text-sm focus:outline-none focus:border-savanna-400 transition-all" />
              <button onClick={handleUrl} disabled={loading}
                className="px-5 py-2.5 rounded-xl bg-charcoal text-dust text-sm font-medium hover:bg-earth-800 transition-all disabled:opacity-50">
                {loading ? "Fetching…" : "Fetch & Extract"}
              </button>
            </div>
          </div>
        )}

        {/* Paste text mode */}
        {mode === "paste" && (
          <div className="safari-card p-5 mb-5">
            <label className="block text-xs font-semibold text-stone-500 uppercase tracking-widest mb-2">
              Paste itinerary text
              <span className="ml-2 text-stone-300 font-normal normal-case tracking-normal">(from a PDF, email, website or doc)</span>
            </label>
            <textarea value={pastedText} onChange={e => setPastedText(e.target.value)} rows={10}
              placeholder="Paste any itinerary text here — day-by-day description, pricing tables, accommodation lists, includes/excludes..."
              className="w-full px-3 py-2.5 rounded-xl border border-stone-200 bg-white text-charcoal text-sm focus:outline-none focus:border-savanna-400 transition-all resize-none font-mono" />
            <button onClick={handlePaste} disabled={loading || !pastedText.trim()}
              className="mt-3 w-full py-3 rounded-xl bg-charcoal text-dust text-sm font-medium hover:bg-earth-800 transition-all disabled:opacity-50">
              {loading ? "Extracting…" : "Extract Structured Data"}
            </button>
          </div>
        )}

        {/* Known operators */}
        <div className="safari-card p-5 mb-8">
          <p className="text-xs font-semibold text-stone-500 uppercase tracking-widest mb-3">Known East African Tour Operators</p>
          <div className="grid sm:grid-cols-2 gap-2">
            {KNOWN_OPERATORS.map(op => (
              <div key={op.name} className="flex items-center justify-between gap-2 py-2 border-b border-stone-100 last:border-0">
                <div>
                  <p className="text-sm font-medium text-charcoal">{op.name}</p>
                  <p className="text-xs text-stone-400">{op.regions}</p>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => { setUrl(op.url); setMode("url"); }}
                    className="text-[10px] text-stone-500 bg-stone-100 hover:bg-stone-200 px-2 py-1 rounded-lg transition-colors">
                    Use URL
                  </button>
                  <a href={op.url} target="_blank" rel="noopener noreferrer"
                    className="text-[10px] text-savanna-600 hover:underline px-2 py-1">Visit ↗</a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Loading */}
        {loading && (
          <div className="safari-card p-10 text-center">
            <div className="w-10 h-10 rounded-full border-2 border-savanna-400 border-t-transparent animate-spin mx-auto mb-4" />
            <p className="font-display font-semibold text-charcoal">AI is reading and extracting…</p>
            <p className="text-sm text-stone-400 mt-1">Searching the web, reading content, structuring data</p>
          </div>
        )}

        {/* Result */}
        {extracted && !loading && (
          <div className="safari-card overflow-hidden">
            {(extracted as any).blocked ? (
              <div className="p-6">
                <div className="flex items-start gap-3 mb-4">
                  <span className="text-2xl">🔒</span>
                  <div>
                    <p className="font-display font-semibold text-charcoal">This site blocks automated access</p>
                    <p className="text-sm text-stone-500 mt-0.5">{(extracted as any).error}</p>
                  </div>
                </div>
                <div className="bg-savanna-50 border border-savanna-200 rounded-xl p-4">
                  <p className="text-sm font-semibold text-savanna-800 mb-3">✅ Easy fix — copy the page text manually:</p>
                  <ol className="space-y-2">
                    {((extracted as any).instructions?.steps || []).map((step: string, i: number) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="w-5 h-5 rounded-full bg-savanna-500 text-white text-xs flex items-center justify-center shrink-0 mt-0.5 font-bold">{i+1}</span>
                        <span className="text-sm text-savanna-900">{step}</span>
                      </li>
                    ))}
                  </ol>
                  {(extracted as any).instructions?.tip && (
                    <p className="text-xs text-savanna-700 mt-3 pt-3 border-t border-savanna-200">💡 {(extracted as any).instructions.tip}</p>
                  )}
                </div>
                <button onClick={() => { setMode("paste"); setExtracted(null); }}
                  className="mt-4 w-full py-3 rounded-xl bg-charcoal text-dust text-sm font-medium hover:bg-earth-800 transition-all">
                  Switch to Paste Text mode →
                </button>
              </div>
            ) : extracted.error ? (
              <div className="p-6">
                <p className="text-red-600 font-medium">❌ Extraction failed</p>
                <p className="text-sm text-red-500 mt-1">{extracted.error}</p>
                <p className="text-xs text-stone-400 mt-2">Try a different query, URL or paste the text directly.</p>
              </div>
            ) : (
              <>
                <div className="p-5 border-b border-stone-100 flex items-start justify-between gap-3">
                  <div>
                    <p className="font-display font-semibold text-charcoal">✅ Extraction complete</p>
                    {extracted.summary && <p className="text-sm text-stone-500 mt-0.5">{extracted.summary}</p>}
                  </div>
                  <div className="flex gap-2 shrink-0">
                    <span className="text-xs bg-mist-100 text-mist-700 border border-mist-200 px-2 py-1 rounded-full">
                      {extracted.destinations?.length || 0} destinations
                    </span>
                    {extracted.package && (
                      <span className="text-xs bg-savanna-50 text-savanna-700 border border-savanna-200 px-2 py-1 rounded-full">
                        1 package
                      </span>
                    )}
                  </div>
                </div>

                {/* Tabs */}
                <div className="flex border-b border-stone-100">
                  {["summary","destinations","package","code"].map(t => (
                    <button key={t} onClick={() => setTab(t as any)}
                      className={`flex-1 py-2.5 text-xs font-medium transition-colors capitalize ${tab === t ? "text-charcoal border-b-2 border-charcoal" : "text-stone-400 hover:text-stone-600"}`}>
                      {t === "code" ? "📋 Code to Copy" : t}
                    </button>
                  ))}
                </div>

                <div className="p-5">
                  {tab === "summary" && (
                    <div className="space-y-3">
                      {extracted.package && (
                        <div className="grid grid-cols-3 gap-3">
                          {[
                            { label:"Days", value:extracted.package.days },
                            { label:"Nights", value:extracted.package.nights },
                            { label:"Region", value:extracted.package.region },
                          ].map(m => (
                            <div key={m.label} className="bg-stone-50 rounded-xl p-3 text-center">
                              <p className="font-display text-xl font-bold text-charcoal">{m.value}</p>
                              <p className="text-[11px] text-stone-400">{m.label}</p>
                            </div>
                          ))}
                        </div>
                      )}
                      {extracted.package?.highlights && (
                        <div>
                          <p className="text-xs font-semibold text-stone-500 uppercase tracking-widest mb-2">Highlights</p>
                          <div className="space-y-1">
                            {extracted.package.highlights.map((h: string, i: number) => (
                              <div key={i} className="flex gap-2">
                                <span className="text-savanna-500 text-xs mt-0.5 shrink-0">✦</span>
                                <span className="text-xs text-stone-700">{h}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {tab === "destinations" && (
                    <div className="space-y-4">
                      {(extracted.destinations || []).map((dest: any) => (
                        <div key={dest.id} className="border border-stone-100 rounded-xl p-4">
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <p className="font-semibold text-charcoal">{dest.label}</p>
                              <p className="text-xs text-stone-400">{dest.country} · {dest.id}</p>
                            </div>
                            <div className="flex flex-wrap gap-1">
                              {(dest.tags || []).slice(0, 3).map((t: string) => (
                                <span key={t} className="text-[10px] bg-stone-100 text-stone-600 px-2 py-0.5 rounded-full">{t}</span>
                              ))}
                            </div>
                          </div>
                          <p className="text-xs text-stone-500 leading-relaxed">{dest.description}</p>
                          <div className="grid grid-cols-2 gap-2 mt-3 text-xs">
                            <div className="bg-stone-50 rounded-lg p-2">
                              <p className="font-medium text-stone-600 mb-1">Accommodations ({dest.accommodations?.length || 0})</p>
                              {(dest.accommodations || []).map((a: any, i: number) => (
                                <p key={i} className="text-stone-500 truncate">• {a.name}</p>
                              ))}
                            </div>
                            <div className="bg-stone-50 rounded-lg p-2">
                              <p className="font-medium text-stone-600 mb-1">Activities ({dest.activities?.length || 0})</p>
                              {(dest.activities || []).slice(0, 4).map((a: any, i: number) => (
                                <p key={i} className="text-stone-500 truncate">• {a.name}</p>
                              ))}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {tab === "package" && extracted.package && (
                    <div className="space-y-4">
                      <p className="font-display font-semibold text-charcoal">{extracted.package.name}</p>
                      {extracted.package.includes?.length && (
                        <div>
                          <p className="text-xs font-semibold text-stone-500 uppercase tracking-widest mb-2">Includes</p>
                          <div className="space-y-1">
                            {extracted.package.includes.map((item: string, i: number) => (
                              <div key={i} className="flex gap-2">
                                <span className="text-mist-500 text-xs mt-0.5">✓</span>
                                <span className="text-xs text-stone-700">{item}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                      {extracted.package.excludes?.length && (
                        <div>
                          <p className="text-xs font-semibold text-stone-500 uppercase tracking-widest mb-2">Excludes</p>
                          <div className="space-y-1">
                            {extracted.package.excludes.map((item: string, i: number) => (
                              <div key={i} className="flex gap-2">
                                <span className="text-red-400 text-xs mt-0.5">✗</span>
                                <span className="text-xs text-stone-500">{item}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {tab === "code" && (
                    <div className="space-y-4">
                      <div className="bg-savanna-50 border border-savanna-200 rounded-xl p-4 text-sm text-savanna-800">
                        <p className="font-semibold mb-1">How to add this data to your AI</p>
                        <p className="text-xs leading-relaxed">
                          1. Copy the code below<br />
                          2. Open <code className="bg-savanna-100 px-1 rounded">data/knowledge-base.ts</code><br />
                          3. Paste destinations inside <code className="bg-savanna-100 px-1 rounded">DESTINATIONS = {"{"} ... {"}"}</code><br />
                          4. Paste package inside <code className="bg-savanna-100 px-1 rounded">PACKAGES = [...]</code><br />
                          5. Save and restart dev server
                        </p>
                      </div>
                      <CodeBlock content={fullCode} />
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        )}

        <div className="mt-10 text-center">
          <a href="/" className="inline-flex items-center gap-2 text-sm text-stone-500 hover:text-charcoal transition-colors">
            ← Back to itinerary generator
          </a>
        </div>
      </div>
    </main>
  );
}
