/* =========================================================
   HERITAGE TRAIL — interface text in English and বাংলা
   Each entry is [English, Bangla]. A value may be a function
   of the arguments passed to t(key, ...args).
   Static HTML uses data-i18n / data-i18n-html / data-i18n-ph /
   data-i18n-aria attributes that point at these keys.
   ========================================================= */

const LANG_KEY = "heritage-trail-lang";
const LANG = (() => {
  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved === "en" || saved === "bn") return saved;
  } catch { }
  return (navigator.language || "").toLowerCase().startsWith("bn") ? "bn" : "en";
})();

const BN_DIGITS = "০১২৩৪৫৬৭৮৯";
/** Numbers in the current language's digits (also works on strings like "1,605"). */
const num = n => LANG === "bn" ? String(n).replace(/\d/g, d => BN_DIGITS[d]) : String(n);
const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;

const I18N = {
  /* ---------- page titles ---------- */
  "title.home": ["Heritage Trail | Historic places of Bangladesh", "ঐতিহ্যের পথে | বাংলাদেশের ঐতিহাসিক স্থান"],
  "title.explore": ["Explore | Heritage Trail", "ঘুরে দেখুন | ঐতিহ্যের পথে"],
  "title.site": ["Site | Heritage Trail", "স্থান | ঐতিহ্যের পথে"],
  "title.timeline": ["Timeline | Heritage Trail", "সময়রেখা | ঐতিহ্যের পথে"],
  "title.map": ["Map | Heritage Trail", "মানচিত্র | ঐতিহ্যের পথে"],
  "title.trail": ["My Trail | Heritage Trail", "আমার পথ | ঐতিহ্যের পথে"],
  "title.about": ["About | Heritage Trail", "পরিচিতি | ঐতিহ্যের পথে"],
  "title.contact": ["Contact | Heritage Trail", "যোগাযোগ | ঐতিহ্যের পথে"],
  "title.suffix": ["Heritage Trail", "ঐতিহ্যের পথে"],

  /* ---------- header, footer ---------- */
  "brand.main": ["Heritage Trail", "ঐতিহ্যের পথে"],
  "brand.sub": ["ঐতিহ্যের পথে · Bangladesh", "Heritage Trail · বাংলাদেশ"],
  "lang.button": ["বাংলা", "English"],
  "lang.aria": ["বাংলায় পড়ুন — switch to Bangla", "Read in English — ইংরেজিতে পড়ুন"],
  "menu": ["Menu", "মেনু"],
  "nav.home": ["Home", "হোম"],
  "nav.explore": ["Explore", "ঘুরে দেখুন"],
  "nav.timeline": ["Timeline", "সময়রেখা"],
  "nav.map": ["Map", "মানচিত্র"],
  "nav.trail": ["My Trail", "আমার পথ"],
  "nav.about": ["About", "পরিচিতি"],
  "nav.contact": ["Contact", "যোগাযোগ"],
  "footer.about": ["A guide to the historic places of Bangladesh, from ancient fort-cities to the memorials of 1952 and 1971. Every fact links to its source.",
                   "বাংলাদেশের ঐতিহাসিক স্থানগুলোর একটি গাইড — প্রাচীন দুর্গনগরী থেকে ১৯৫২ ও ১৯৭১-এর স্মৃতিস্তম্ভ পর্যন্ত। প্রতিটি তথ্যের সঙ্গে তার সূত্র দেওয়া আছে।"],
  "footer.explore": ["Explore", "ঘুরে দেখুন"],
  "footer.eras": ["By era", "যুগ অনুযায়ী"],
  "footer.fine": ["Facts are summarised from Banglapedia, UNESCO, Wikipedia, Archnet and national newspapers — see each site's sources. Opening hours and fees change; check with the Department of Archaeology before you travel.",
                  "তথ্যগুলো বাংলাপিডিয়া, ইউনেস্কো, উইকিপিডিয়া, আর্কনেট ও জাতীয় সংবাদপত্র থেকে সংক্ষেপে নেওয়া — প্রতিটি স্থানের পাতায় সূত্র দেখুন। খোলার সময় ও প্রবেশমূল্য বদলায়; যাওয়ার আগে প্রত্নতত্ত্ব অধিদপ্তরে খোঁজ নিন।"],

  /* ---------- shared ---------- */
  "save.small": ["+ Trail", "+ পথে যোগ"],
  "save.smallOn": ["✓ Saved", "✓ যোগ হয়েছে"],
  "save.big": ["+ Add to my trail", "+ আমার পথে যোগ করুন"],
  "save.bigOn": ["✓ On my trail", "✓ আমার পথে আছে"],
  "toast.added": [n => `${n} added to your trail`, n => `${n} আপনার পথে যোগ হয়েছে`],
  "toast.removed": [n => `${n} removed`, n => `${n} সরানো হয়েছে`],
  "undo": ["Undo", "ফিরিয়ে নিন"],
  "unesco.tag": ["UNESCO World Heritage", "ইউনেস্কো বিশ্ব ঐতিহ্য"],
  "cover.aria": [n => `Illustration of ${n}`, n => `${n}-এর চিত্র`],
  "trail.addAll": [n => `Add all ${n} to my trail`, n => `${num(n)}টিই আমার পথে যোগ করুন`],
  "toast.trailAdded": [(n, name) => `${plural(n, "stop", "stops")} added from “${name}”`, (n, name) => `“${name}” থেকে ${num(n)}টি স্থান যোগ হয়েছে`],
  "toast.trailAll": ["All of these are already on your trail", "এগুলোর সবই আগে থেকে আপনার পথে আছে"],

  "photo.by": ["Photo:", "ছবি:"],
  "photo.via": ["via Wikimedia Commons", "উইকিমিডিয়া কমন্স"],
  "about.h.credits": ["Photo credits", "ছবির কৃতিত্ব"],
  "about.p.credits": ["Each photo is used under the free licence shown, with thanks to the photographers who shared their work on Wikimedia Commons.", "প্রতিটি ছবি উল্লিখিত মুক্ত লাইসেন্সের অধীনে ব্যবহৃত; উইকিমিডিয়া কমন্সে নিজেদের কাজ উন্মুক্ত করার জন্য আলোকচিত্রীদের ধন্যবাদ।"],

  /* ---------- home ---------- */
  "home.h1": ["Two thousand years of Bangladesh, one trail.", "দুই হাজার বছরের বাংলাদেশ, একটি পথে।"],
  "home.lead": ["Walk from the walled river cities of the ancient delta to the memorials of 1952 and 1971 — fourteen places, every fact linked to its source.",
                "প্রাচীন বদ্বীপের প্রাচীরঘেরা নদীতীরের নগর থেকে ১৯৫২ ও ১৯৭১-এর স্মৃতিস্তম্ভ পর্যন্ত — চৌদ্দটি স্থান, প্রতিটি তথ্যের সঙ্গে তার সূত্র।"],
  "home.cta1": ["Explore the places", "স্থানগুলো ঘুরে দেখুন"],
  "home.cta2": ["Walk the timeline", "সময়রেখা ধরে চলুন"],
  "home.frieze": ["Monuments of Bangladesh drawn in order of age, from Mahasthangarh to the National Martyrs' Memorial",
                  "বয়সের ক্রমে আঁকা বাংলাদেশের স্থাপনা — মহাস্থানগড় থেকে জাতীয় স্মৃতিসৌধ পর্যন্ত"],
  "home.eras.aria": ["Eras", "যুগ"],
  "stat.places": ["historic places", "ঐতিহাসিক স্থান"],
  "stat.eras": ["eras of history", "ইতিহাসের যুগ"],
  "stat.unesco": ["UNESCO World Heritage Sites", "ইউনেস্কো বিশ্ব ঐতিহ্য"],
  "stat.divisions": ["divisions covered", "বিভাগজুড়ে"],
  "home.wh.h2": ["Start with the World Heritage pair", "শুরু করুন বিশ্ব ঐতিহ্যের জুটি দিয়ে"],
  "home.wh.p": ["Both were inscribed by UNESCO in 1985: a Pala-era monastery in the north and a Sultanate mosque city in the south-west.",
                "দুটিই ১৯৮৫ সালে ইউনেস্কোর তালিকায় ওঠে: উত্তরে পাল যুগের একটি বিহার, আর দক্ষিণ-পশ্চিমে সুলতানি আমলের একটি মসজিদের শহর।"],
  "home.seeAll": ["See all places", "সব স্থান দেখুন"],
  "home.eras.h2": ["Six eras, one country", "ছয় যুগ, এক দেশ"],
  "home.eras.p": ["Each era left its own kind of building — brick monasteries, domed mosques, terracotta temples, river palaces.",
                  "প্রতিটি যুগ রেখে গেছে নিজস্ব ধরনের স্থাপনা — ইটের বিহার, গম্বুজওয়ালা মসজিদ, পোড়ামাটির মন্দির, নদীতীরের প্রাসাদ।"],
  "home.trails.h2": ["Ready-made trails", "তৈরি করা পথ"],
  "home.trails.p": ["Add a whole route to your trail in one click, then reorder it the way you'll travel.",
                    "এক ক্লিকে পুরো একটি পথ যোগ করুন, তারপর যেভাবে ঘুরবেন সেভাবে সাজিয়ে নিন।"],
  "home.openTrail": ["Open my trail", "আমার পথ খুলুন"],
  "home.cta.h2": ["Find the story near you", "আপনার কাছের গল্পটি খুঁজে নিন"],
  "home.cta.p": ["Filter by division, era or type of building — and save the places you want to see.",
                 "বিভাগ, যুগ বা স্থাপনার ধরন দিয়ে খুঁজুন — আর যে স্থানগুলো দেখতে চান, সেগুলো জমিয়ে রাখুন।"],
  "home.cta.btn": ["Start exploring", "ঘুরে দেখা শুরু করুন"],

  /* ---------- explore ---------- */
  "explore.h1": ["Explore the places", "স্থানগুলো ঘুরে দেখুন"],
  "explore.lead": ["Search by name — in English or বাংলা — or narrow down by era, type of building and division.",
                   "নাম দিয়ে খুঁজুন — বাংলায় বা English-এ — অথবা যুগ, স্থাপনার ধরন ও বিভাগ দিয়ে বাছাই করুন।"],
  "explore.search": ["Search", "খুঁজুন"],
  "explore.ph": ["Try “Lalbagh”, “temple” or “Dhaka”", "যেমন “লালবাগ”, “মন্দির” বা “ঢাকা”"],
  "explore.type": ["Type", "ধরন"],
  "explore.division": ["Division", "বিভাগ"],
  "explore.eraAria": ["Filter by era", "যুগ অনুযায়ী বাছাই"],
  "explore.unesco": ["UNESCO World Heritage only", "শুধু ইউনেস্কো বিশ্ব ঐতিহ্য"],
  "explore.clear": ["Clear filters", "ফিল্টার মুছুন"],
  "explore.count": [(n, total) => `${n} of ${total} places`, (n, total) => `${num(total)}টির মধ্যে ${num(n)}টি স্থান`],
  "explore.none": ["No places match", "মিলে যায় এমন কোনো স্থান নেই"],
  "explore.noneP": ["Try a different word, or clear the filters.", "অন্য কোনো শব্দ লিখে দেখুন, অথবা ফিল্টার মুছে দিন।"],
  "group.all": ["All types", "সব ধরন"],
  "group.ancient": ["Cities & monasteries", "নগর ও বিহার"],
  "group.mosque": ["Mosques", "মসজিদ"],
  "group.temple": ["Temples", "মন্দির"],
  "group.royal": ["Forts & palaces", "দুর্গ ও প্রাসাদ"],
  "group.town": ["Historic towns", "ঐতিহাসিক জনপদ"],
  "group.memorial": ["Memorials", "স্মৃতিস্তম্ভ"],
  "allEras": ["All eras", "সব যুগ"],
  "allDivisions": ["All divisions", "সব বিভাগ"],

  /* ---------- site page ---------- */
  "site.choose": ["Choose a place", "একটি স্থান বেছে নিন"],
  "site.chooseP": ["This page shows one heritage site at a time.", "এই পাতায় একবারে একটি ঐতিহ্যবাহী স্থানের তথ্য দেখানো হয়।"],
  "site.browse": [n => `Browse all ${n} places`, n => `সবগুলো ${num(n)}টি স্থান দেখুন`],
  "site.tentative": ["On UNESCO's Tentative List", "ইউনেস্কোর সম্ভাব্য তালিকায়"],
  "site.notListed": ["Not UNESCO-listed", "ইউনেস্কো তালিকাভুক্ত নয়"],
  "site.maps": ["Open in Google Maps ↗", "গুগল ম্যাপে খুলুন ↗"],
  "site.story": ["The story", "ইতিহাস"],
  "site.glance": ["At a glance", "এক নজরে"],
  "site.where": ["Where", "কোথায়"],
  "site.division": ["Division", "বিভাগ"],
  "site.built": ["Built", "নির্মাণ"],
  "site.by": ["By", "নির্মাতা"],
  "site.unesco": ["UNESCO", "ইউনেস্কো"],
  "site.whereItIs": ["Where it is", "অবস্থান"],
  "site.coords": [(la, lo) => `${la}° N, ${lo}° E`, (la, lo) => `${num(la)}° উত্তর, ${num(lo)}° পূর্ব`],
  "site.fullMap": ["See on the full map", "বড় মানচিত্রে দেখুন"],
  "site.look": ["Look out for", "যা দেখবেন"],
  "site.sources": ["Sources", "তথ্যসূত্র (ইংরেজিতে)"],
  "site.correct": ["Spotted a mistake? Suggest a correction", "ভুল চোখে পড়েছে? সংশোধনের প্রস্তাব দিন"],
  "site.photos": ["Free-licence photos:", "মুক্ত লাইসেন্সের ছবি:"],
  "site.commons": ["search Wikimedia Commons", "উইকিমিডিয়া কমন্সে খুঁজুন"],
  "site.older": ["← Older", "← পুরোনো"],
  "site.newer": ["Newer →", "নতুনতর →"],
  "site.pager": ["Older and newer sites", "পুরোনো ও নতুনতর স্থান"],

  /* ---------- timeline ---------- */
  "timeline.h1": ["Walk the timeline", "সময়রেখা ধরে চলুন"],
  "timeline.lead": ["From the 4th century BCE to 1982, the places on this trail in the order they were built.",
                    "খ্রিস্টপূর্ব ৪র্থ শতক থেকে ১৯৮২ — এই পথের স্থানগুলো, যে ক্রমে সেগুলো নির্মিত হয়েছে।"],
  "timeline.jump": ["Jump to era", "যুগে যান"],

  /* ---------- trail ---------- */
  "trail.h1": ["My trail", "আমার পথ"],
  "trail.lead": ["The places you save are kept in this browser. Put them in the order you'll visit, then copy the list to share.",
                 "আপনার জমানো স্থানগুলো এই ব্রাউজারেই থাকে। যে ক্রমে ঘুরবেন সেভাবে সাজান, তারপর তালিকাটি কপি করে শেয়ার করুন।"],
  "trail.copy": ["Copy list", "তালিকা কপি করুন"],
  "trail.sort": ["Sort oldest → newest", "পুরোনো → নতুন ক্রমে সাজান"],
  "trail.clear": ["Clear trail", "পথ খালি করুন"],
  "trail.ready": ["Ready-made trails", "তৈরি করা পথ"],
  "trail.textAria": ["Your trail as text", "লেখা আকারে আপনার পথ"],
  "trail.summary": [(n, d, e) => `<b>${plural(n, "stop", "stops")}</b> across ${plural(d, "division", "divisions")} and ${plural(e, "era", "eras")}`,
                    (n, d, e) => `<b>${num(n)}টি স্থান</b> — ${num(d)}টি বিভাগ ও ${num(e)}টি যুগজুড়ে`],
  "trail.up": [n => `Move ${n} up`, n => `${n} ওপরে নিন`],
  "trail.down": [n => `Move ${n} down`, n => `${n} নিচে নিন`],
  "trail.remove": [n => `Remove ${n}`, n => `${n} সরান`],
  "trail.empty": ["Your trail is empty", "আপনার পথ এখনো খালি"],
  "trail.emptyP": ["Add places from Explore, or start from one of the ready-made trails.", "'ঘুরে দেখুন' থেকে স্থান যোগ করুন, অথবা তৈরি করা কোনো পথ দিয়ে শুরু করুন।"],
  "trail.explore": ["Explore places", "স্থানগুলো দেখুন"],
  "trail.route": ["Your route", "আপনার যাত্রাপথ"],
  "trail.routeNote": ["Straight lines join the stops in your order; they are not road routes.", "সরলরেখাগুলো আপনার সাজানো ক্রমে স্থানগুলোকে যুক্ত করেছে; এগুলো সড়কপথ নয়।"],
  "toast.sorted": ["Sorted oldest to newest", "পুরোনো থেকে নতুন ক্রমে সাজানো হয়েছে"],
  "toast.cleared": ["Trail cleared", "পথ খালি করা হয়েছে"],
  "toast.copied": ["Trail copied — paste it anywhere", "তালিকা কপি হয়েছে — যেকোনো জায়গায় পেস্ট করুন"],
  "toast.copyBlocked": ["Copy blocked here — the list is selected below", "এখানে কপি করা যাচ্ছে না — নিচে তালিকাটি সিলেক্ট করা আছে"],
  "trail.copyTitle": ["My Heritage Trail", "আমার ঐতিহ্যের পথ"],

  /* ---------- map ---------- */
  "map.h1": ["The map", "মানচিত্র"],
  "map.lead": ["Where the fourteen places are. Filter by era, tap a pin for its story, or switch on your saved trail to see the route.",
               "চৌদ্দটি স্থান কোথায়। যুগ দিয়ে বাছাই করুন, কোনো পিনে চাপ দিয়ে তার ইতিহাস দেখুন, অথবা আপনার জমানো পথের যাত্রাপথ দেখুন।"],
  "map.route": ["Show my trail route", "আমার পথের যাত্রাপথ দেখান"],
  "map.dhaka": ["Old Dhaka close-up", "কাছ থেকে পুরান ঢাকা"],
  "map.all": ["All places", "সব স্থান"],
  "map.credit": ["Country outline: Natural Earth (public domain). Site positions: coordinates published for each site (see its sources).",
                 "দেশের সীমারেখা: ন্যাচারাল আর্থ (পাবলিক ডোমেইন)। স্থানগুলোর অবস্থান: প্রতিটি স্থানের প্রকাশিত স্থানাঙ্ক (সূত্র দেখুন)।"],
  "map.showing": [n => `Showing your trail: ${plural(n, "stop", "stops")} in your order.`, n => `আপনার পথ দেখানো হচ্ছে: আপনার সাজানো ক্রমে ${num(n)}টি স্থান।`],
  "map.emptyTrail": ["Your trail is empty — add places to see a route.", "আপনার পথ খালি — যাত্রাপথ দেখতে স্থান যোগ করুন।"],
  "map.read": ["Read the story", "ইতিহাস পড়ুন"],
  "map.pick": ["Pick a place", "একটি স্থান বেছে নিন"],
  "map.pickP": ["Tap a pin on the map, or a name in the list. The four Old Dhaka sites sit within about 2 km of each other, so they share one pin — the close-up shows each.",
                "মানচিত্রের কোনো পিনে বা তালিকার কোনো নামে চাপ দিন। পুরান ঢাকার চারটি স্থান পরস্পরের প্রায় ২ কিলোমিটারের মধ্যে, তাই সেগুলোর জন্য একটিই পিন — কাছ থেকে দেখার মানচিত্রে প্রতিটি আলাদা দেখা যায়।"],
  "map.oldDhaka": ["Old Dhaka", "পুরান ঢাকা"],
  "map.clusterAria": [n => `Old Dhaka, ${n} sites — see close-up`, n => `পুরান ঢাকা, ${num(n)}টি স্থান — কাছ থেকে দেখুন`],
  "map.aria": ["Map of Bangladesh showing heritage sites", "ঐতিহ্যবাহী স্থানসহ বাংলাদেশের মানচিত্র"],
  "map.dhakaAria": ["Close-up of Old Dhaka", "কাছ থেকে পুরান ঢাকা"],
  "km100": ["100 km", "১০০ কিমি"],
  "km1": ["1 km", "১ কিমি"],

  /* ---------- about ---------- */
  "about.h1": ["About Heritage Trail", "ঐতিহ্যের পথে — পরিচিতি"],
  "about.lead": ["Bangladesh's history is written in brick, stone and terracotta — but much of it is little known, even at home. Heritage Trail gathers the stories of fourteen places in one clear guide.",
                 "বাংলাদেশের ইতিহাস লেখা আছে ইট, পাথর আর পোড়ামাটিতে — কিন্তু তার অনেকটাই দেশের মানুষের কাছেও অচেনা। 'ঐতিহ্যের পথে' চৌদ্দটি স্থানের গল্প এক জায়গায়, সহজ করে তুলে ধরে।"],
  "about.h.facts": ["How the facts are checked", "তথ্য যেভাবে যাচাই করা হয়"],
  "about.p.facts1": ["Every date, name and number on this site is summarised from published sources: Banglapedia (the National Encyclopedia of Bangladesh), UNESCO's World Heritage pages, Archnet, Encyclopaedia Britannica, Wikipedia and reports in The Daily Star, Prothom Alo and Dhaka Tribune. Each site page lists the sources used for it.",
                     "এই সাইটের প্রতিটি সাল, নাম ও সংখ্যা প্রকাশিত সূত্র থেকে সংক্ষেপে নেওয়া: বাংলাপিডিয়া (বাংলাদেশের জাতীয় জ্ঞানকোষ), ইউনেস্কোর বিশ্ব ঐতিহ্যের পাতা, আর্কনেট, এনসাইক্লোপিডিয়া ব্রিটানিকা, উইকিপিডিয়া, এবং দ্য ডেইলি স্টার, প্রথম আলো ও ঢাকা ট্রিবিউনের প্রতিবেদন। প্রতিটি স্থানের পাতায় ব্যবহৃত সূত্রগুলোর তালিকা আছে।"],
  "about.p.facts2": ["Where sources disagree — for example on when the Kantajew Temple was begun, or the year Pari Bibi died — the site says so rather than choosing one silently.",
                     "যেখানে সূত্রগুলো একমত নয় — যেমন কান্তজীর মন্দিরের নির্মাণ কবে শুরু হয়েছিল, বা পরী বিবি কোন বছর মারা যান — সেখানে নীরবে একটি বেছে না নিয়ে সাইটে তা স্পষ্ট বলা হয়েছে।"],
  "about.h.pics": ["Pictures", "ছবি"],
  "about.p.pics": ["Every site is shown with a real photograph from Wikimedia Commons, used under a free licence (Creative Commons, CC0 or public domain) and credited on the site's page and below. The banner on the home page uses original drawings of the monuments made for this site. To change a photo, replace the file in <code>images/sites/</code> and update the site's <code>credit</code> in <code>js/data.js</code>.",
                   "প্রতিটি স্থানের সঙ্গে উইকিমিডিয়া কমন্সের একটি আসল আলোকচিত্র রয়েছে, যা মুক্ত লাইসেন্সের (ক্রিয়েটিভ কমন্স, CC0 বা পাবলিক ডোমেইন) অধীনে ব্যবহৃত এবং স্থানের পাতায় ও নিচে আলোকচিত্রীর নামসহ উল্লেখ করা হয়েছে। হোম পাতার ব্যানারে আছে এই সাইটের জন্য আঁকা স্থাপনার মৌলিক চিত্র। কোনো ছবি বদলাতে <code>images/sites/</code> ফোল্ডারের ফাইলটি বদলান এবং <code>js/data.js</code>-এ সেই স্থানের <code>credit</code> হালনাগাদ করুন।"],
  "about.h.map": ["The map", "মানচিত্র"],
  "about.p.map": ["The outline of Bangladesh comes from Natural Earth's 1:10m country boundaries (public domain), packaged as the <code>world-atlas</code> dataset. Each pin uses the coordinates published for that site in its Wikipedia article. Distances and lines on the map are straight-line, not road routes.",
                  "বাংলাদেশের সীমারেখা নেওয়া হয়েছে ন্যাচারাল আর্থের ১:১০ মিলিয়ন স্কেলের দেশসীমা থেকে (পাবলিক ডোমেইন), যা <code>world-atlas</code> ডেটাসেট হিসেবে পাওয়া যায়। প্রতিটি পিন বসানো হয়েছে সংশ্লিষ্ট স্থানের উইকিপিডিয়া নিবন্ধে প্রকাশিত স্থানাঙ্ক অনুযায়ী। মানচিত্রের দূরত্ব ও রেখাগুলো সরলরেখা, সড়কপথ নয়।"],
  "about.h.lang": ["Bangla and English", "বাংলা ও ইংরেজি"],
  "about.p.lang": ["The whole site can be read in Bangla or English — use the switch at the top of every page. The Bangla text is a faithful translation of the same facts; the sources themselves are mostly in English.",
                   "পুরো সাইটটি বাংলা বা ইংরেজিতে পড়া যায় — প্রতিটি পাতার ওপরের বোতামটি ব্যবহার করুন। বাংলা লেখাগুলো একই তথ্যের বিশ্বস্ত অনুবাদ; তবে মূল সূত্রগুলোর বেশির ভাগই ইংরেজিতে।"],
  "about.h.travel": ["Before you travel", "যাওয়ার আগে"],
  "about.p.travel": ["Opening days, hours and ticket prices change. Check with the Department of Archaeology or the site office before you go, and treat the ruins gently: many are fragile.",
                     "খোলার দিন, সময় ও টিকিটের দাম বদলায়। যাওয়ার আগে প্রত্নতত্ত্ব অধিদপ্তর বা স্থানীয় কার্যালয়ে খোঁজ নিন, আর ধ্বংসাবশেষগুলোর প্রতি যত্নশীল থাকুন: অনেকগুলোই ভঙ্গুর।"],
  "about.h.sources": ["All sources", "সব তথ্যসূত্র (ইংরেজিতে)"],

  /* ---------- contact ---------- */
  "contact.h1": ["Get in touch", "যোগাযোগ করুন"],
  "contact.lead": ["Spotted a mistake, know a place we should add, or just want to say hello? Every message is read.",
                   "কোনো ভুল চোখে পড়েছে, যোগ করার মতো কোনো স্থানের কথা জানেন, নাকি শুধু শুভেচ্ছা জানাতে চান? প্রতিটি বার্তা পড়া হয়।"],
  "contact.about": ["What is your message about?", "আপনার বার্তা কী বিষয়ে?"],
  "topic.general": ["General message", "সাধারণ বার্তা"],
  "topic.generalP": ["Questions, feedback, anything else", "প্রশ্ন, মতামত, অন্য যেকোনো কিছু"],
  "topic.correction": ["Correction", "সংশোধন"],
  "topic.correctionP": ["A fact on one of the site pages looks wrong", "কোনো স্থানের পাতার একটি তথ্য ভুল মনে হচ্ছে"],
  "topic.suggestion": ["Suggest a place", "নতুন স্থানের প্রস্তাব"],
  "topic.suggestionP": ["A heritage site we should add", "যে ঐতিহ্যবাহী স্থানটি যোগ করা উচিত"],
  "contact.siteOptional": ["Related site (optional)", "সংশ্লিষ্ট স্থান (ঐচ্ছিক)"],
  "contact.siteWhich": ["Which site is it about?", "কোন স্থান নিয়ে?"],
  "contact.chooseSite": ["Choose a site…", "একটি স্থান বেছে নিন…"],
  "contact.name": ["Your name", "আপনার নাম"],
  "contact.email": ["Email", "ইমেইল"],
  "contact.subject": ["Subject", "বিষয়"],
  "contact.message": ["Message", "বার্তা"],
  "contact.send": ["Send message", "বার্তা পাঠান"],
  "contact.sending": ["Sending…", "পাঠানো হচ্ছে…"],
  "contact.count": [n => `${n.toLocaleString("en")} / 3,000`, n => `${num(n.toLocaleString("en"))} / ৩,০০০`],
  "contact.ph.subject.suggestion": ["Name of the place you suggest", "যে স্থানের প্রস্তাব দিচ্ছেন তার নাম"],
  "contact.ph.subject.correction": ["e.g. Wrong date for the start of construction", "যেমন: নির্মাণ শুরুর সাল ভুল"],
  "contact.ph.msg.correction": ["What is wrong, what should it say, and where is your source?", "কী ভুল, সঠিক তথ্যটি কী, আর আপনার তথ্যসূত্র কোথায়?"],
  "contact.ph.msg.suggestion": ["Where is it, and why does it matter?", "স্থানটি কোথায়, আর কেন গুরুত্বপূর্ণ?"],
  "err.name": ["Enter your name (2–80 characters).", "আপনার নাম লিখুন (২–৮০ অক্ষর)।"],
  "err.email": ["Enter a valid email address.", "সঠিক ইমেইল ঠিকানা লিখুন।"],
  "err.subject": ["Enter a subject (3–150 characters).", "একটি বিষয় লিখুন (৩–১৫০ অক্ষর)।"],
  "err.message": ["Write a message of 10–3,000 characters.", "১০ থেকে ৩,০০০ অক্ষরের মধ্যে বার্তা লিখুন।"],
  "err.site": ["Choose the site your correction is about.", "কোন স্থানের তথ্য সংশোধন করতে চান, তা বেছে নিন।"],
  "err.fix": ["Please fix the highlighted fields.", "চিহ্নিত ঘরগুলো ঠিক করুন।"],
  "err.generic": ["Something went wrong. Please try again.", "কিছু একটা সমস্যা হয়েছে। আবার চেষ্টা করুন।"],
  "contact.noPhp": ["<b>This copy of the site has no PHP server, so messages can't be sent from here.</b> Run the project through XAMPP (see README) and open <code>http://localhost/heritage-trail/contact.html</code>.",
                    "<b>সাইটের এই কপিতে PHP সার্ভার নেই, তাই এখান থেকে বার্তা পাঠানো যাবে না।</b> প্রজেক্টটি XAMPP দিয়ে চালান (README দেখুন) এবং খুলুন <code>http://localhost/heritage-trail/contact.html</code>।"],
  "contact.sentH": ["Message received", "বার্তা পৌঁছেছে"],
  "contact.sentP": [id => `Thank you${id ? ` — your reference is <b>#${id}</b>` : ""}. We read every message and reply by email when an answer is needed.`,
                    id => `ধন্যবাদ${id ? ` — আপনার রেফারেন্স নম্বর <b>#${num(id)}</b>` : ""}। আমরা প্রতিটি বার্তা পড়ি এবং প্রয়োজন হলে ইমেইলে উত্তর দিই।`],
  "contact.another": ["Send another message", "আরেকটি বার্তা পাঠান"],
  "contact.side1h": ["Corrections are welcome", "সংশোধন স্বাগত"],
  "contact.side1p": ["Every fact on Heritage Trail comes from a published source. If you know better, tell us which site and, if you can, where your information comes from.",
                     "'ঐতিহ্যের পথে'-র প্রতিটি তথ্য প্রকাশিত সূত্র থেকে নেওয়া। আপনার জানা তথ্য ভিন্ন হলে জানান কোন স্থানের কথা, আর সম্ভব হলে আপনার তথ্যের সূত্রও।"],
  "contact.side2h": ["What happens to your message", "আপনার বার্তার কী হয়"],
  "contact.side2a": ["It is stored in our database and read in the admin inbox.", "এটি আমাদের ডেটাবেসে সংরক্ষিত হয় এবং অ্যাডমিন ইনবক্সে পড়া হয়।"],
  "contact.side2b": ["Your email is used only to reply to you.", "আপনার ইমেইল শুধু আপনাকে উত্তর দিতেই ব্যবহার করা হয়।"],
  "contact.side2c": ["You get a reference number to quote if you write again.", "আপনি একটি রেফারেন্স নম্বর পাবেন, আবার লিখলে যেটি উল্লেখ করতে পারবেন।"]
};

/** Look up interface text in the current language. */
function t(key, ...args) {
  const entry = I18N[key];
  if (!entry) { console.warn("Missing text:", key); return key; }
  const v = entry[LANG === "bn" ? 1 : 0];
  return typeof v === "function" ? v(...args) : v;
}

/** Apply translations to static HTML marked with data-i18n attributes. */
function applyStaticText() {
  document.documentElement.lang = LANG;
  document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll("[data-i18n-html]").forEach(el => { el.innerHTML = t(el.dataset.i18nHtml); });
  document.querySelectorAll("[data-i18n-ph]").forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
  document.querySelectorAll("[data-i18n-aria]").forEach(el => { el.setAttribute("aria-label", t(el.dataset.i18nAria)); });
  const page = document.body.dataset.page;
  if (I18N["title." + page]) document.title = t("title." + page);
}

/** In Bangla mode, swap the content in data.js for the translations in data-bn.js. */
function localizeData() {
  if (LANG !== "bn" || typeof BN === "undefined") return;
  ERAS.forEach(e => Object.assign(e, BN.eras[e.id] || {}));
  Object.keys(TYPES).forEach(k => { if (BN.types[k]) TYPES[k] = BN.types[k]; });
  TRAILS.forEach(tr => Object.assign(tr, BN.trails[tr.id] || {}));
  SITES.forEach(s => {
    const b = BN.sites[s.id];
    if (!b) return;
    s.nameEn = s.name; s.placeEn = s.place;
    s.name = b.name || s.bn;   // Bangla title…
    s.bn = s.nameEn;           // …with the English name as the subtitle
    s.division = BN.divisions[s.division] || s.division;
    ["short", "place", "built", "builder", "summary", "story", "facts", "look", "unescoNote"].forEach(f => { if (b[f]) s[f] = b[f]; });
  });
}
