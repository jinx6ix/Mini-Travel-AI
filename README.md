# 🦁 Safari AI — Complete East Africa Itinerary Generator

AI-powered safari itinerary generator covering **all 11 East African countries**.
No API key required for the core generator.

---

## Countries Covered

| Country | Highlights |
|---------|-----------|
| 🇰🇪 Kenya | Big Five, Great Migration, Masai Mara, Amboseli, Samburu |
| 🇹🇿 Tanzania | Serengeti, Ngorongoro, Tarangire, Kilimanjaro |
| 🇹🇿 Zanzibar | White beaches, Stone Town, whale sharks, diving |
| 🇺🇬 Uganda | Gorilla trekking (Bwindi), chimps, Murchison Falls, Queen Elizabeth NP |
| 🇷🇼 Rwanda | Gorilla trekking (Volcanoes NP), Nyungwe canopy, Kigali |
| 🇪🇹 Ethiopia | Danakil Depression, Lalibela churches, Simien Mountains, Addis Ababa |
| 🇩🇯 Djibouti | Whale sharks, Lac Assal, Lac Abbé, Red Sea diving |
| 🇪🇷 Eritrea | Asmara art deco (UNESCO), Massawa Red Sea coast |
| 🇧🇮 Burundi | Lake Tanganyika, chimps, Rusizi hippos |
| 🇸🇸 South Sudan | Mundari cattle camps, Boma NP, Nile River |
| 🇸🇴 Somaliland | Laas Geel cave art, Berbera beach, Hargeisa camel market |

---

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Open in browser
open http://localhost:3000
```

**No `.env` file needed** for the core generator — it runs entirely on your backend.

---

## Pages

| Route | Description |
|-------|-------------|
| `/` | Main itinerary generator |
| `/train` | Search + extract new itinerary data (no API key needed) |

---

## How the AI Works

```
User selects regions + interests + budget
    ↓
Rule-based filter: match destinations to regions and interests
    ↓
Scoring engine: rank activities and destinations
    Score = (Interest Match × 5) + (Rating × 3) + (Budget Fit × 2)
    ↓
Itinerary builder: hub → top destinations → departure
    ↓
Package matcher: find real bookable tours matching the plan
    ↓
Expert notes: contextual advice (permits, seasons, visas, logistics)
```

---

## Project Structure

```
safari-nextjs/
├── app/
│   ├── api/
│   │   ├── itinerary/route.ts        ← POST /api/itinerary
│   │   └── parse-itinerary/route.ts  ← POST /api/parse-itinerary
│   ├── train/page.tsx                ← Train the AI page
│   ├── page.tsx                      ← Main generator UI
│   ├── layout.tsx
│   └── globals.css
├── data/
│   └── knowledge-base.ts             ← ALL destinations, activities, packages
├── lib/
│   └── engine.ts                     ← Core AI engine
├── package.json
└── README.md
```

---

## API Reference

### POST /api/itinerary

```json
{
  "regions": ["kenya", "tanzania"],
  "days": 10,
  "budget_usd": 4000,
  "interests": ["wildlife", "migration", "culture"],
  "group_size": 2,
  "season": "high",
  "trip_name": "East Africa Dream Safari 2026"
}
```

**Valid regions:** `kenya` `tanzania` `zanzibar` `uganda` `rwanda` `ethiopia` `djibouti` `eritrea` `burundi` `south_sudan` `somalia`

**Valid interests:** `wildlife` `gorillas` `primates` `migration` `nature` `birds` `culture` `history` `adventure` `photography` `luxury` `beach` `diving` `conservation` `food` `geology` `family` `extreme`

**Response:**
```json
{
  "success": true,
  "data": {
    "summary": { "name", "days", "nights", "countries_visited", "budget_status", ... },
    "itinerary": [{ "day", "theme", "destination", "activities", "accommodation", "meal_plan" }],
    "suggested_packages": [...],
    "ai_notes": [...],
    "highlights": [...]
  }
}
```

---

## Training the AI

### Option 1: Manual (recommended for accuracy)
Edit `data/knowledge-base.ts` directly — add to `DESTINATIONS` and `PACKAGES`.

**Adding a destination:**
```typescript
new_place: {
  id: "new_place",
  label: "Display Name",
  country: "Uganda",
  region: "uganda",   // kenya|tanzania|zanzibar|uganda|rwanda|ethiopia|djibouti|eritrea|burundi|south_sudan|somalia
  tags: ["wildlife", "gorillas", "nature"],
  description: "2-3 sentence description...",
  best_time: "Jun–Sep and Dec–Feb",
  getting_there: "4 hr drive from Kampala",
  accommodations: [
    { name: "Camp Name", type: "tented_camp", tier: "mid", url: "https://...", notes: "Full board." }
  ],
  activities: [
    {
      name: "Gorilla trekking",
      type: ["gorillas", "wildlife", "hiking"],
      duration: 8,
      cost_usd: 800,
      rating: 5.0,
      notes: "$800 permit. Book months ahead.",
      emoji: "🦍"
    }
  ]
}
```

**Adding a package:**
```typescript
{
  id: "pkg_unique_id",
  name: "Package Name",
  source: "Operator Name",
  source_url: "https://operator.com",
  days: 5, nights: 4,
  region: "uganda",
  tags: ["gorillas", "wildlife", "nature"],
  route: ["kampala", "bwindi", "bwindi", "kampala"],
  highlights: ["Day 1: ...", "Day 2: Gorilla trek..."],
  price_usd_per_person: { two_pax: 2000, four_pax: 1800, single_supplement: 300 },
  meal_plan: "Full board Days 1–4",
  includes: ["Transport", "Accommodation", "Meals", "Park fees"],
  excludes: ["Gorilla permit ($800pp)", "International flights"],
  tip_guideline: "$10–15/day to guide",
}
```

### Option 2: AI-powered (/train page)
1. Go to `http://localhost:3000/train`
2. Search for an itinerary, paste a URL, or paste text
3. Click Extract → copy the generated TypeScript
4. Paste into `data/knowledge-base.ts`

For richer AI extraction, add to `.env.local`:
```
ANTHROPIC_API_KEY=sk-ant-...
```

---

## Real Packages in the Knowledge Base

| Package | Operator | Days | Region |
|---------|----------|------|--------|
| 01 Day Maasai Mara Day Trip | Jae Travel | 1 | Kenya |
| Masai Mara is Calling (Mara Maisha) | Berleen Safaris | 4 | Kenya |
| Best of Kenya 7 Days Budget Shared | Jae Travel | 7 | Kenya |
| 13 Days Grand Kenya Safari | Berleen Safaris | 13 | Kenya |
| Serengeti Finest | Berleen Safaris | 4 | Tanzania |
| Tanzania Essential — The Serengeti | Berleen Safaris | 4 | Tanzania |
| 6 Days Tanzania Northern Circuit | Berleen Safaris | 6 | Tanzania |
| Ultimate Tanzania Safari | Berleen Safaris | 6 | Tanzania |
| 4 Days Bwindi Gorilla Trek | Go Gorilla Trekking | 4 | Uganda |
| 6 Days Uganda Wildlife & Gorillas | EASTCO Safaris | 6 | Uganda |
| 3 Days Rwanda Gorilla Trek | Encounter Africa | 3 | Rwanda |
| 7 Days Ethiopia — Danakil, Simien & Lalibela | WorldSun Ethiopia | 7 | Ethiopia |
| 10 Days Kenya + Uganda Multi-Country | Focus EA Tours | 10 | Multi |

---

## Deploy to Vercel

```bash
npx vercel
```

Set environment variable in Vercel dashboard:
- `ANTHROPIC_API_KEY` — optional, enables richer AI extraction on /train page

---

## Expand to More Countries

To add more content just add destinations to `data/knowledge-base.ts`.
Suggested next additions:
- Mozambique (Gorongosa, Bazaruto Archipelago)
- Madagascar (Tsingy, lemurs, baobab alley)
- Malawi (Lake Malawi, Liwonde NP)
- Zambia (South Luangwa, Victoria Falls)
- Zimbabwe (Hwange, Victoria Falls, Mana Pools)

---

*Safari AI — Rule-based scoring engine. Real East African tour data. No hallucinations.*
