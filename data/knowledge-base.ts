// data/knowledge-base.ts
// COMPLETE EAST AFRICA KNOWLEDGE BASE
// Countries: Kenya · Tanzania · Uganda · Rwanda · Ethiopia · Zanzibar
//            Djibouti · Eritrea · Burundi · South Sudan · Somalia
// Sources: Berleen Safaris, Jae Travel, EASTCO, Go Gorilla Trekking,
//          Encounter Africa, Focus EA Tours, WorldSun Ethiopia, Grand Holidays Ethiopia
//          SafariBookings, AfricanBudgetSafaris, Exoticca, NatureTrails EA

export interface Activity {
  name: string; type: string[]; duration: number;
  cost_usd: number; rating: number; notes?: string; emoji?: string;
}
export interface Accommodation {
  name: string; type: string; tier: "budget"|"mid"|"luxury"; url?: string; notes?: string;
}
export interface Destination {
  id: string; label: string; country: string;
  region: EARegion; tags: string[];
  description: string; accommodations: Accommodation[]; activities: Activity[];
  best_time?: string; getting_there?: string;
}
export interface PricingTier {
  two_pax?: number; four_pax?: number; six_pax?: number;
  eight_pax?: number; ten_pax?: number; twelve_pax?: number; single_supplement?: number;
}
export interface Package {
  id: string; name: string; source: string; source_url?: string; source_contact?: string;
  days: number; nights: number; region: EARegion | "multi";
  tags: string[]; route: string[]; highlights: string[];
  price_usd_per_person: {
    two_pax?: number; four_pax?: number; six_pax?: number; single_supplement?: number;
    high_season?: PricingTier; low_season?: PricingTier;
    monthly?: Record<string, PricingTier>; from?: number; note?: string;
  };
  meal_plan: string; includes?: string[]; excludes?: string[];
  season_notes?: string; tip_guideline?: string; important_notes?: string[];
}

export type EARegion =
  | "kenya" | "tanzania" | "zanzibar" | "uganda" | "rwanda"
  | "ethiopia" | "djibouti" | "eritrea" | "burundi" | "south_sudan" | "somalia";

export const REGION_META: Record<EARegion, { label: string; flag: string; tagline: string; color: string }> = {
  kenya:       { label:"Kenya",       flag:"🇰🇪", tagline:"Home of the Big Five & Great Migration", color:"#c4882a" },
  tanzania:    { label:"Tanzania",    flag:"🇹🇿", tagline:"Serengeti, Ngorongoro & Kilimanjaro",    color:"#4d724d" },
  zanzibar:    { label:"Zanzibar",    flag:"🇹🇿", tagline:"Spice Island — white beaches & turquoise seas", color:"#378ADD" },
  uganda:      { label:"Uganda",      flag:"🇺🇬", tagline:"Pearl of Africa — gorillas & primates",  color:"#8a541a" },
  rwanda:      { label:"Rwanda",      flag:"🇷🇼", tagline:"Land of a Thousand Hills — gorilla haven", color:"#5d3c23" },
  ethiopia:    { label:"Ethiopia",    flag:"🇪🇹", tagline:"Land of Origins — history, culture & extremes", color:"#a96d1e" },
  djibouti:    { label:"Djibouti",    flag:"🇩🇯", tagline:"Surreal salt lakes & whale sharks",      color:"#3b5a3b" },
  eritrea:     { label:"Eritrea",     flag:"🇪🇷", tagline:"Hidden gem — Italian architecture & Red Sea", color:"#714319" },
  burundi:     { label:"Burundi",     flag:"🇧🇮", tagline:"Source of the Nile & Lake Tanganyika",   color:"#71431a" },
  south_sudan: { label:"South Sudan", flag:"🇸🇸", tagline:"Mundari tribes & untouched wilderness",  color:"#5f6b3c" },
  somalia:     { label:"Somalia",     flag:"🇸🇴", tagline:"Ancient Frankincense & pristine coastline", color:"#4d5c3a" },
};

// ─────────────────────────────────────────────────────────────────────────────
// DESTINATIONS — All East Africa
// ─────────────────────────────────────────────────────────────────────────────
export const DESTINATIONS: Record<string, Destination> = {

  // ══════════════════════════ KENYA ══════════════════════════════════════════
  nairobi: {
    id:"nairobi", label:"Nairobi", country:"Kenya", region:"kenya",
    tags:["city","culture","wildlife","history","gateway"],
    description:"Kenya's safari capital. Rose from a swamp railway camp in 1899 to a thriving modern metropolis. Nairobi National Park — lions and rhinos 20 mins from downtown. Karen area has the Giraffe Centre, Elephant Orphanage and Karen Blixen Museum from the 'Out of Africa' era.",
    best_time:"Year-round. Avoid long rains Apr–May for city activities.",
    getting_there:"Jomo Kenyatta International Airport (NBO) — served by all major carriers.",
    accommodations:[
      { name:"Hilton Garden Inn Nairobi Airport", type:"hotel", tier:"mid", url:"https://www.hilton.com", notes:"5 min airport shuttle. B&B included." },
      { name:"Hemingways Nairobi", type:"hotel", tier:"luxury", url:"https://www.hemingways-nairobi.com", notes:"Karen area. Boutique luxury." },
      { name:"Nairobi Serena Hotel", type:"hotel", tier:"luxury", url:"https://www.serenahotels.com", notes:"City centre. Pool and spa." },
    ],
    activities:[
      { name:"David Sheldrick Wildlife Trust (Elephant Orphanage)", type:["wildlife","conservation","nature"], duration:1, cost_usd:20, rating:4.8, notes:"Public viewing 1100–1200hrs. Pre-book online. Orphaned elephants rescued and rehabilitated since 1977.", emoji:"🐘" },
      { name:"Giraffe Centre", type:["wildlife","nature","family"], duration:1.5, cost_usd:25, rating:4.8, notes:"Hand-feed endangered Rothschild giraffes at eye level from raised platform. Warthogs roam free below.", emoji:"🦒" },
      { name:"Karen Blixen Museum", type:["history","culture"], duration:1.5, cost_usd:15, rating:4.5, notes:"Setting of Oscar-winning 'Out of Africa'. Colonial farmhouse with original furnishings. Author Isak Dinesen lived here 1917–31.", emoji:"🏛" },
      { name:"Nairobi National Park half-day game drive", type:["wildlife","nature"], duration:3, cost_usd:60, rating:4.6, notes:"Lions, rhinos, cheetahs, giraffes, hippos — city skyline as backdrop. World's only national park inside a capital city.", emoji:"🦁" },
      { name:"Nairobi city & Maasai Market tour", type:["culture","food","shopping"], duration:4, cost_usd:30, rating:4.2, notes:"National Museum, Snake Park, Parliament, Maasai Market (Tue/Thu/Fri). Best of modern Kenyan culture.", emoji:"🏙" },
    ],
  },
  masai_mara: {
    id:"masai_mara", label:"Masai Mara National Reserve", country:"Kenya", region:"kenya",
    tags:["wildlife","nature","adventure","luxury","migration","photography","big_five"],
    description:"Kenya's finest wildlife reserve — 1,510 sq km of savannah along the Tanzania border. Seronera-equivalent density of predators. Over 95 mammal species and 570 bird species. The Great Migration crosses the Mara River Jul–Oct. Big Five present year-round.",
    best_time:"Jul–Oct (wildebeest migration river crossings). Jan–Feb (calving season visible from south). Year-round for Big Five.",
    getting_there:"5–6 hr drive from Nairobi via Narok. Or fly — 45 min charter flight from Wilson Airport to Mara airstrips.",
    accommodations:[
      { name:"Mara Maisha Camp (Deluxe Tent)", type:"tented_camp", tier:"mid", url:"https://maramaishacamp.com", notes:"Full board. Complimentary Maasai village visit. Main camp." },
      { name:"Rhino Tourist Camp", type:"tented_camp", tier:"budget", notes:"Ololaimutiek region. Canvas tents with mosquito nets. Maasai community area." },
      { name:"Angama Mara", type:"lodge", tier:"luxury", url:"https://angama.com", notes:"Clifftop. Inspiration for Out of Africa. Outstanding views." },
      { name:"Mahali Mzuri (Sir Richard Branson)", type:"tented_camp", tier:"luxury", url:"https://www.mahalimzuri.virgin.com", notes:"12 tents. Private conservancy. Migration views." },
    ],
    activities:[
      { name:"Full day game drive — Big Five", type:["wildlife","nature","adventure","photography"], duration:9, cost_usd:120, rating:4.9, notes:"Lion, leopard, cheetah, elephant, buffalo almost guaranteed. Giraffe, zebra, 1.5M wildebeest (Jul–Oct), hippo, hyena, crocodile, 570+ bird species. Park fee $80/person/12hrs.", emoji:"🚗" },
      { name:"Morning game drive (0600–1000hrs)", type:["wildlife","nature","photography"], duration:4, cost_usd:75, rating:4.9, notes:"Best predator activity at dawn. Golden light for photography. Lions often visible on kill.", emoji:"🌅" },
      { name:"Hot air balloon safari over the Mara", type:["luxury","adventure","wildlife","photography"], duration:4, cost_usd:520, rating:5.0, notes:"$520 adult / $400 child (5–11yrs). Dawn flight over migration or empty plains. Champagne bush breakfast included. Must pre-book — Governors' Balloon or Balloon Safaris Ltd.", emoji:"🎈" },
      { name:"Maasai village cultural visit (Manyatta)", type:["culture","history","community"], duration:2, cost_usd:30, rating:4.5, notes:"$30pp. Complimentary at Mara Maisha Camp. Genuine Maasai community — see traditional boma, dances, crafts. Do not miss this.", emoji:"🏘" },
      { name:"Wildebeest river crossing experience", type:["wildlife","migration","photography","adventure"], duration:5, cost_usd:100, rating:5.0, notes:"Jul–Oct only. Position at Mara or Talek River crossings. Dramatic — hundreds of thousands cross under crocodile ambush. Unpredictable; plan 2–3 crossing attempts.", emoji:"🦬" },
      { name:"Sundowner game drive (1600–1900hrs)", type:["wildlife","luxury","photography"], duration:3, cost_usd:80, rating:4.8, notes:"Orange-drenched light over the savannah. Lions and cheetahs often active at dusk.", emoji:"🌄" },
      { name:"Bush walk with armed Maasai guide", type:["nature","adventure","education"], duration:3, cost_usd:60, rating:4.7, notes:"Track wildlife on foot. Learn to read signs — footprints, dung, bird calls. Deeply immersive.", emoji:"🥾" },
      { name:"Hot air balloon safari + bush breakfast", type:["luxury","photography"], duration:5, cost_usd:520, rating:5.0, notes:"See above. Return to camp for champagne breakfast in the bush — iconic East Africa moment.", emoji:"☁️" },
      { name:"Bird watching (570+ species)", type:["nature","birds","photography"], duration:3, cost_usd:40, rating:4.5, notes:"Martial eagle, lilac-breasted roller, secretary bird, saddle-billed stork, ostriches, vultures. Incredible birding year-round.", emoji:"🦜" },
      { name:"Night game drive (special permit)", type:["wildlife","adventure"], duration:3, cost_usd:80, rating:4.6, notes:"Spot nocturnal animals — aardvark, genets, civets, porcupine, white-tailed mongoose. Require prior arrangement.", emoji:"🌙" },
    ],
  },
  ol_pejeta: {
    id:"ol_pejeta", label:"Ol Pejeta Conservancy", country:"Kenya", region:"kenya",
    tags:["wildlife","nature","conservation","adventure","rhino"],
    description:"90,000-acre private conservancy in the Laikipia Plateau. Kenya's largest black rhino sanctuary — 150+ black rhinos. Home to the last two northern white rhinos on Earth (Fatu and Najin). Equator runs through the property. Also cheetah, lion, leopard, wild dog, elephant.",
    best_time:"Year-round. Dry months Jun–Sep and Jan–Feb best for game viewing.",
    getting_there:"3.5 hr drive from Nairobi via Nanyuki. Or fly to Nanyuki Airstrip.",
    accommodations:[
      { name:"Maisha Sweetwaters Camp (standard tent)", type:"tented_camp", tier:"mid", url:"https://maishasweetwaterscamp.com", notes:"Full board. Good camp with swimming pool." },
      { name:"Ol Pejeta Bush Camp", type:"tented_camp", tier:"luxury", notes:"6 tents. Exclusive-use possible. Premier position." },
    ],
    activities:[
      { name:"Northern white rhino encounter", type:["wildlife","conservation","photography"], duration:1.5, cost_usd:45, rating:5.0, notes:"Fatu and Najin — the LAST two northern white rhinos on Earth. Extra conservation fee applies. Ranger-guided up close. Profoundly moving experience.", emoji:"🦏" },
      { name:"Black rhino tracking game drive", type:["wildlife","conservation","nature"], duration:4, cost_usd:90, rating:4.9, notes:"150+ black rhinos in the wild. Kenya's largest population. Guided by expert rangers who know each individual.", emoji:"🦏" },
      { name:"Chimpanzee sanctuary guided visit", type:["wildlife","conservation","primates"], duration:2, cost_usd:35, rating:4.7, notes:"43 chimps rescued from West and Central Africa since 1993. Only chimp sanctuary in Kenya. Extra cost. Feeding time highly recommended.", emoji:"🦍" },
      { name:"Big Five full day game drive", type:["wildlife","nature","photography"], duration:8, cost_usd:100, rating:4.8, notes:"Lion, leopard, cheetah, elephant, buffalo — all present. Also African wild dog (rare). Night drives available.", emoji:"🚙" },
      { name:"Equator crossing demonstration", type:["culture","education"], duration:0.5, cost_usd:0, rating:4.3, notes:"Classic water hemisphere demonstration at the equator line through the conservancy. Fun stop.", emoji:"🌍" },
    ],
  },
  samburu: {
    id:"samburu", label:"Samburu Game Reserve", country:"Kenya", region:"kenya",
    tags:["wildlife","nature","adventure","photography","culture","northern_endemics"],
    description:"Semi-arid wilderness of the Samburu and Buffalo Springs reserves — 300 sq km along the Ewaso N'giro river in northern Kenya. Famous for the 'Samburu Special Five' — species found nowhere else in Kenya. Large leopard population and enormous elephant herds.",
    best_time:"Year-round. Jan–Apr and Jun–Oct best for game viewing. Avoid long rains Apr–May.",
    getting_there:"5 hr drive from Nairobi via Nanyuki and Isiolo. Or fly to Samburu Airstrip (45 min from Wilson Airport).",
    accommodations:[
      { name:"Ashnil Samburu Camp", type:"tented_camp", tier:"mid", url:"https://ashnilhotels.com/samburu", notes:"Full board. On Ewaso N'giro riverbank. Crocodiles from veranda." },
      { name:"Samburu Intrepids Camp", type:"tented_camp", tier:"luxury", notes:"17 tents. River facing. Luxurious." },
      { name:"Larsen's Tented Camp", type:"tented_camp", tier:"luxury", notes:"On river. Highly rated guiding." },
    ],
    activities:[
      { name:"Samburu Special Five game drive", type:["wildlife","nature","photography"], duration:5, cost_usd:100, rating:4.9, notes:"Gerenuk (long-necked antelope standing on hind legs), Somali ostrich (blue-necked), Beisa oryx, reticulated giraffe (most beautiful pattern), Grevy's zebra — found ONLY in northern Kenya. Extraordinary experience.", emoji:"🦒" },
      { name:"Elephant herd tracking at Ewaso N'giro", type:["wildlife","photography","nature"], duration:4, cost_usd:90, rating:4.9, notes:"400+ elephants congregate at the river. Incredibly habituated — vehicles can get very close. Also hippos, crocodiles. Leopards sleep in riverine acacia trees.", emoji:"🐘" },
      { name:"Leopard spotlight drive (dawn and dusk)", type:["wildlife","adventure","photography"], duration:3, cost_usd:80, rating:4.8, notes:"Samburu has one of Africa's highest leopard densities. Often seen lounging in trees along the Ewaso N'giro — sometimes 2–3 per drive.", emoji:"🐆" },
      { name:"Samburu cultural village experience", type:["culture","history","community"], duration:2.5, cost_usd:35, rating:4.5, notes:"Nomadic pastoralist tribe closely related to Maasai. Colourful beaded jewellery, traditional songs and dances. Genuine and warm interaction.", emoji:"🏘" },
      { name:"Full day game drive with picnic lunch", type:["wildlife","nature","adventure"], duration:9, cost_usd:110, rating:4.8, notes:"Full day in both Samburu and Buffalo Springs reserves. Covering 300 sq km of diverse habitat.", emoji:"🚗" },
    ],
  },
  lake_nakuru: {
    id:"lake_nakuru", label:"Lake Nakuru National Park", country:"Kenya", region:"kenya",
    tags:["wildlife","nature","birds","photography","rhino"],
    description:"188 sq km fenced national park around alkaline Lake Nakuru. Historically famous for up to 2 million flamingos. Black and white rhino sanctuary — one of the best places in Africa to see rhino. Rothschild's giraffe, tree-climbing lions, waterbuck, baboons, 450+ bird species.",
    best_time:"Year-round. Flamingos present when water level suits (they often move to Lake Bogoria). Nov–Jan for flamingos generally best.",
    getting_there:"2 hr drive from Nairobi via Naivasha. Or from Masai Mara — 4 hrs.",
    accommodations:[
      { name:"Lake Nakuru Lodge", type:"lodge", tier:"mid", url:"https://lakenakurulodge.com", notes:"Full board. Inside the park. Pool." },
      { name:"Buraha Zenoni Hotel & Resort", type:"hotel", tier:"budget", notes:"<10 min from Lanet Gate. Rooftop views over Nakuru city." },
      { name:"Sarova Lion Hill Game Lodge", type:"lodge", tier:"luxury", url:"https://sarovahotels.com/lionhill", notes:"Inside the park. Luxury. Pool. Outstanding views." },
    ],
    activities:[
      { name:"Full day game drive — rhino, flamingo & lion", type:["wildlife","nature","birds","photography"], duration:6, cost_usd:80, rating:4.8, notes:"Black and white rhino almost guaranteed. Rothschild's giraffe (endangered). Tree-climbing lions. Waterbuck. Flamingos when present (water level dependent). 450+ bird species.", emoji:"🦏" },
      { name:"Flamingo and pelican lakeside viewing", type:["nature","birds","photography"], duration:2, cost_usd:0, rating:4.6, notes:"Up to 2 million flamingos historically — current numbers vary. Great white pelicans always present. If flamingos absent, they are typically at Lake Bogoria (45 min north).", emoji:"🦩" },
      { name:"Rhino sanctuary guided walk", type:["wildlife","conservation","nature"], duration:2, cost_usd:50, rating:4.7, notes:"Guided on foot inside the fenced rhino sanctuary area. Close encounters possible.", emoji:"🦏" },
    ],
  },
  lake_naivasha: {
    id:"lake_naivasha", label:"Lake Naivasha", country:"Kenya", region:"kenya",
    tags:["nature","adventure","wildlife","relaxation"],
    description:"Freshwater Rift Valley lake 90 km from Nairobi. Kenya's most important horticultural area — local flower farms supply 70% of Europe's cut flowers. Hippos, zebras, giraffes, over 400 bird species on the lake shore. Gateway to Hell's Gate NP and Crescent Island.",
    best_time:"Year-round. Great escape from Nairobi. Hippos best in early morning.",
    getting_there:"1.5 hr drive from Nairobi via Naivasha town.",
    accommodations:[
      { name:"Lake Naivasha Sopa Resort", type:"lodge", tier:"mid", url:"https://www.lakenaivasha-soparesort.com", notes:"Full board. Direct lake access. Hippos on lawn at night." },
      { name:"Leisure Apex Resort", type:"hotel", tier:"budget", notes:"Near Naivasha town. Close to lake and Hell's Gate." },
      { name:"Chui Lodge", type:"lodge", tier:"luxury", notes:"Crescent Island. Exclusive. Hippos in garden." },
    ],
    activities:[
      { name:"Boat ride on Lake Naivasha — hippos & birds", type:["nature","wildlife","adventure"], duration:1.5, cost_usd:30, rating:4.6, notes:"Glide past hippo pods (up to 60 hippos) and hundreds of species — fish eagles, herons, kingfishers, pelicans. Motor boats and canoes available.", emoji:"⛵" },
      { name:"Crescent Island Game Park guided walk", type:["nature","wildlife","adventure"], duration:2.5, cost_usd:25, rating:4.6, notes:"Walk freely among zebras, wildebeest, Thomson's gazelle, waterbuck, giraffes — NO fences. Surreal walking with wildlife.", emoji:"🦓" },
      { name:"Hell's Gate National Park cycling & gorge hike", type:["adventure","nature","hiking"], duration:5, cost_usd:45, rating:4.8, notes:"Cycle through Africa's 'Grand Canyon'. Inspiration for Lion King. Climb Fischer's Tower. Optional gorge walk with rushing water in wet season. Geothermal activity visible.", emoji:"🚴" },
      { name:"Flower farm tour", type:["culture","education"], duration:2, cost_usd:20, rating:4.2, notes:"See how Kenya's $1B flower export industry operates. Most roses sold in Europe grew here.", emoji:"🌹" },
    ],
  },
  amboseli: {
    id:"amboseli", label:"Amboseli National Park", country:"Kenya", region:"kenya",
    tags:["wildlife","nature","photography","adventure","elephants","iconic"],
    description:"The 'Land of Giants'. 392 sq km at the foot of Africa's highest mountain — Mt Kilimanjaro (5,895m). Home to Africa's most studied elephant population — big-tusked bulls extraordinarily close. Four of Big Five (no rhino). Best Kilimanjaro photography at dawn before clouds form.",
    best_time:"Year-round. Jun–Oct dry season best. Jan–Feb also excellent. Early morning for Kilimanjaro views — clouds build by 10am.",
    getting_there:"4 hr drive from Nairobi via Emali. Or fly — 45 min charter to Amboseli Airstrip.",
    accommodations:[
      { name:"Kibo Safari Camp", type:"tented_camp", tier:"mid", url:"https://kibosafaricamp.com", notes:"Full board. Inside Amboseli. Excellent. Pool." },
      { name:"Manjaro Tented Camp", type:"tented_camp", tier:"budget", notes:"Borders Amboseli NP without fences. Good value." },
      { name:"Tortilis Camp Amboseli", type:"tented_camp", tier:"luxury", url:"https://tortilis.com", notes:"17 tents. Iconic. Under fever trees. Outstanding Kili views." },
    ],
    activities:[
      { name:"Full day elephant and wildlife game drive", type:["wildlife","nature","photography","elephants"], duration:9, cost_usd:110, rating:4.9, notes:"Africa's most studied elephant population. Large bulls with exceptional tusks. Often within 10m of vehicles. Buffalo, wildebeest, zebra, lion, cheetah. 400+ bird species in swamp areas.", emoji:"🐘" },
      { name:"Dawn Kilimanjaro photography drive (0530hrs)", type:["wildlife","photography","nature"], duration:3, cost_usd:75, rating:5.0, notes:"0530hrs departure. Pink-orange sky behind Kilimanjaro with elephants silhouetted beneath. Africa's most iconic photograph. Clouds build by 0930 — do NOT miss this window.", emoji:"🏔" },
      { name:"Observation Hill panorama walk", type:["nature","photography","hiking"], duration:1, cost_usd:10, rating:4.8, notes:"360-degree panorama of Kilimanjaro, elephant-dotted plains and swamps. Best at sunset. Self-guided short walk inside the park.", emoji:"⛰" },
      { name:"Guided bird walk at Enkongo Narok swamp", type:["nature","birds","photography"], duration:2.5, cost_usd:35, rating:4.5, notes:"Hippos, flamingos (wet season), 400+ species including African pygmy kingfisher, pied kingfisher, many herons, cormorants. Walk inside swamp with ranger.", emoji:"🦅" },
      { name:"Maasai cultural walk", type:["culture","history","community"], duration:2, cost_usd:35, rating:4.4, notes:"Visit traditional Maasai boma near Amboseli. See pastoral life, beading, traditional homestead construction.", emoji:"🚶" },
    ],
  },

  // ══════════════════════════ TANZANIA ═══════════════════════════════════════
  arusha: {
    id:"arusha", label:"Arusha", country:"Tanzania", region:"tanzania",
    tags:["city","culture","nature","gateway"],
    description:"Tanzania's safari capital — 1 hr from Kilimanjaro International Airport. Gateway to Serengeti, Ngorongoro, Tarangire and Kilimanjaro. Optional arrival activities include Lake Duluti canoeing, Arusha National Park half-day, coffee farm tours and town markets.",
    best_time:"Year-round as gateway. Arusha National Park best Sep–Mar.",
    getting_there:"Kilimanjaro International Airport (JRO) — served by Ethiopian Airlines, Kenya Airways, KLM, Qatar, Turkish. Transfer 1 hr.",
    accommodations:[
      { name:"The African Tulip", type:"hotel", tier:"mid", url:"https://theafricantulip.co.tz", notes:"Boutique hotel. Standard arrival hotel for Berleen Safaris packages." },
      { name:"Arusha Coffee Lodge", type:"lodge", tier:"luxury", url:"https://elewanacollection.com", notes:"Working coffee plantation. Luxury cottages. Exceptional." },
    ],
    activities:[
      { name:"Arusha National Park half-day game drive", type:["wildlife","nature","photography"], duration:4, cost_usd:55, rating:4.5, notes:"Four-crater area. Giraffes, colobus monkeys, hippos, buffaloes, flamingos on Momela Lakes. Fantastic Kilimanjaro views on clear mornings.", emoji:"🦒" },
      { name:"Lake Duluti canoeing", type:["nature","adventure","relaxation"], duration:2, cost_usd:35, rating:4.5, notes:"Paddle a crater lake in the coffee and banana belt. Kingfishers, herons, fish eagles.", emoji:"🚣" },
      { name:"Coffee farm tour — bean to cup", type:["culture","food","education"], duration:3, cost_usd:30, rating:4.5, notes:"Follow Arabica coffee from cherry to espresso on Kilimanjaro slopes. Traditional roasting ceremony. Highly recommended extra.", emoji:"☕" },
      { name:"Arusha town market & cultural tour", type:["culture","food","shopping"], duration:2, cost_usd:20, rating:4.2, notes:"Maasai market, local produce, wood carving workshops.", emoji:"🛍" },
    ],
  },
  serengeti: {
    id:"serengeti", label:"Serengeti National Park", country:"Tanzania", region:"tanzania",
    tags:["wildlife","nature","adventure","photography","migration","luxury","big_five"],
    description:"The world's greatest wildlife spectacle. 14,763 sq km of endless plains. The Serengeti-Mara ecosystem supports the Great Migration — 1.5 million wildebeest, 200,000 zebras, 350,000 gazelles moving in a continuous loop. Seronera is the heart — permanently rich year-round. Leopards on sausage trees along the Seronera River. Lions (10,000+), cheetahs (1,000), wild dogs, hyenas.",
    best_time:"Year-round. Jan–Mar calving in south Serengeti. Jun–Oct migration in north (river crossings). Seronera excellent all year.",
    getting_there:"6–7 hr drive from Arusha. Or fly — 1 hr charter to various Serengeti airstrips (Seronera, Kogatende, Grumeti, Lobo).",
    accommodations:[
      { name:"Moyo Tented Camp", type:"tented_camp", tier:"mid", url:"https://www.moyotentedcamp.com", notes:"Used in Serengeti Finest package." },
      { name:"Embalakai Serengeti Camp", type:"tented_camp", tier:"mid", url:"https://embalakaicamps.com", notes:"Used in Tanzania Essential & Ultimate Tanzania packages." },
      { name:"Serengeti Katikati Camp", type:"tented_camp", tier:"budget", url:"https://twctanzania.com", notes:"Good budget option — great access." },
      { name:"Four Seasons Safari Lodge Serengeti", type:"lodge", tier:"luxury", url:"https://www.fourseasons.com/serengeti", notes:"Infinity pool. Outstanding. Central Serengeti." },
      { name:"Singita Grumeti", type:"lodge", tier:"luxury", url:"https://singita.com", notes:"Ultra-luxury. 350,000-acre private reserve.", notes:"Premier luxury. Private concession." },
    ],
    activities:[
      { name:"Central Serengeti full day game drive (Seronera)", type:["wildlife","nature","photography","migration"], duration:9, cost_usd:130, rating:4.9, notes:"Seronera River — leopards in sausage trees, lions resting, cheetahs hunting. Wildebeest, zebra, gazelle always present. Hippos in river pools. Best year-round Serengeti experience.", emoji:"🦁" },
      { name:"Great Migration river crossing drive (Jul–Oct)", type:["wildlife","adventure","migration","photography"], duration:7, cost_usd:130, rating:5.0, notes:"Northern Serengeti — Mara River crossings. Millions of wildebeest plunging into croc-filled water. Most dramatic wildlife spectacle on Earth. Position vehicle early at crossing point and wait. Can take hours — or 2 minutes. Always worth it.", emoji:"🦬" },
      { name:"Calving season drive — southern Serengeti (Jan–Mar)", type:["wildlife","photography","nature"], duration:7, cost_usd:120, rating:4.9, notes:"Southern short-grass plains near Ndutu. 500,000 wildebeest calves born in 3-week window. Cheetah, lion and hyena hunting peaks. Remarkable predator-prey action.", emoji:"🐆" },
      { name:"Dawn game drive from camp (0530hrs)", type:["wildlife","photography","nature"], duration:3.5, cost_usd:80, rating:4.9, notes:"Best light and activity. Lions and leopards active before heat. Balloon safaris also depart at dawn.", emoji:"🌅" },
      { name:"Hot air balloon safari over the Serengeti", type:["luxury","adventure","photography"], duration:4, cost_usd:600, rating:5.0, notes:"$600pp including champagne breakfast. Book through operator 6 months in advance. Spectacular dawn flight over migrating herds or open plains.", emoji:"🎈" },
      { name:"Serengeti bird watching — Seronera River", type:["nature","birds","photography"], duration:3, cost_usd:40, rating:4.6, notes:"Herons, egrets, grey crowned cranes, turacos, lilac-breasted rollers, martial eagle, 500+ species. Rivers and kopjes are best spots.", emoji:"🦜" },
    ],
  },
  tarangire: {
    id:"tarangire", label:"Tarangire National Park", country:"Tanzania", region:"tanzania",
    tags:["wildlife","nature","birds","photography","elephants"],
    description:"Tanzania's third largest national park — 2,850 sq km of dry savannah and ancient baobab forests. The Tarangire River is the only permanent water source in the dry season — up to 6,000 elephants converge here Jul–Nov. Massive baobab trees dwarf the animals below. Also lion, leopard, wild dog, cheetah.",
    best_time:"Jun–Nov (dry season, maximum elephant concentration). Year-round for wildlife.",
    getting_there:"2 hr drive from Arusha south on the Dodoma road.",
    accommodations:[
      { name:"Tarangire Elephant Springs", type:"tented_camp", tier:"mid", url:"https://karibucamps.com", notes:"Used in 6-Day Tanzania package (highest tier)." },
      { name:"Tarangire Conserve Camp", type:"tented_camp", tier:"mid", url:"https://www.conservesafari.com", notes:"Mid-range option in 6-Day Tanzania package." },
      { name:"Tarangire Katikati Camp", type:"tented_camp", tier:"budget", url:"https://twctanzania.com", notes:"Budget option in 6-Day Tanzania package." },
      { name:"Tarangire Treetops Lodge", type:"lodge", tier:"luxury", url:"https://elewanacollection.com", notes:"Luxury treehouse suites inside baobabs. Outstanding." },
    ],
    activities:[
      { name:"Full day game drive — elephants & baobabs", type:["wildlife","nature","photography","elephants"], duration:9, cost_usd:100, rating:4.8, notes:"Up to 6,000 elephants in dry season. Ancient baobab trees 1,000+ years old. Lion, leopard, cheetah, wild dog, giraffe, hartebeest, oryx. Tarangire River lined with elephants at midday.", emoji:"🐘" },
      { name:"Baobab forest photography walk", type:["nature","photography","hiking"], duration:2, cost_usd:25, rating:4.5, notes:"Ancient baobabs that have stood for centuries — some wider than a house. Walk among them at golden hour.", emoji:"🌳" },
      { name:"Night game drive", type:["wildlife","adventure"], duration:3, cost_usd:70, rating:4.6, notes:"Nocturnal animals — aardvark, porcupine, civets, honey badger, serval, bush baby. Also lions hunting. Very atmospheric.", emoji:"🌙" },
      { name:"Bird watching at Silale Swamp", type:["nature","birds","photography"], duration:2.5, cost_usd:30, rating:4.6, notes:"1,000+ birds recorded in Tarangire. Yellow-collared lovebirds, ashy starlings, hornbills, storks and many specials. Africa's best birding park.", emoji:"🦜" },
    ],
  },
  ngorongoro: {
    id:"ngorongoro", label:"Ngorongoro Conservation Area", country:"Tanzania", region:"tanzania",
    tags:["wildlife","nature","luxury","history","photography","big_five","UNESCO"],
    description:"One of the largest unbroken calderas on Earth — 260 sq km. 25,000 wild animals inside the crater permanently. More lion prides per sq km than anywhere on Earth. UNESCO World Heritage Site. Often called the '8th Wonder of the World'. Best place in East Africa to see all Big Five in a single day. Black rhino reliably sighted.",
    best_time:"Year-round. Jun–Sep and Dec–Mar best for game viewing. Jul–Aug peak season (book well ahead). Feb–Mar stunning for short-grass and newborn calves.",
    getting_there:"3 hr drive from Arusha. 1.5 hr from Serengeti via the crater rim road.",
    accommodations:[
      { name:"Embalakai Ngorongoro Camp", type:"tented_camp", tier:"mid", url:"https://embalakaicamps.com", notes:"Crater rim views. Full board. Used in Ultimate Tanzania package." },
      { name:"Tloma Lodge", type:"lodge", tier:"mid", url:"https://twctanzania.com", notes:"Karatu near crater. Used in 6-Day Tanzania Safari." },
      { name:"Ngorongoro Crater Lodge", type:"lodge", tier:"luxury", url:"https://andbeyond.com", notes:"On the crater rim. One of Africa's most spectacular lodges. Opulent." },
    ],
    activities:[
      { name:"Full day Ngorongoro Crater game drive", type:["wildlife","nature","luxury","photography","big_five"], duration:9, cost_usd:150, rating:5.0, notes:"Descent into the 2000m-deep caldera at dawn. Black rhino almost always sighted. All Big Five. 25,000 animals including lion prides, leopards in fig trees, herds of buffalo, bull elephants. Pink flamingo flocks on Lake Magadi. Box lunch inside crater. Most dramatic game drive in East Africa.", emoji:"🌋" },
      { name:"Crater rim sunrise viewing", type:["nature","photography","hiking"], duration:1.5, cost_usd:0, rating:5.0, notes:"Pre-dawn walk to the rim viewpoint. Breathtaking view into the 19km-wide caldera as the sun rises and mist burns off. Free from camp. Not to be missed.", emoji:"🌄" },
      { name:"Olduvai Gorge (Oldupai) museum visit", type:["history","culture","education"], duration:2.5, cost_usd:35, rating:4.5, notes:"2.1 million year old human fossils. Mary and Louis Leakey's world-changing discoveries. 'Cradle of Mankind'. Excellent museum and talk by local Maasai guide.", emoji:"🦴" },
      { name:"Empakaai Crater hiking", type:["adventure","hiking","nature"], duration:5, cost_usd:60, rating:4.6, notes:"Beautiful walk to a soda lake crater full of flamingos. Rarer — fewer tourists. Colobus monkeys in forest. Kilimanjaro views on clear days.", emoji:"🧗" },
    ],
  },
  lake_manyara: {
    id:"lake_manyara", label:"Lake Manyara National Park", country:"Tanzania", region:"tanzania",
    tags:["wildlife","nature","birds","photography"],
    description:"Compact 330 sq km park along the base of the Rift Valley escarpment. Alkaline lake takes up 2/3 of the park. Famous for tree-climbing lions unique to this park. Huge flamingo flocks when water levels right. Baboons, hippos, buffalo, elephant, giraffe, wildebeest all very common.",
    best_time:"Year-round. Best as half-day stop on return from Ngorongoro or Serengeti. Jun–Jan for flamingos.",
    getting_there:"2 hr drive from Arusha. En route to Serengeti and Ngorongoro.",
    accommodations:[],
    activities:[
      { name:"Game drive — tree-climbing lions & flamingos", type:["wildlife","nature","birds","photography"], duration:5, cost_usd:75, rating:4.7, notes:"The tree-climbing lions are unique to Manyara — biologists still argue why. Flamingos flock on the lake (may be absent if water levels wrong). Huge baboon troops. Hippos in lake shallows. Best as a half-day stop.", emoji:"🦁" },
      { name:"Canopy walkway through mahogany forest", type:["nature","adventure","birds"], duration:2, cost_usd:30, rating:4.5, notes:"Treetop walkway through the groundwater forest. Colobus monkeys, blue monkeys, colorful birds. Best done at dawn.", emoji:"🌿" },
    ],
  },

  // ══════════════════════════ ZANZIBAR ═══════════════════════════════════════
  zanzibar_town: {
    id:"zanzibar_town", label:"Stone Town, Zanzibar", country:"Tanzania (Zanzibar)", region:"zanzibar",
    tags:["history","culture","food","architecture","UNESCO","city"],
    description:"UNESCO World Heritage site. Ancient labyrinthine Arab-Swahili city — narrow alleys, carved wooden doors, mosques and colonial mansions. Once the world's largest clove and slave trading port. Freddie Mercury's birthplace. Forodhani Night Market — best street food in East Africa.",
    best_time:"Jun–Oct (dry, best diving). Dec–Feb (peak sun). Avoid Apr–May long rains.",
    getting_there:"30 min flight from Dar es Salaam. Or ferry (2 hrs) from Dar es Salaam.",
    accommodations:[
      { name:"Zanzibar Serena Inn", type:"hotel", tier:"luxury", url:"https://www.serenahotels.com", notes:"Historic waterfront. Excellent." },
      { name:"Emerson Spice Hotel", type:"hotel", tier:"luxury", url:"https://www.emersonspice.com", notes:"Rooftop dining. Antique furnished rooms in 19th century mansion." },
      { name:"236 Hurumzi", type:"hotel", tier:"mid", notes:"Historic merchant house. Rooftop terrace. Town centre." },
    ],
    activities:[
      { name:"Stone Town guided history walking tour", type:["history","culture","architecture"], duration:3, cost_usd:30, rating:4.7, notes:"Maze of narrow streets, carved wooden doors (over 500 different designs), former slave market, House of Wonders, Arab Fort, Old Dispensary. Essential first-day activity.", emoji:"🕌" },
      { name:"Forodhani Night Market — spices & seafood", type:["food","culture"], duration:2, cost_usd:10, rating:4.8, notes:"Zanzibar pizza (local creation), fresh grilled seafood, spiced coffee, sugar cane juice. Best street food in East Africa. Every evening on the waterfront.", emoji:"🦞" },
      { name:"Spice farm tour", type:["culture","food","nature"], duration:3, cost_usd:25, rating:4.5, notes:"Smell, taste and identify cloves, vanilla, cinnamon, nutmeg, black pepper, lemongrass, ylang-ylang. Zanzibar was the world's largest spice producer. Includes traditional lunch.", emoji:"🌿" },
      { name:"Slave trade history tour — slave chambers & market", type:["history","education"], duration:2, cost_usd:20, rating:4.6, notes:"Sobering and important history. Underground slave chambers. Anglican Cathedral built on former slave market by David Livingstone's request.", emoji:"⛓" },
    ],
  },
  zanzibar_beaches: {
    id:"zanzibar_beaches", label:"Zanzibar Beaches & Reefs", country:"Tanzania (Zanzibar)", region:"zanzibar",
    tags:["beach","nature","diving","snorkeling","relaxation","marine"],
    description:"Zanzibar's beaches are among the world's most beautiful — fine white coral sand, turquoise Indian Ocean, swaying palms. The east coast (Nungwi, Kendwa) is best for swimming year-round. South (Jambiani, Makunduchi) offers kitesurfing. Marine park reefs with dolphins, turtles, whale sharks (Nov–Mar).",
    best_time:"Jun–Oct peak beach season. Nov–Mar for whale sharks and fewer crowds.",
    getting_there:"30–90 min transfer from Stone Town depending on beach location.",
    accommodations:[
      { name:"Baraza Resort & Spa", type:"resort", tier:"luxury", url:"https://www.baraza-zanzibar.com", notes:"Bwejuu beach. Exclusive. 30 villas. Outstanding spa." },
      { name:"Zanzibar White Sand Luxury Villas", type:"resort", tier:"luxury", notes:"Paje. Swim-out pool villas." },
      { name:"Paje by Night", type:"guesthouse", tier:"budget", notes:"Paje. Kitesurfers base. Relaxed vibe." },
    ],
    activities:[
      { name:"Whale shark snorkeling (Oct–Mar)", type:["marine","adventure","wildlife","snorkeling"], duration:4, cost_usd:80, rating:5.0, notes:"Swim with the world's largest fish — up to 12m. Congregate around Mafia Island Channel and Chwaka Bay Nov–Mar. Totally harmless filter feeder. Bucket list experience.", emoji:"🦈" },
      { name:"Mnemba Atoll snorkeling & diving", type:["marine","diving","snorkeling","wildlife"], duration:5, cost_usd:90, rating:4.9, notes:"Tanzania's best diving. Pristine coral reef. Hawksbill turtles, dolphins, parrotfish, octopus, moray eel, reef sharks. Snorkeling and PADI courses available.", emoji:"🐠" },
      { name:"Dolphin tour — Kizimkazi village", type:["wildlife","marine","adventure"], duration:4, cost_usd:45, rating:4.5, notes:"Spinner and bottlenose dolphins resident year-round at Kizimkazi. Swimming with dolphins possible (weather dependent). Sustainable operators recommended.", emoji:"🐬" },
      { name:"Kitesurfing lessons — Paje Beach", type:["adventure","water_sports"], duration:6, cost_usd:120, rating:4.7, notes:"Paje is East Africa's kitesurfing capital. Ideal wind conditions Jun–Sep and Dec–Feb. All levels — beginner to advanced IKO certified courses.", emoji:"🪁" },
      { name:"Sunset dhow cruise with dinner", type:["luxury","relaxation","food"], duration:3, cost_usd:65, rating:4.7, notes:"Traditional wooden dhow. Swim stop. Swahili seafood dinner on board. Watch the sun sink into the Indian Ocean.", emoji:"🌅" },
    ],
  },

  // ══════════════════════════ UGANDA ═════════════════════════════════════════
  kampala: {
    id:"kampala", label:"Kampala", country:"Uganda", region:"uganda",
    tags:["city","culture","history","gateway","food"],
    description:"Uganda's vibrant capital — 7 hills overlooking Lake Victoria. Fast-growing, energetic city with excellent food scene, Kasubi Royal Tombs, Uganda Museum, craft markets. Gateway to Bwindi and all Uganda safari destinations. Entebbe airport 45 km south on Lake Victoria.",
    best_time:"Year-round. Dry seasons Jun–Sep and Dec–Feb best.",
    getting_there:"Entebbe International Airport (EBB) — Ethiopian Airlines, Kenya Airways, Qatar, KLM.",
    accommodations:[
      { name:"Kampala Serena Hotel", type:"hotel", tier:"luxury", notes:"Best in the city. Pool, spa, business centre." },
      { name:"Protea Hotel Kampala", type:"hotel", tier:"mid", notes:"Good city centre option." },
    ],
    activities:[
      { name:"Kasubi Royal Tombs", type:["history","culture"], duration:2, cost_usd:10, rating:4.5, notes:"UNESCO World Heritage site. Burial grounds of Buganda kings. Rebuilt after 2010 fire. Important spiritual and cultural site.", emoji:"👑" },
      { name:"Uganda Museum", type:["history","culture","education"], duration:2, cost_usd:5, rating:4.2, notes:"Traditional instruments, ethnological exhibits, Uganda's history from pre-colonial to independence.", emoji:"🏛" },
      { name:"Nakasero Market food & city walk", type:["food","culture","city"], duration:2, cost_usd:0, rating:4.3, notes:"Rolex (Uganda's famous egg-chapati wrap), fresh tropical fruits, local food. Vibrant market life.", emoji:"🍳" },
    ],
  },
  bwindi: {
    id:"bwindi", label:"Bwindi Impenetrable Forest National Park", country:"Uganda", region:"uganda",
    tags:["gorillas","primates","wildlife","adventure","hiking","conservation","photography"],
    description:"UNESCO World Heritage Forest in SW Uganda. Home to approximately 459 mountain gorillas — nearly half the world's total population. 17 habituated gorilla families open to trekking. Also 120 mammal species, 350+ bird species including 23 Albertine Rift endemics. The most biologically diverse forest in East Africa. Trek duration 30 minutes to 9 hours depending on gorilla family location. 1 hour with the gorillas.",
    best_time:"Jun–Sep and Dec–Feb (dry seasons). Jun–Aug permits sell out 6 months ahead — book early.",
    getting_there:"9–10 hr drive from Kampala/Entebbe. Or fly charter to Kihihi or Kisoro airstrips (1 hr).",
    accommodations:[
      { name:"Buhoma Lodge", type:"lodge", tier:"mid", url:"https://www.buhomalodge.com", notes:"Full board. Buhoma sector. Good position." },
      { name:"Gorilla Forest Camp", type:"tented_camp", tier:"luxury", url:"https://andbeyond.com", notes:"&Beyond. On forest edge. Outstanding." },
      { name:"Clouds Mountain Gorilla Lodge", type:"lodge", tier:"luxury", url:"https://volcanoessafaris.com", notes:"Nkuringo sector. Spectacular views into Congo DRC.", },
      { name:"Bwindi Backpackers Lodge", type:"guesthouse", tier:"budget", notes:"Buhoma. Basic. Very affordable. Good community connection." },
    ],
    activities:[
      { name:"Mountain gorilla trekking permit + trek", type:["gorillas","wildlife","hiking","conservation","photography"], duration:8, cost_usd:800, rating:5.0, notes:"$800pp permit (mandatory — pay to Uganda Wildlife Authority). Groups of max 8 per gorilla family. Trek 30 min–9 hrs through dense rainforest. 1 hour with gorilla family at end. Eye contact with silverback — life-changing. Book permits 3–6 months ahead for peak season. Porter hire recommended ($15).", emoji:"🦍" },
      { name:"Gorilla Habituation Experience (4 hrs)", type:["gorillas","wildlife","conservation","research"], duration:10, cost_usd:1500, rating:5.0, notes:"$1,500pp — Rushaga sector only. Join researchers spending a full day habituating a semi-wild family. 4 hours with the gorillas instead of 1. For serious wildlife enthusiasts.", emoji:"🦍" },
      { name:"Chimpanzee tracking — Bwindi forest", type:["primates","wildlife","hiking"], duration:4, cost_usd:60, rating:4.6, notes:"Track habituated chimpanzee communities. Also black-and-white colobus, red-tailed monkey, L'Hoest's monkey, blue monkey.", emoji:"🐒" },
      { name:"Batwa pygmy cultural trail", type:["culture","history","community"], duration:3, cost_usd:30, rating:4.6, notes:"The original forest people — evicted when park was created 1991. Learn traditional honey gathering, fire-making, medicinal plants. Important and emotional experience.", emoji:"🌿" },
      { name:"Bwindi forest bird walk (350+ species)", type:["birds","nature","hiking"], duration:4, cost_usd:40, rating:4.7, notes:"23 Albertine Rift endemics including African green broadbill, Shelley's crimsonwing, Grauer's warbler. One of Africa's top birding destinations.", emoji:"🦜" },
    ],
  },
  queen_elizabeth: {
    id:"queen_elizabeth", label:"Queen Elizabeth National Park", country:"Uganda", region:"uganda",
    tags:["wildlife","nature","adventure","primates","birds","photography"],
    description:"Uganda's most visited national park — 1,978 sq km spanning 4 different ecosystems. Famous for tree-climbing lions of Ishasha in the south. Boat cruise on the Kazinga Channel — world's highest density of hippos. 95 mammal species. 600+ bird species including shoebill stork.",
    best_time:"Year-round. Jun–Sep best for game viewing and boat cruises.",
    getting_there:"5–6 hr drive from Kampala. Or fly charter to Kasese Airstrip.",
    accommodations:[
      { name:"Mweya Safari Lodge", type:"lodge", tier:"luxury", url:"https://www.mweyalodge.com", notes:"Peninsula overlooking Kazinga Channel and crater lakes." },
      { name:"Ishasha Wilderness Camp", type:"tented_camp", tier:"mid", notes:"Ishasha sector (tree-climbing lions). Remote and excellent." },
    ],
    activities:[
      { name:"Kazinga Channel boat cruise — hippos & crocs", type:["wildlife","nature","photography","relaxation"], duration:2.5, cost_usd:30, rating:4.8, notes:"World's highest concentration of hippos — 5,000+. Massive Nile crocodiles on banks. Buffalo, elephant at water's edge. Over 100 bird species visible on 2-hr cruise. Do NOT miss this.", emoji:"🦛" },
      { name:"Tree-climbing lion game drive — Ishasha", type:["wildlife","nature","photography"], duration:5, cost_usd:80, rating:4.8, notes:"Ishasha sector (2.5 hrs south). Lions climb fig trees unique to this area — nobody fully understands why. Also Uganda kob, topi, elephant, buffalo, hyena.", emoji:"🦁" },
      { name:"Chimpanzee tracking — Kyambura Gorge", type:["primates","wildlife","hiking"], duration:4, cost_usd:100, rating:4.7, notes:"Trek into a dramatic gorge to find habituated chimp community. Forest within savannah — extraordinary landscape.", emoji:"🐒" },
      { name:"Shoebill stork search — Mabamba Wetland", type:["birds","nature","wildlife"], duration:3, cost_usd:50, rating:4.7, notes:"The prehistoric shoebill — one of the world's most sought-after birds. Canoe through papyrus swamps at Mabamba. About 40 resident birds. About 70% success rate.", emoji:"🐦" },
    ],
  },
  murchison_falls: {
    id:"murchison_falls", label:"Murchison Falls National Park", country:"Uganda", region:"uganda",
    tags:["wildlife","nature","adventure","photography","waterfall"],
    description:"Uganda's largest national park — 3,840 sq km. The Nile forces itself through an 8m gap in a 40m cliff — creating the world's most powerful waterfall (Murchison/Kabarega Falls). Large population of Rothschild's giraffe (endangered). Lion, leopard, elephant, buffalo, hippo, croc.",
    best_time:"Dec–Feb and Jun–Sep dry seasons best.",
    getting_there:"4–5 hr drive from Kampala north to Masindi then into the park.",
    accommodations:[
      { name:"Paraa Safari Lodge", type:"lodge", tier:"mid", url:"https://www.paraasafarilodge.com", notes:"On the Nile bank. Boat access only to north bank." },
      { name:"Baker's Lodge", type:"lodge", tier:"luxury", url:"https://asiliafrica.com", notes:"Asilia Africa. On the Nile. Exceptional." },
    ],
    activities:[
      { name:"Murchison Falls hike to top of falls", type:["adventure","hiking","nature","photography"], duration:2, cost_usd:20, rating:4.9, notes:"Hike 1 km to the top where the entire Nile forces through an 8-metre gap. Stand at the lip — deafening, powerful, breathtaking. Most impressive waterfall in Africa.", emoji:"💧" },
      { name:"Nile River boat cruise to falls base", type:["wildlife","nature","photography","relaxation"], duration:3, cost_usd:35, rating:4.8, notes:"Cruise up the Nile to the falls base. Hippos, Nile crocodiles (some over 5m), elephants drinking. See the spray from below — magical.", emoji:"⛵" },
      { name:"Rothschild's giraffe game drive", type:["wildlife","nature","photography"], duration:4, cost_usd:75, rating:4.7, notes:"One of the world's largest Rothschild's giraffe populations here. Also lion, leopard, buffalo, kob antelope, elephant.", emoji:"🦒" },
      { name:"Chimpanzee tracking — Budongo Forest", type:["primates","wildlife","hiking"], duration:4, cost_usd:80, rating:4.6, notes:"Budongo Forest edge of the park. East Africa's largest mahogany forest. Habituated chimpanzees and 9 other primate species.", emoji:"🐒" },
    ],
  },

  // ══════════════════════════ RWANDA ═════════════════════════════════════════
  kigali: {
    id:"kigali", label:"Kigali", country:"Rwanda", region:"rwanda",
    tags:["city","culture","history","gateway","clean","modern"],
    description:"Africa's cleanest and safest capital city. 30 years after the 1994 genocide, Rwanda has become a model of reconciliation and transformation. Kigali Genocide Memorial is essential. Modern city with excellent restaurants, craft markets, vibrant art scene. 2.5 hrs from Volcanoes NP.",
    best_time:"Year-round. Jun–Sep and Dec–Feb best.",
    getting_there:"Kigali International Airport (KGL) — RwandAir hub. Ethiopian, Kenya Airways, Brussels, Qatar.",
    accommodations:[
      { name:"Kigali Marriott Hotel", type:"hotel", tier:"luxury", url:"https://www.marriott.com", notes:"City centre. Pool. Business facilities." },
      { name:"Retreat by Heaven", type:"boutique", tier:"mid", notes:"Boutique. Rooftop pool. Excellent food." },
    ],
    activities:[
      { name:"Kigali Genocide Memorial", type:["history","culture","education"], duration:3, cost_usd:0, rating:4.9, notes:"Free. 250,000 victims buried here. Sobering, important and beautifully presented. Essential for understanding Rwanda. Allow 2–3 hours. Emotionally heavy — go early.", emoji:"🕊" },
      { name:"Inema Arts Centre — contemporary Rwandan art", type:["culture","art"], duration:1.5, cost_usd:0, rating:4.5, notes:"Thriving contemporary art space. Local artists' studios. Performances, workshops. Rwanda's creative renaissance.", emoji:"🎨" },
      { name:"Kimironko Market — Kigali local life", type:["culture","food","shopping"], duration:2, cost_usd:0, rating:4.4, notes:"Largest market in Kigali. Fruit, vegetables, textiles, crafts. Real everyday Rwanda.", emoji:"🛒" },
    ],
  },
  volcanoes_np: {
    id:"volcanoes_np", label:"Volcanoes National Park (Rwanda)", country:"Rwanda", region:"rwanda",
    tags:["gorillas","primates","wildlife","adventure","hiking","luxury","photography"],
    description:"Rwanda's Volcanoes National Park — 160 sq km on the slopes of the Virunga volcanic chain. Home to 12 habituated mountain gorilla groups. $1,500 permit — most expensive but most accessible gorilla trekking (2.5 hrs from Kigali). Also golden monkey tracking. Former base of Dian Fossey (Karisoke). Most exclusive lodges in East Africa.",
    best_time:"Jun–Sep and Dec–Feb (dry seasons). Permits sell out — book 6–12 months in advance.",
    getting_there:"2.5 hr drive from Kigali north to Musanze/Ruhengeri then 30 min to park headquarters.",
    accommodations:[
      { name:"Bisate Lodge", type:"lodge", tier:"luxury", url:"https://andBeyond.com", notes:"&Beyond. 6 villas. Forested hillside. 30 min walk to gorillas. Extraordinary." },
      { name:"Singita Kwitonda Lodge", type:"lodge", tier:"luxury", url:"https://singita.com", notes:"Ultra luxury. 12 suites. Park boundary.", },
      { name:"Sabyinyo Silverback Lodge", type:"lodge", tier:"luxury", url:"https://governorscamp.com", notes:"Governors' Camp. 8 cottages. Community-owned land." },
      { name:"Mountain Gorilla View Lodge", type:"lodge", tier:"mid", url:"https://volcanoessafaris.com", notes:"Good mid-range. Volcano views." },
    ],
    activities:[
      { name:"Mountain gorilla trekking — Rwanda Volcanoes NP", type:["gorillas","wildlife","hiking","photography","luxury"], duration:8, cost_usd:1500, rating:5.0, notes:"$1,500pp permit (mandatory — Rwanda Development Board). 12 habituated families. 96 permits per day. Trek 1–5 hrs through bamboo and montane forest. 1 hour with gorillas. Most accessible trekking from Kigali — possible as a very long day trip. Reserve 6–12 months in advance for peak season.", emoji:"🦍" },
      { name:"Golden monkey tracking", type:["primates","wildlife","hiking","photography"], duration:5, cost_usd:100, rating:4.7, notes:"Golden monkeys — endemic to Virunga region. Playful, acrobatic, vivid coloring. Track through bamboo forest. Very different to gorillas — much faster-moving groups.", emoji:"🐒" },
      { name:"Dian Fossey Karisoke Research Centre hike", type:["hiking","history","conservation","nature"], duration:6, cost_usd:75, rating:4.6, notes:"Hike to Gorillas in the Mist site. Visit Fossey's camp and grave. Learn about mountain gorilla research and conservation history. Moderate hike through forest.", emoji:"🌿" },
      { name:"Twin Lakes (Burera & Ruhondo) boat tour", type:["nature","relaxation","photography"], duration:3, cost_usd:40, rating:4.5, notes:"Beautiful volcanic lakes northeast of Musanze. Canoe on Lake Burera. Village life, papyrus birds, dramatic scenery.", emoji:"⛵" },
    ],
  },
  nyungwe_forest: {
    id:"nyungwe_forest", label:"Nyungwe Forest National Park", country:"Rwanda", region:"rwanda",
    tags:["primates","birds","hiking","nature","adventure","canopy"],
    description:"East Africa's largest montane forest — 1,013 sq km of ancient rainforest. 13 primate species including chimpanzees and colobus monkeys. Africa's only canopy walkway over rainforest. Over 310 bird species. Combined well with Volcanoes NP on a Rwanda circuit.",
    best_time:"Jun–Sep and Dec–Feb. Canopy walkway accessible year-round.",
    getting_there:"5–6 hr drive from Kigali or 1.5 hr from Lake Kivu.",
    accommodations:[
      { name:"One&Only Nyungwe House", type:"lodge", tier:"luxury", url:"https://oneandonlyresorts.com", notes:"Tea plantation setting. Outstanding luxury." },
      { name:"Nyungwe Top View Hill Hotel", type:"hotel", tier:"mid", notes:"Forest edge. Good base." },
    ],
    activities:[
      { name:"Chimpanzee tracking — Cyamudongo", type:["primates","wildlife","hiking"], duration:5, cost_usd:100, rating:4.7, notes:"Track habituated chimpanzees in the forest. Also 12 other primate species — Angola colobus, L'Hoest's monkey, olive baboon, vervet.", emoji:"🐒" },
      { name:"Canopy walkway — 70m above forest floor", type:["adventure","nature","photography","birds"], duration:3, cost_usd:60, rating:4.8, notes:"Africa's only rainforest canopy walkway. 90m long, 70m above the forest floor. Incredible bird's-eye view. Colobus monkeys above and below. Heart-pounding for those with vertigo.", emoji:"🌿" },
      { name:"Waterfall trail hiking", type:["hiking","nature","adventure"], duration:4, cost_usd:40, rating:4.5, notes:"8 km trail to Isumo Waterfall. Ancient orchids, pitcher plants, giant tree ferns. Forest feels primeval and undisturbed.", emoji:"💧" },
    ],
  },

  // ══════════════════════════ ETHIOPIA ═══════════════════════════════════════
  addis_ababa: {
    id:"addis_ababa", label:"Addis Ababa", country:"Ethiopia", region:"ethiopia",
    tags:["city","culture","history","food","gateway","museum","coffee"],
    description:"Africa's political capital and Ethiopia's commercial heart. One of Africa's highest cities (2,355m). Rich museum scene — National Museum houses Lucy (3.2 million year old skeleton). Merkato — Africa's largest open-air market. Ethiopian coffee ceremony is world famous. Gateway to all Ethiopian circuits.",
    best_time:"Year-round. Oct–Jan best weather.",
    getting_there:"Bole International Airport (ADD) — Ethiopian Airlines hub, direct flights from most world cities.",
    accommodations:[
      { name:"Sheraton Addis", type:"hotel", tier:"luxury", url:"https://www.marriott.com", notes:"Outstanding. Pools, spa, gardens." },
      { name:"Hyatt Regency Addis Ababa", type:"hotel", tier:"luxury", notes:"City centre. Modern." },
      { name:"Capital Hotel & Spa", type:"hotel", tier:"mid", notes:"Good value mid-range." },
    ],
    activities:[
      { name:"National Museum — Lucy (Australopithecus afarensis)", type:["history","education","culture"], duration:2, cost_usd:5, rating:4.7, notes:"Lucy's bones (Dinknesh in Amharic) — 3.2 million years old. Found in Hadar 1974. The single most important human ancestor discovery ever made. Remarkable exhibits on Ethiopia's ancient kingdoms.", emoji:"🦴" },
      { name:"Ethiopian coffee ceremony", type:["culture","food","tradition"], duration:1.5, cost_usd:10, rating:4.8, notes:"Ethiopia is the birthplace of coffee. Traditional ceremony: green beans roasted, ground by hand, brewed three times. Frankincense burned. 3 rounds of coffee (abol, tona, baraka). Most important Ethiopian hospitality tradition.", emoji:"☕" },
      { name:"Merkato — Africa's largest open-air market", type:["culture","shopping","food"], duration:3, cost_usd:0, rating:4.4, notes:"Sprawling market of 7,000+ stalls. Spices, coffee, clothing, electronics, traditional crafts. Overwhelming and fascinating. Go with a guide.", emoji:"🛒" },
      { name:"Holy Trinity Cathedral & Patriarchate", type:["history","religion","architecture"], duration:1.5, cost_usd:3, rating:4.5, notes:"Most important church in Ethiopia. Ethiopian Orthodox Christianity. Haile Selassie and Empress Menen buried here. Stunning stained glass by artist Afewerk Tekle.", emoji:"✝️" },
    ],
  },
  lalibela: {
    id:"lalibela", label:"Lalibela", country:"Ethiopia", region:"ethiopia",
    tags:["history","culture","religion","architecture","UNESCO","photography"],
    description:"The 'Jerusalem of Africa' — 11 medieval rock-hewn churches carved from solid volcanic rock in the 12th–13th century AD. UNESCO World Heritage Site. Monks still celebrate mass inside. Most extraordinary Christian heritage site outside the Holy Land. Ethiopian Orthodox Christmas (Genna) and Easter (Fasika) here are bucket-list experiences.",
    best_time:"Oct–Jan best weather. Ethiopian Christmas (Jan 7) and Timkat (Jan 19) — extraordinary crowds and ceremony. Apr–May for Ethiopian Easter.",
    getting_there:"55 min flight from Addis Ababa on Ethiopian Airlines. Or overland 12 hrs.",
    accommodations:[
      { name:"Lalibela Mountain View Lodge", type:"lodge", tier:"mid", notes:"Good mountain views. Full board available." },
      { name:"Maribela Hotel", type:"hotel", tier:"budget", notes:"Basic but very well located near the churches." },
      { name:"Hudad Eco-Lodge", type:"ecolodge", tier:"mid", notes:"Remote hilltop above Lalibela. Stunning views. 3 hr mule ride from town.", },
    ],
    activities:[
      { name:"Rock-hewn churches guided tour — full day", type:["history","religion","architecture","photography"], duration:8, cost_usd:50, rating:5.0, notes:"11 churches carved down into rock — most over 800 years old. Bet Giyorgis (St. George) is the masterpiece — a perfect cross carved 15m deep. Priests in colourful robes. Ancient illuminated manuscripts. Pilgrims from across Ethiopia. The experience of a lifetime.", emoji:"⛪" },
      { name:"Ethiopian Christmas mass at Lalibela (Jan 7)", type:["culture","religion","photography"], duration:10, cost_usd:50, rating:5.0, notes:"Ethiopian Orthodox Genna — the most extraordinary religious gathering in Africa. All-night church services, white-robed pilgrims with candles, chanting priests in beautiful vestments, torchlit processions. Plan 1 year ahead.", emoji:"🕯" },
      { name:"Yimrhane Kristos cave church", type:["history","religion","architecture"], duration:3, cost_usd:15, rating:4.7, notes:"Earlier than Lalibela's carved churches — Aksumite-style inside a cave, perfectly preserved. Hundreds of mummified bodies of medieval pilgrims. 2 hr from Lalibela town.", emoji:"🪦" },
    ],
  },
  simien_mountains: {
    id:"simien_mountains", label:"Simien Mountains National Park", country:"Ethiopia", region:"ethiopia",
    tags:["hiking","wildlife","nature","photography","adventure","UNESCO","trekking"],
    description:"UNESCO World Heritage Site. Africa's most dramatic mountain scenery — jagged escarpments plunging 1,500m to the rift valley below. Home to endemic Gelada baboons (blood-heart monkeys), endangered Walia ibex and rare Ethiopian wolf. Base town Debark. Trek routes 1–10+ days. Ras Dashen — Ethiopia's highest peak (4,550m).",
    best_time:"Oct–Jan (dry season, clear skies, golden light). Avoid Jun–Aug rains. Sep spectacular for meskel flowers covering the mountain.",
    getting_there:"4 hr drive from Gondar (north), 90 min from Gondar to Debark. Fly Addis–Gondar (1 hr, Ethiopian Airlines).",
    accommodations:[
      { name:"Limalimo Lodge", type:"lodge", tier:"luxury", url:"https://www.limalimolodge.com", notes:"On the escarpment rim. Outstanding views. Community lodge." },
      { name:"Simien Lodge", type:"lodge", tier:"mid", url:"https://www.simien-lodge.com", notes:"Inside the park at Sankaber. Comfortable base for trekking." },
      { name:"Camping in the park", type:"camp", tier:"budget", notes:"Multiple designated campsites along the trail. Essential for multi-day treks." },
    ],
    activities:[
      { name:"Gelada baboon trekking encounter", type:["wildlife","photography","nature","hiking"], duration:4, cost_usd:30, rating:5.0, notes:"Geladas — the 'blood-heart monkeys' — live only in Ethiopia's highlands. Groups of 400–800 in single troop. Walk within metres of them as they graze. Most remarkable primate encounter outside gorilla trekking. Free from Simien Lodge or guided walk.", emoji:"🐒" },
      { name:"Escarpment hike — Imet Gogo viewpoint", type:["hiking","photography","nature"], duration:6, cost_usd:40, rating:5.0, notes:"Imet Gogo (3,926m) — 360-degree view over the escarpment. Ethiopia's most photographed landscape. Geladas grazing on the cliff edge. Africa at its most dramatic.", emoji:"🏔" },
      { name:"Ras Dashen summit attempt (4,550m)", type:["hiking","adventure","achievement"], duration:6, cost_usd:200, rating:4.8, notes:"6-day trek minimum. Ethiopia's highest peak, 4th highest in Africa. Technical final push but non-technical. Park fee, guide and scout all required. An extraordinary achievement.", emoji:"🏔" },
      { name:"Walia ibex and Ethiopian wolf search", type:["wildlife","photography","nature"], duration:5, cost_usd:50, rating:4.7, notes:"Walia ibex (endemic, <500 individuals). Ethiopian wolf (world's rarest canid, <500). Dawn and dusk viewing best. Ethiopia endemic wildlife is truly unique.", emoji:"🐺" },
      { name:"Multi-day Simien trekking safari (4–8 days)", type:["hiking","adventure","wildlife","camping"], duration:96, cost_usd:300, rating:4.9, notes:"From $300pp for 4-day package — varies by operator. Camp to camp through the most dramatic scenery in Africa. Guide, scout and mule transport included. Sleeping at 3,600m+ under extraordinary stars.", emoji:"⛺" },
    ],
  },
  danakil_depression: {
    id:"danakil_depression", label:"Danakil Depression", country:"Ethiopia", region:"ethiopia",
    tags:["adventure","geology","nature","photography","extreme","culture"],
    description:"One of the most extreme places on Earth. 120m below sea level — the lowest point in Africa. Average temperature 35°C (95°F) — the world's hottest inhabited place. Erta Ale — one of very few permanent lava lakes on Earth. Dallol — neon-yellow sulfur springs in the hottest geological area on the planet. Afar tribal territory. Camel caravans still carry salt across the desert.",
    best_time:"Oct–Mar only (avoid Apr–Sep extreme heat). Tours typically 3–4 days.",
    getting_there:"Fly to Mekele or Semera. 4WD convoy with armed escort required — Afar Security.",
    accommodations:[
      { name:"Camping in the desert", type:"camp", tier:"budget", notes:"No permanent lodges. Tents provided by tour operator. Bring sleeping bag — cold at night despite daytime heat." },
    ],
    activities:[
      { name:"Erta Ale lava lake night hike", type:["adventure","geology","photography","extreme"], duration:12, cost_usd:120, rating:5.0, notes:"4–5 hr hike at night to volcano summit. One of 5 permanent lava lakes on Earth — glowing red cauldron at the summit. Sleep at the rim. Descend at dawn. Otherworldly and unforgettable. Armed escort required.", emoji:"🌋" },
      { name:"Dallol sulfur springs and salt flats", type:["geology","photography","nature","extreme"], duration:4, cost_usd:80, rating:5.0, notes:"Neon yellows, greens and oranges of the hydrothermal field — looks like another planet. Boiling acid pools, salt pillars, bubbling gas vents. Hottest geological area on Earth. 45°C+ ambient temperature. Extraordinary photographs. Armed escort required.", emoji:"🌡" },
      { name:"Salt lake and Afar camel caravan", type:["culture","photography","nature"], duration:3, cost_usd:40, rating:4.7, notes:"Watch the Afar salt miners extract slabs from Lake Karum with hand tools — unchanged for 1,000 years. Camel caravans carry salt to the highlands. Ancient trade still operating.", emoji:"🐪" },
      { name:"Full Danakil Depression 3-day expedition", type:["adventure","geology","culture","extreme"], duration:72, cost_usd:500, rating:5.0, notes:"From $500pp for 3-day package including Erta Ale, Dallol, salt lake and Afar villages. Operator organises 4WD convoy, armed escort, camping, food. Worldsun Ethiopia Tours and Grand Holidays Ethiopia highly recommended. Yellow fever vaccination required.", emoji:"🗺" },
    ],
  },

  // ══════════════════════════ DJIBOUTI ═══════════════════════════════════════
  djibouti_city: {
    id:"djibouti_city", label:"Djibouti City", country:"Djibouti", region:"djibouti",
    tags:["city","culture","gateway","food","coast"],
    description:"Tiny but strategic nation at the Horn of Africa — junction of the Red Sea and Gulf of Aden. Djibouti City is a French-colonial port town with a fascinating mix of Somali, Afar, French and Arab cultures. Gateway to Lake Assal and Lac Abbé.",
    best_time:"Oct–Apr (avoids extreme summer heat). Whale sharks Nov–Feb.",
    getting_there:"Djibouti–Ambouli International Airport (JIB) — served by Ethiopian, flydubai, Turkish, Air France.",
    accommodations:[
      { name:"Kempinski Palace Djibouti", type:"hotel", tier:"luxury", url:"https://www.kempinski.com", notes:"Best in country. Beach access. Pool." },
      { name:"Djibouti Palace Kempinski", type:"hotel", tier:"mid", notes:"Seafront. Good restaurant." },
    ],
    activities:[
      { name:"Lac Assal salt lake (−153m below sea level)", type:["nature","geology","photography"], duration:4, cost_usd:30, rating:4.9, notes:"Lowest point in Africa. Saltier than the Dead Sea. Blinding white salt crust on a turquoise lake. Surrounded by black lava. Afar nomads extract salt. Extraordinary landscape.", emoji:"🧂" },
      { name:"Lac Abbé flamingos & termite chimneys", type:["nature","birds","photography","geology"], duration:8, cost_usd:60, rating:4.9, notes:"Surreal landscape of limestone chimneys up to 50m tall — Jurassic Park appearance. Flamingos in the lakes. Sunrise here is Africa's most otherworldly. Bubbling hot springs. Afar nomad camps.", emoji:"🦩" },
      { name:"Whale shark snorkeling — Gulf of Tadjoura (Nov–Feb)", type:["marine","wildlife","diving","adventure"], duration:5, cost_usd:95, rating:5.0, notes:"One of Earth's top whale shark destinations. Nov–Feb the whale sharks congregate reliably in the Gulf of Tadjoura. Multiple sharks on each dive. Snorkeling (no certification needed). Exceptional.", emoji:"🦈" },
      { name:"Day de Ghoubet snorkeling — whales & dolphins", type:["marine","wildlife","diving"], duration:5, cost_usd:75, rating:4.7, notes:"Humpback whales (Nov–Jan), spinner and bottlenose dolphins, whale sharks. Extraordinary underwater wildlife in a volcanic bay.", emoji:"🐋" },
    ],
  },

  // ══════════════════════════ ERITREA ════════════════════════════════════════
  asmara: {
    id:"asmara", label:"Asmara", country:"Eritrea", region:"eritrea",
    tags:["history","culture","architecture","city","art_deco","UNESCO"],
    description:"One of the best-preserved Modernist cities in the world. Italian colonial architecture from the 1930s — art deco, futurist and functionalist buildings remain intact. UNESCO World Heritage Site since 2017. Often called 'La Piccola Roma' (Little Rome). Relaxed, safe and extraordinarily photogenic.",
    best_time:"Oct–Apr. High altitude (2,325m) means pleasant year-round temperatures.",
    getting_there:"Asmara International Airport (ASM) — Ethiopian Airlines, Turkish, EgyptAir.",
    accommodations:[
      { name:"Intercontinental Hotel Asmara", type:"hotel", tier:"mid", notes:"Best in Asmara. Italian colonial building." },
      { name:"Crystal Hotel", type:"hotel", tier:"budget", notes:"Central. Clean. Affordable." },
    ],
    activities:[
      { name:"Asmara art deco architecture walking tour", type:["history","architecture","photography","culture"], duration:4, cost_usd:20, rating:4.8, notes:"Fiat Tagliero Building (1938, no supporting columns — revolutionary construction), Cinema Impero, Cinema Roma, Bar Zilli, Orthodox Cathedral. Best-preserved Modernist city outside Europe. Walking tours with licensed guides.", emoji:"🏛" },
      { name:"Medebar metal market", type:["culture","shopping","photography"], duration:2, cost_usd:0, rating:4.5, notes:"Craftsmen turn war scrap metal into household goods. Extraordinary recycling economy. Visa and petrol cans turned into cups, pots, lamps. Remarkable.", emoji:"🔨" },
      { name:"Red Sea coastal trip to Massawa", type:["history","culture","nature","coast"], duration:7, cost_usd:50, rating:4.6, notes:"Dramatic 2-hr descent on winding road from highlands to coast. Ottoman-era Massawa — ancient coral architecture, sea views. Dahlak Archipelago coral reefs (advance permit required).", emoji:"🌊" },
    ],
  },

  // ══════════════════════════ BURUNDI ════════════════════════════════════════
  bujumbura: {
    id:"bujumbura", label:"Bujumbura & Lake Tanganyika", country:"Burundi", region:"burundi",
    tags:["city","nature","relaxation","lake","culture","history"],
    description:"Burundi's largest city on Lake Tanganyika — the world's second deepest lake (1,470m) and second largest by volume. Excellent beaches with the clearest freshwater in Africa. Hippos at Rusizi River. Chimpanzees at Kibira National Park. Emerging from decades of instability — security improving significantly.",
    best_time:"May–Sep and Nov–Feb dry seasons.",
    getting_there:"Bujumbura International Airport (BJM) — Ethiopian Airlines, Kenya Airways, RwandAir.",
    accommodations:[
      { name:"Saga Hotel", type:"hotel", tier:"mid", notes:"Lake views. Pool. Good restaurant." },
      { name:"Golden Tulip Bujumbura", type:"hotel", tier:"mid", notes:"City centre. Business hotel." },
    ],
    activities:[
      { name:"Lake Tanganyika swimming & snorkeling", type:["nature","relaxation","marine"], duration:3, cost_usd:10, rating:4.5, notes:"World's second deepest lake. Crystal clear freshwater — visibility 20m+. Endemic cichlid fish — 250+ species found nowhere else on Earth. Snorkel among the brightest freshwater fish.", emoji:"🏊" },
      { name:"Source of the Nile spring visit", type:["history","nature","education"], duration:3, cost_usd:15, rating:4.4, notes:"Burundi claims the southernmost source of the Nile at Ruvironza/Kagera headwaters. Small but historically significant. Pyramid monument marks the spot.", emoji:"💧" },
      { name:"Kibira National Park chimp tracking", type:["primates","wildlife","hiking"], duration:5, cost_usd:60, rating:4.5, notes:"East Africa's least-visited chimp park. 800 chimpanzees in montane forest. Very few tourists — extremely authentic experience.", emoji:"🐒" },
      { name:"Rusizi National Park — hippos at sunrise", type:["wildlife","nature","photography"], duration:3, cost_usd:20, rating:4.4, notes:"Morning boat trip on the Rusizi River delta. Large hippo populations. Crocodiles. Waterbirds. Beautiful views to Congo DRC across the river.", emoji:"🦛" },
    ],
  },

  // ══════════════════════════ SOUTH SUDAN ════════════════════════════════════
  juba: {
    id:"juba", label:"Juba & South Sudan", country:"South Sudan", region:"south_sudan",
    tags:["culture","adventure","wildlife","extreme","photography","tribes"],
    description:"World's newest country (independence 2011). Juba is the capital on the Nile. South Sudan offers an extraordinarily authentic and off-the-beaten-track Africa — Mundari cattle camps, Boma National Park's untouched wildlife, the Sudd wetlands. Not for first-time African travelers. Security has improved significantly since 2020.",
    best_time:"Nov–Mar (dry season). Avoid Apr–Sep.",
    getting_there:"Juba International Airport (JUB) — Ethiopian, Kenya Airways, RwandAir, flydubai.",
    accommodations:[
      { name:"Juba Radisson Blu", type:"hotel", tier:"luxury", url:"https://www.radissonhotels.com", notes:"Best in South Sudan. Pool, restaurant, secure compound." },
      { name:"Crown Hotel Juba", type:"hotel", tier:"mid", notes:"Reliable mid-range. Central Juba." },
    ],
    activities:[
      { name:"Mundari cattle camp photography experience", type:["culture","photography","community"], duration:8, cost_usd:80, rating:5.0, notes:"The Mundari people cover themselves and their prized Ankole cattle in ash from dung fires. Most extraordinary human photography subject in East Africa. Surreal orange haze at golden hour. Access with experienced local guide and interpreter essential.", emoji:"🐄" },
      { name:"Boma National Park wildlife expedition", type:["wildlife","adventure","nature"], duration:3, cost_usd:200, rating:4.7, notes:"Second largest mammal migration in the world (after Serengeti) — white-eared kob, topi, elephant. Almost completely unexplored. Charter flight from Juba. Truly wild Africa.", emoji:"🦌" },
      { name:"Nile River boat trip from Juba", type:["nature","relaxation","culture"], duration:3, cost_usd:30, rating:4.3, notes:"Nile River cruising through papyrus swamps south of Juba. Nile monitor lizards, hippos, Nile crocs, Egyptian geese, herons.", emoji:"🚢" },
    ],
  },

  // ══════════════════════════ SOMALIA ════════════════════════════════════════
  somaliland: {
    id:"somaliland", label:"Somaliland (Hargeisa)", country:"Somaliland / Somalia", region:"somalia",
    tags:["culture","history","adventure","art","extreme","unique"],
    description:"Somaliland (self-declared independent republic in northern Somalia) is significantly safer than Somalia proper and increasingly accessible to adventurous travelers. Hargeisa has unique attractions including war memorial tanks, Laas Geel cave paintings (6,000+ years old) and vibrant camel markets. Not to be confused with Somalia — different administration and vastly different safety profile.",
    best_time:"Nov–Apr. Avoid Jun–Aug rains.",
    getting_there:"Egal International Airport (HGA) in Hargeisa — Ethiopian Airlines, FlyDubai, Jubba Airways.",
    accommodations:[
      { name:"Mansoor Hotel", type:"hotel", tier:"mid", notes:"Best in Hargeisa. Pool. Restaurant. Central." },
      { name:"Rays Hotel", type:"hotel", tier:"budget", notes:"Affordable. Reliable. Good value." },
    ],
    activities:[
      { name:"Laas Geel cave paintings", type:["history","archaeology","culture","photography"], duration:3, cost_usd:30, rating:5.0, notes:"6,000–11,000 year old rock art in extraordinary preservation — among Africa's oldest and best-preserved cave paintings. Polychrome images of cattle and humans. Discovered only in 2002. Remarkable and completely uncrowded.", emoji:"🎨" },
      { name:"Hargeisa war memorial & camel market", type:["history","culture","photography"], duration:3, cost_usd:0, rating:4.4, notes:"Soviet-era warplane on concrete plinth — memorial to 1988 civil war bombardment. Largest camel market in the world — 10,000+ camels traded weekly. Extraordinary immersion.", emoji:"🐪" },
      { name:"Berbera beach & Red Sea coast", type:["nature","beach","relaxation"], duration:5, cost_usd:50, rating:4.4, notes:"Pristine and deserted Red Sea beaches. Historic Ottoman fort. Excellent snorkeling and diving — completely uncrowded reefs. 3 hr drive from Hargeisa.", emoji:"🏖" },
    ],
  },
};

// ─────────────────────────────────────────────────────────────────────────────
// PACKAGES — Real tours from all operators
// ─────────────────────────────────────────────────────────────────────────────
export const PACKAGES: Package[] = [
  // ── KENYA ──
  {
    id:"pkg_mara_1day", name:"01 Day Maasai Mara Day Trip",
    source:"Jae Travel Expeditions", source_url:"https://www.jaetravel.co.ke", source_contact:"jaetravelexpeditions@gmail.com",
    days:1, nights:0, region:"kenya",
    tags:["wildlife","nature","budget","day_trip","big_five"],
    route:["nairobi","masai_mara","nairobi"],
    highlights:["Early morning road transfer Nairobi → Mara","Full day Big Five game drive","Packed lunch in the bush","Return road transfer to Nairobi"],
    price_usd_per_person:{ two_pax:180 },
    meal_plan:"Packed lunch included",
    includes:["Road transfers both ways","Game drive","Packed lunch","Taxes / VAT"],
    excludes:["Park entry fees (client pays directly to KWS ~$80/person)","Tips ($10/day pp guideline)","International flights","Visa fees","Personal items","Maasai village visit ($30pp optional)"],
    tip_guideline:"$10 per person per day to guide",
    important_notes:["Full day game drive — departure Nairobi 0600hrs, return ~2100hrs","Park entry fee is 12hr rate, paid at gate","Pre-book 48hrs in advance"],
  },
  {
    id:"pkg_mara_4day_maisha", name:"Masai Mara is Calling — Mara Maisha Camp",
    source:"Berleen Safaris Ltd", source_url:"https://berleensafaris.com", source_contact:"Tours@berleensafaris.com",
    days:4, nights:3, region:"kenya",
    tags:["wildlife","nature","culture","mid-range","big_five"],
    route:["nairobi","masai_mara","masai_mara","masai_mara","nairobi"],
    highlights:[
      "Day 1: Airport arrival → Nairobi Hilton Garden Inn. Complimentary Giraffe Centre or Maasai Manyatta cultural visit",
      "Day 2: Drive to Masai Mara (5–6 hrs). Afternoon game drive on arrival",
      "Day 3: Full day Big Five game drive — lion, leopard, cheetah, elephant, buffalo. Optional balloon safari ($520pp)",
      "Day 4: Morning drive. Return to Nairobi. Airport drop-off via Nairobi highlights"
    ],
    price_usd_per_person:{
      monthly:{
        "Jan 05–Feb 28":{ two_pax:1390, four_pax:1205, six_pax:1145, eight_pax:1205, ten_pax:1170, twelve_pax:1145, single_supplement:295 },
        "Mar 01–May 31":{ two_pax:1335, four_pax:1150, six_pax:1085, eight_pax:1150, ten_pax:1110, twelve_pax:1085, single_supplement:260 },
        "Jun 01–Jun 14":{ two_pax:1390, four_pax:1205, six_pax:1145, eight_pax:1205, ten_pax:1170, twelve_pax:1145, single_supplement:295 },
        "Jun 15–Jun 30":{ two_pax:1705, four_pax:1520, six_pax:1460, eight_pax:1520, ten_pax:1485, twelve_pax:1460, single_supplement:470 },
        "Jul 01–Sep 30 (Peak — Migration)":{ two_pax:1980, four_pax:1760, six_pax:1695, eight_pax:1765, ten_pax:1725, twelve_pax:1695, single_supplement:470 },
        "Oct 01–Oct 31":{ two_pax:1665, four_pax:1450, six_pax:1380, eight_pax:1450, ten_pax:1410, twelve_pax:1380, single_supplement:295 },
        "Nov 01–Dec 22":{ two_pax:1595, four_pax:1385, six_pax:1315, eight_pax:1385, ten_pax:1345, twelve_pax:1315, single_supplement:260 },
        "Dec 23–Jan 05 (Festive)":{ two_pax:2065, four_pax:1855, six_pax:1785, eight_pax:1855, ten_pax:1815, twelve_pax:1985, single_supplement:435 },
      }
    },
    meal_plan:"Nil Day 1 (B&B Nairobi), Full board Masai Mara Days 2–4",
    includes:["Airport arrival/departure transfers","B&B Hilton Garden Inn Nairobi","Full board at Mara Maisha Camp (deluxe tent)","English-speaking driver-guide","Unlimited drinking water in vehicle","Game drives as per itinerary","Park entry fees (1 day — 12hr rate)","Complimentary Maasai village visit","Exclusive safari minivan use"],
    excludes:["International airfares","Kenya visa (apply at kenyaevisa.go.ke)","Balloon safari ($520 adult / $400 child 5–11yrs)","Travel & medical insurance","Tips ($15–20/day pp to guide directly)","Optional park fee Day 2: $100pp Jan–Jun / $200pp Jul–Dec","Land Cruiser upgrade (available on request at supplement)","Meals not specified"],
    season_notes:"Peak season Jul–Sep (Great Migration). Low season Mar–May. Festive premium Dec 23–Jan 5.",
    tip_guideline:"$15–20 per person per day to guide directly",
    important_notes:["No game drive Day 2 included — optional at $100–200pp extra","Park entry fee now 12hr/day (amended from previous 24hrs)","Minimum 2 passengers","Single supplement: max 3 singles per booking"],
  },
  {
    id:"pkg_kenya_7day_budget", name:"Best of Kenya 7 Days Budget Shared Safari",
    source:"Jae Travel Expeditions", source_url:"https://www.jaetravel.co.ke", source_contact:"info@jaetravel.co.ke | +254 726 485228",
    days:7, nights:6, region:"kenya",
    tags:["wildlife","nature","budget","shared","comprehensive","big_five"],
    route:["nairobi","masai_mara","masai_mara","lake_nakuru","lake_naivasha","amboseli","amboseli","nairobi"],
    highlights:[
      "Day 1: Drive Nairobi → Masai Mara (5 hrs via Rift Valley viewpoint). Afternoon game drive. Rhino Tourist Camp",
      "Day 2: Full day Big Five game drive — Masai Mara. Rhino Tourist Camp",
      "Day 3: Drive Mara → Lake Nakuru NP. Game drive: flamingos, rhinos, tree-climbing lions. Buraha Zenoni Hotel",
      "Day 4: Dawn game drive Lake Nakuru → drive to Naivasha. Boat ride + Crescent Island walk. Leisure Apex Resort",
      "Day 5: Drive Naivasha → Amboseli (4 hrs). Arrive camp. Afternoon elephant drive. Manjaro Tented Camp",
      "Day 6: Full day Amboseli — elephants with Kilimanjaro. Manjaro Tented Camp",
      "Day 7: Drive Amboseli → Nairobi (4 hrs). Drop-off city centre or airport"
    ],
    price_usd_per_person:{ four_pax:1490, six_pax:1355 },
    meal_plan:"Lunch Day 1 only, Full board Days 2–6, Breakfast & Lunch Day 7",
    includes:["All accommodation (4x double rooms)","All listed activities","Shared safari landcruiser transport","All meals as specified day-by-day","Boat ride on Lake Naivasha","Guided Crescent Island walk","All park entry fees","Drinking water all days","Taxes / VAT"],
    excludes:["International flights","Tips ($10/day pp)","Optional Maasai village Day 3 ($30pp)","Personal items (souvenirs, travel insurance, visa fees)"],
    tip_guideline:"$10 per person per day",
    important_notes:["Shared vehicle — not private. Up to 7 pax per vehicle","Flexible dates — reference trip Aug 12–18 2026"],
  },
  {
    id:"pkg_kenya_13day", name:"13 Days / 12 Nights Grand Kenya Safari",
    source:"Berleen Safaris Ltd", source_url:"https://berleensafaris.com", source_contact:"Tours@berleensafaris.com",
    days:13, nights:12, region:"kenya",
    tags:["wildlife","nature","culture","comprehensive","premium","big_five","gorilla"],
    route:["nairobi","nairobi","ol_pejeta","ol_pejeta","samburu","samburu","lake_nakuru","masai_mara","masai_mara","masai_mara","lake_naivasha","amboseli","amboseli","nairobi"],
    highlights:[
      "Days 1–2: Nairobi — David Sheldrick, Giraffe Centre, Karen Blixen Museum, city tour. Hilton Garden Inn",
      "Days 3–4: Ol Pejeta Conservancy — last two northern white rhinos, chimpanzee sanctuary, equator crossing. Maisha Sweetwaters Camp",
      "Days 5–6: Samburu Game Reserve — gerenuk, reticulated giraffe, Beisa oryx, Somali ostrich, leopards. Ashnil Samburu Camp",
      "Day 7: Lake Nakuru — flamingos, Rothschild's giraffe, black & white rhino. Lake Nakuru Lodge",
      "Days 8–10: Masai Mara — Big Five game drives, optional balloon safari, Maasai village cultural visit. Mara Maisha Camp",
      "Day 10: Lake Naivasha — boat ride + Crescent Island walk. Lake Naivasha Sopa Resort",
      "Days 11–12: Amboseli — big-tusked elephants + Kilimanjaro dawn photography. Kibo Safari Camp",
      "Day 13: Return Nairobi — fly out"
    ],
    price_usd_per_person:{ note:"Quote on request — comprehensive 13-day itinerary, price varies by season and group size. Contact Berleen Safaris directly." },
    meal_plan:"Nil Days 1–2 (B&B Nairobi), Full board Days 3–12, Nil Day 13",
    includes:["All airport transfers in Kenya","All accommodation as listed","All game drives and park activities","All park entry fees","Taxes / VAT"],
    excludes:["International airfares","Kenya visa","Dinners Days 1–2 and Day 13","Balloon safari ($520pp optional)","Chimpanzee sanctuary visit (extra cost)","Tips ($15–20/day pp to guide)","Personal items (souvenirs, insurance, visa fees)","Travel insurance"],
    tip_guideline:"$15–20 per person per day to guide directly",
  },
  // ── TANZANIA ──
  {
    id:"pkg_serengeti_4day_finest", name:"Serengeti Finest — 4 Days",
    source:"Berleen Safaris Ltd", source_url:"https://berleensafaris.com", source_contact:"Tours@berleensafaris.com",
    days:4, nights:3, region:"tanzania",
    tags:["wildlife","nature","migration","mid-range","big_five"],
    route:["arusha","serengeti","serengeti","serengeti","arusha"],
    highlights:[
      "Day 1: Airport arrival, African Tulip Hotel Arusha. Optional activities (coffee farm, canoeing)",
      "Day 2: Drive to Serengeti. Game drive en route. Full afternoon game drive — central Serengeti (Seronera)",
      "Day 3: Full day game drive. Follow migration. Northern Serengeti if in season (Jul–Oct). Lion, leopard, cheetah. Moyo Tented Camp",
      "Day 4: Early morning game drive before return to Arusha"
    ],
    price_usd_per_person:{
      high_season:{ two_pax:1980, four_pax:1695, six_pax:1615, single_supplement:210 },
      low_season:{ two_pax:1925, four_pax:1665, six_pax:1580, single_supplement:200 },
    },
    meal_plan:"Nil Day 1 (hotel), Full board Days 2–4",
    includes:["English-speaking professional guide","4x4 Land Cruiser with pop-up roof (private)","All park entry fees & Ngorongoro transit fees (VAT inclusive)","Unlimited drinking water throughout safari","Airport transfers"],
    excludes:["International airfares, visas, vaccinations, travel insurance","Balloon safari ($600pp)","Maasai village visit","Personal expenses (extra drinks, laundry)","Tips ($15–20/day pp to guide)"],
    season_notes:"High season: Jan–Mar, Jun–Dec (excl. festive). Low: Apr–May. Easter +$50pp/night. Christmas +$100pp/night. New Year +$100pp/night.",
    tip_guideline:"$15–20 per person per day to guide directly",
    important_notes:["Accommodation: Moyo Tented Camp","Max 6 clients per vehicle","Yellow fever vaccination required for Tanzania","Rates inclusive of 18% VAT"],
  },
  {
    id:"pkg_tanzania_6day", name:"6 Days Tanzania Northern Circuit Safari",
    source:"Berleen Safaris Ltd", source_url:"https://berleensafaris.com", source_contact:"Tours@berleensafaris.com",
    days:6, nights:5, region:"tanzania",
    tags:["wildlife","nature","comprehensive","mid-range","big_five","UNESCO"],
    route:["arusha","tarangire","serengeti","serengeti","ngorongoro","lake_manyara","arusha"],
    highlights:[
      "Day 1: Arrive Arusha (African Tulip Hotel)",
      "Day 2: Tarangire NP — up to 6,000 elephants, iconic baobabs, lion, leopard. Tarangire Elephant Springs / Conserve Camp / Katikati",
      "Day 3: Drive to Serengeti. Full game drive en route. Arrive central Serengeti. Katikati Camp",
      "Day 4: Full day Serengeti — Seronera leopards, lion, cheetah, migration herds. Katikati Camp",
      "Day 5: Descend into Ngorongoro Crater — all Big Five in one day, black rhino, 25,000 animals. Tloma Lodge",
      "Day 6: Lake Manyara NP — tree-climbing lions, flamingos, picnic lunch. Return Arusha for airport"
    ],
    price_usd_per_person:{
      high_season:{ two_pax:3630, four_pax:3170, six_pax:3025, single_supplement:410 },
      low_season:{ two_pax:3355, four_pax:2890, six_pax:2750, single_supplement:410 },
    },
    meal_plan:"Nil Day 1, Full board Days 2–5, Picnic Lunch Day 6",
    includes:["All airport transfers (private 4WD)","Land Cruiser with pop-up roof","Professional guide","Accommodation with meals as per itinerary","All wildlife reserve entry fees & concession fees","Drinking water in vehicle"],
    excludes:["International/domestic flights","Maasai village visit","Balloon safari","Meals not mentioned","Personal items","Travel & medical insurance","Tips ($15–20/day pp)"],
    season_notes:"High: Jan–Mar, Jun–Dec. Low: Apr–May. Easter +$50pp/night. Christmas/New Year +$100pp/night.",
    tip_guideline:"$15–20 per person per day",
    important_notes:["3 Tarangire accommodation options — prices shown are for Elephant Springs (highest)","Book flights after 1700hrs Day 6","Yellow fever required","Max 6 per vehicle","Rates include 18% VAT"],
  },
  {
    id:"pkg_tanzania_6day_ultimate", name:"Ultimate Tanzania Safari — Serengeti & Ngorongoro",
    source:"Berleen Safaris Ltd", source_url:"https://berleensafaris.com", source_contact:"Tours@berleensafaris.com",
    days:6, nights:5, region:"tanzania",
    tags:["wildlife","nature","premium","comprehensive","luxury","big_five"],
    route:["arusha","serengeti","serengeti","ngorongoro","ngorongoro","arusha"],
    highlights:[
      "Day 1: Arrive Arusha (African Tulip Hotel)",
      "Days 2–3: Two full days Serengeti game drives — Embalakai Serengeti Camp. Seronera leopards, lion, cheetah, migration",
      "Day 4: Drive Serengeti → Ngorongoro Conservation Area. Afternoon crater rim views",
      "Day 5: Full day Ngorongoro Crater — all Big Five including black rhino. Most dramatic game drive in East Africa",
      "Day 6: Return Arusha — Ngorongoro rim road, coffee stop, airport"
    ],
    price_usd_per_person:{
      monthly:{
        "January":{ two_pax:2925, four_pax:2520, six_pax:2375, eight_pax:2500, ten_pax:2415, twelve_pax:2355, single_supplement:320 },
        "February":{ two_pax:2925, four_pax:2520, six_pax:2375, single_supplement:320 },
        "March":{ two_pax:2905, four_pax:2480, six_pax:2335, single_supplement:220 },
        "April (excl. Easter)":{ two_pax:2670, four_pax:2265, six_pax:2120, single_supplement:250 },
        "May":{ two_pax:2670, four_pax:2265, six_pax:2120, single_supplement:250 },
        "June":{ two_pax:2905, four_pax:2500, six_pax:2355, single_supplement:300 },
        "July–September (Peak)":{ two_pax:2925, four_pax:2520, six_pax:2375, eight_pax:2500, ten_pax:2415, twelve_pax:2355, single_supplement:320 },
        "October":{ two_pax:2905, four_pax:2500, six_pax:2355, single_supplement:300 },
        "November":{ two_pax:2815, four_pax:2410, six_pax:2265, single_supplement:230 },
        "December 1–15":{ two_pax:2815, four_pax:2410, six_pax:2265, single_supplement:230 },
        "December 16–31 (Festive)":{ two_pax:2925, four_pax:2520, six_pax:2375, single_supplement:320 },
      }
    },
    meal_plan:"Nil Day 1, Full board Days 2–5, Nil Day 6",
    includes:["All airport transfers","4WD Land Cruiser with pop-up roof","Professional safari guide","Accommodation with meals as per itinerary","All park entry fees & concession fees","Mineral water during safari"],
    excludes:["International flights","Maasai village visit","Balloon safari (optional)","Meals not mentioned","Personal items","Travel & medical insurance","Tips ($15–20/day pp)"],
    tip_guideline:"$15–20 per person per day",
    important_notes:["Book international flights after 1700hrs Day 6","Yellow fever vaccination mandatory","Max 6 per vehicle","Rates include 18% VAT"],
  },
  // ── UGANDA ──
  {
    id:"pkg_uganda_gorilla_4day", name:"4 Days Bwindi Gorilla Trekking Safari",
    source:"Go Gorilla Trekking", source_url:"https://www.gogorillatrekking.com",
    days:4, nights:3, region:"uganda",
    tags:["gorillas","primates","wildlife","adventure","conservation","photography"],
    route:["kampala","bwindi","bwindi","kampala"],
    highlights:[
      "Day 1: Fly/drive Entebbe → Bwindi (charter 1 hr or 9 hr drive)",
      "Day 2: GORILLA TREKKING — mountain gorilla family for 1 hour ($800 permit). 30 min–9 hr trek through rainforest",
      "Day 3: Optional second trek or Batwa cultural trail / chimp tracking / bird walk",
      "Day 4: Morning forest walk. Transfer back to Entebbe/Kampala for flight"
    ],
    price_usd_per_person:{ from:1300, note:"From ~$1,300pp (2 pax) including transport, accommodation and meals. $800 gorilla permit NOT included — paid separately to Uganda Wildlife Authority. Varies by accommodation tier (budget–luxury)." },
    meal_plan:"Full board Days 1–3, Breakfast Day 4",
    includes:["Return transport Entebbe/Kampala ↔ Bwindi","All accommodation as specified","All meals as per itinerary","Bwindi park entrance fee","English-speaking driver-guide"],
    excludes:["Gorilla trekking permit ($800pp — paid to Uganda Wildlife Authority)","International flights","Uganda visa","Tips ($10–15/day pp)","Porter hire ($15 recommended)","Travel insurance"],
    tip_guideline:"$10–15 per person per day to guide + $15 to porter",
    important_notes:["$800 gorilla permit is mandatory and separate — book with Uganda Wildlife Authority or through operator months in advance","Dry seasons Jun–Sep and Dec–Feb — book permits 3–6 months ahead","Charter flight Entebbe → Kihihi saves 8 hrs driving ($250pp each way)","Max 8 people per gorilla family"],
  },
  {
    id:"pkg_uganda_6day_comprehensive", name:"6 Days Uganda Wildlife & Gorilla Safari",
    source:"EASTCO Safaris", source_url:"https://www.eastafricansafari.net",
    days:6, nights:5, region:"uganda",
    tags:["gorillas","wildlife","primates","nature","comprehensive","adventure"],
    route:["kampala","murchison_falls","murchison_falls","queen_elizabeth","bwindi","bwindi","kampala"],
    highlights:[
      "Day 1: Kampala → Murchison Falls NP (4 hrs)",
      "Day 2: Murchison Falls hike + Nile boat cruise. Rothschild's giraffe game drive",
      "Day 3: Murchison → Queen Elizabeth NP (5 hrs)",
      "Day 4: Kazinga Channel boat cruise (world's most hippos). Ishasha tree-climbing lions",
      "Day 5: Queen Elizabeth → Bwindi (3 hrs). Afternoon rest — prepare for gorilla day",
      "Day 6: GORILLA TREKKING — 1 hour with mountain gorillas ($800 permit separate). Return Kampala"
    ],
    price_usd_per_person:{ from:1800, note:"From $1,800pp (2 pax) excluding $800 gorilla permit. Price varies by accommodation tier." },
    meal_plan:"Full board throughout",
    includes:["All transport in 4WD safari vehicle","All accommodation as specified","All meals","All park entry fees (excl. gorilla permit)","Guide throughout"],
    excludes:["Gorilla permit ($800pp — Uganda Wildlife Authority)","International flights","Uganda visa","Tips ($10–15/day pp)","Travel insurance"],
    tip_guideline:"$10–15 per person per day to guide",
    important_notes:["Book gorilla permits minimum 3 months ahead for this circuit","Can be done in reverse order (Bwindi first)"],
  },
  // ── RWANDA ──
  {
    id:"pkg_rwanda_gorilla_3day", name:"3 Days Rwanda Gorilla Trek & Kigali",
    source:"Encounter Africa Safaris", source_url:"https://www.gorilla-tracking-uganda.com",
    days:3, nights:2, region:"rwanda",
    tags:["gorillas","wildlife","luxury","photography","culture"],
    route:["kigali","volcanoes_np","volcanoes_np","kigali"],
    highlights:[
      "Day 1: Arrive Kigali. Kigali Genocide Memorial. City tour. Evening at leisure",
      "Day 2: Drive to Volcanoes NP (2.5 hrs). GORILLA TREKKING — 1 hour with mountain gorillas ($1,500 permit). Golden monkey tracking option (afternoon)",
      "Day 3: Morning at Volcanoes NP. Return Kigali for international flight"
    ],
    price_usd_per_person:{ from:2000, note:"From $2,000pp (2 pax) excluding $1,500 gorilla permit. Accommodation from budget to ultra-luxury (Bisate Lodge adds $1,500+/person/night)." },
    meal_plan:"Breakfast & Dinner throughout",
    includes:["Return airport transfers","All accommodation","Meals as specified","Volcanoes NP entrance fee","English guide"],
    excludes:["Gorilla trekking permit ($1,500pp — Rwanda Development Board)","International flights","Rwanda visa ($50 or on arrival for many nationalities)","Tips ($15/day pp)","Travel insurance"],
    tip_guideline:"$15 per person per day to guide",
    important_notes:["$1,500 gorilla permit is mandatory — book 6–12 months in advance for peak Jun–Sep","Rwanda visa on arrival for most nationalities","Kigali → Volcanoes NP is only 2.5 hrs — most accessible gorilla destination from any airport","Luxury lodges (Bisate, Singita) need to be booked 12+ months ahead"],
  },
  // ── ETHIOPIA ──
  {
    id:"pkg_ethiopia_7day", name:"7 Days Ethiopia — Danakil, Simien & Lalibela",
    source:"WorldSun Ethiopia Tours", source_url:"https://worldsunethiopiatours.com",
    days:7, nights:6, region:"ethiopia",
    tags:["adventure","history","culture","geology","hiking","photography","extreme"],
    route:["addis_ababa","danakil_depression","danakil_depression","addis_ababa","lalibela","lalibela","simien_mountains","addis_ababa"],
    highlights:[
      "Day 1: Addis Ababa — National Museum (Lucy), coffee ceremony, Merkato",
      "Days 2–3: Fly Addis → Mekele. 4WD convoy to Danakil Depression. Erta Ale lava lake night hike. Dallol sulfur springs",
      "Day 4: Return Mekele. Fly Addis → Lalibela",
      "Days 5–6: Lalibela rock-hewn churches — full day guided tour including all 11 churches. Bet Giyorgis (St George Church)",
      "Day 7: Early morning Lalibela. Fly Gondar. 4WD to Simien Mountains — Gelada baboon encounter. Return Addis for international flight"
    ],
    price_usd_per_person:{ high_season:{ two_pax:3500 }, note:"From ~$3,500pp (2 pax) including all domestic flights, 4WD transport, guided tours, accommodation and most meals. Varies with season and group size." },
    meal_plan:"Mostly full board in field, B&B in Addis and Lalibela",
    includes:["All domestic flights (Addis→Mekele, Addis→Lalibela, Gondar→Addis)","All 4WD transport in Ethiopia","Professional English-speaking guide throughout","All accommodation","Meals as specified","Danakil armed security escort (mandatory)","All park entry fees and attraction entry fees"],
    excludes:["International flights to/from Ethiopia","Ethiopian visa ($50 on arrival for most nationalities)","Personal items","Travel insurance","Tips ($10–15/day pp to guide)"],
    tip_guideline:"$10–15 per person per day to guide",
    season_notes:"Best Oct–Mar. Avoid Danakil Apr–Sep (extreme heat 50°C+). Lalibela is extraordinary at Christmas (Jan 7) and Easter — book 1 year ahead.",
    important_notes:["Yellow fever vaccination required for Ethiopia","Armed security escort is mandatory in Danakil — included in package","All internal flights must be booked by operator months ahead — limited seats","Allow 2 days extra if visiting during Lalibela Christmas (Jan 7) — crowds and ceremony are extraordinary"],
  },
  // ── MULTI-COUNTRY ──
  {
    id:"pkg_multiday_gorilla_wildlife", name:"10 Days East Africa — Kenya Wildlife + Uganda Gorillas",
    source:"Focus East Africa Tours", source_url:"https://www.focuseastafricatours.com",
    days:10, nights:9, region:"multi",
    tags:["wildlife","gorillas","migration","nature","comprehensive","big_five","primates"],
    route:["nairobi","masai_mara","masai_mara","masai_mara","kampala","bwindi","bwindi","queen_elizabeth","kampala"],
    highlights:[
      "Days 1–4: Kenya — Nairobi highlights, drive to Masai Mara, 2 full days Big Five game drives including wildebeest river crossing attempts (Jul–Oct)",
      "Day 5: Fly Nairobi → Entebbe. Drive to Bwindi (charter flight option)",
      "Day 6: Bwindi Gorilla Trekking — 1 hour with mountain gorillas ($800 permit)",
      "Day 7: Optional Batwa cultural trail or chimp tracking",
      "Days 8–9: Drive Bwindi → Queen Elizabeth NP. Kazinga Channel boat cruise. Ishasha tree-climbing lions",
      "Day 10: Return Entebbe for international flight"
    ],
    price_usd_per_person:{ from:3500, note:"From ~$3,500pp (2 pax) excluding gorilla permit. Price varies by season, accommodation and group size." },
    meal_plan:"Full board throughout",
    includes:["All transport (private 4WD)","All accommodation","Full board meals","All park entry fees (excl. gorilla permit)","Professional guide throughout","Airport transfers both ends"],
    excludes:["Gorilla trekking permit ($800pp — Uganda Wildlife Authority)","International airfares","Kenya + Uganda visas (East African Tourist Visa $100 covers both — recommended)","Tips ($10–15/day pp)","Travel insurance"],
    tip_guideline:"$10–15 per person per day to guide",
    important_notes:["East African Tourist Visa ($100) allows travel between Kenya, Uganda and Rwanda without separate visas — highly recommended","Book gorilla permits simultaneously with accommodation — minimum 3 months ahead","Great Migration best Jul–Oct in Masai Mara — book full trip 6–9 months ahead for this period","Fly Nairobi → Entebbe (1 hr) to save 10+ hrs driving"],
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// SCORING & UI CONFIG
// ─────────────────────────────────────────────────────────────────────────────
export const SCORING_WEIGHTS = { interest_match:5, rating:3, budget_fit:2 };

export const INTEREST_OPTIONS = [
  { id:"wildlife",      label:"Wildlife & Big Five",  emoji:"🦁" },
  { id:"gorillas",      label:"Gorilla Trekking",     emoji:"🦍" },
  { id:"primates",      label:"Primates & Chimps",    emoji:"🐒" },
  { id:"migration",     label:"Great Migration",      emoji:"🦬" },
  { id:"nature",        label:"Nature & Landscapes",  emoji:"🌿" },
  { id:"birds",         label:"Birding",              emoji:"🦜" },
  { id:"culture",       label:"Culture & Tribes",     emoji:"🏘" },
  { id:"history",       label:"History & Heritage",   emoji:"🏛" },
  { id:"adventure",     label:"Adventure & Hiking",   emoji:"🥾" },
  { id:"photography",   label:"Photography",          emoji:"📷" },
  { id:"luxury",        label:"Luxury",               emoji:"🎈" },
  { id:"beach",         label:"Beach & Marine",       emoji:"🏖" },
  { id:"diving",        label:"Diving & Snorkeling",  emoji:"🤿" },
  { id:"conservation",  label:"Conservation",         emoji:"♻️" },
  { id:"food",          label:"Food & Coffee",        emoji:"☕" },
  { id:"geology",       label:"Geology & Extremes",   emoji:"🌋" },
  { id:"family",        label:"Family-Friendly",      emoji:"👨‍👩‍👧" },
  { id:"extreme",       label:"Extreme Adventures",   emoji:"🔥" },
];
