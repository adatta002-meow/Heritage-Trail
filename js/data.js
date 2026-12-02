/* =========================================================
   HERITAGE TRAIL — SITE DATA
   Every fact below is paraphrased from the sources listed
   with each site (Banglapedia, UNESCO, Wikipedia, Archnet,
   national newspapers). Where sources disagree, the text
   says so instead of picking one silently.
   ========================================================= */

const ERAS = [
  { id: "ancient",      name: "Ancient Bengal",         range: "before c. 600 CE",   color: "#b0731c",
    text: "Walled river cities and trading towns grow up on the higher ground of the delta. Pundranagara, at today's Mahasthangarh, is already an administrative centre in Mauryan times." },
  { id: "buddhist",     name: "Buddhist kingdoms",      range: "c. 600 – 1200 CE",   color: "#a6402a",
    text: "The Deva kings of Samatata and the Pala emperors of the north build vast brick monasteries that draw monks and scholars from across Asia." },
  { id: "sultanate",    name: "Bengal Sultanate",       range: "13th – 16th century", color: "#2c5d74",
    text: "Independent sultans rule from Gaur and Pandua. Brick-and-terracotta mosques with curved cornices and rows of domes create a style found nowhere else." },
  { id: "mughal",       name: "Mughal & Nawabi Bengal", range: "1576 – 1757",        color: "#8c2b3e",
    text: "Bengal becomes a rich Mughal province with Dhaka as its capital for much of the 17th century. Forts, gardens and terracotta temples rise under governors and zamindars." },
  { id: "colonial",     name: "Colonial & Zamindari",   range: "1757 – 1947",        color: "#3a3f8c",
    text: "After Plassey the East India Company, then the British Crown, rules Bengal. Nawabs, merchants and landed families build palaces, mansions and temple towns." },
  { id: "independence", name: "Road to independence",   range: "1947 – today",       color: "#1b5c45",
    text: "From the Language Movement of 1952 to the Liberation War of 1971, Bangladesh marks its hardest-won moments in monuments of concrete, brick and light." }
];

const TYPES = {
  city:     "Ancient city",
  vihara:   "Buddhist monastery",
  mosque:   "Mosque",
  temple:   "Temple",
  fort:     "Fort",
  palace:   "Palace",
  town:     "Historic town",
  minar:    "Memorial",
  memorial: "Memorial"
};

/* lat/lon: decimal degrees from each site's Wikipedia infobox coordinates.
   photo + credit: free-licence photos from Wikimedia Commons; credit shown on each site page and on About. */
const SITES = [
  {
    id: "wari-bateshwar", name: "Wari-Bateshwar", bn: "উয়ারী-বটেশ্বর",
    era: "ancient", sortYear: -400, type: "city",
    division: "Dhaka", district: "Narsingdi", place: "Belabo, Narsingdi",
    lat: 24.09306, lon: 90.82556,
    photo: "images/sites/wari-bateshwar.jpg",
    credit: {"author": "Redmin", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0", "source": "https://commons.wikimedia.org/wiki/File:Wari-Bateshwar_Museum,_Narsingdi,_Bangladesh_03.jpg", "file": "Wari-Bateshwar Museum, Narsingdi, Bangladesh 03.jpg"},
    built: "Occupied from c. 4th century BCE",
    builder: "Unknown — an early urban community",
    unesco: null,
    summary: "A walled fort-city around 2,500 years old, found beneath two quiet villages in Narsingdi.",
    story: [
      "In 1933 villagers digging at Wari turned up a pot of ancient silver coins. A local schoolteacher, Hanif Pathan, and later his son Habibullah Pathan, spent decades collecting the finds that kept surfacing in the fields.",
      "Systematic exploration began in 1989 and regular excavation in 2000, led by a Jahangirnagar University team under Professor Sufi Mostafizur Rahman. They uncovered a fort-city enclosed by walls and moats, with around 50 related sites nearby.",
      "The site has produced an unusually rich range of semi-precious stone beads, which points to long-distance trade along the rivers. Some archaeologists have suggested it may be the 'Sounagoura' named by the Greek geographer Ptolemy, though that remains a theory."
    ],
    facts: [["First chance find", "Silver coins, 1933"], ["Regular excavation", "Since 2000"], ["Related sites found", "About 50"]],
    look: ["The excavated rampart and moat lines", "Bead and coin finds in the local collection"],
    sources: [
      ["Banglapedia — Wari-Bateshwar", "https://en.banglapedia.org/index.php/Wari-Bateshwar"],
      ["Ancient Asia (2010) — Archaeology of Wari-Bateshwar", "https://doaj.org/article/82adcc58aa7f4388a1d9954213e93894"],
      ["Wikipedia — Wari-Bateshwar ruins", "https://en.wikipedia.org/wiki/Wari-Bateshwar_ruins"]
    ]
  },
  {
    id: "mahasthangarh", name: "Mahasthangarh", bn: "মহাস্থানগড়",
    era: "ancient", sortYear: -300, type: "city",
    division: "Rajshahi", district: "Bogura", place: "Shibganj, Bogura",
    lat: 24.96278, lon: 89.34583,
    photo: "images/sites/mahasthangarh.jpg",
    credit: {"author": "P. K. Niyogi (people removed by GreenComputer)", "license": "CC0", "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en", "source": "https://commons.wikimedia.org/wiki/File:BD_Mahasthangarh1_without_people.jpg", "file": "BD Mahasthangarh1 without people.jpg"},
    built: "By the 3rd century BCE",
    builder: "Probably founded under the Mauryas",
    unesco: "tentative",
    summary: "The earliest and largest urban archaeological site in Bangladesh: the ruins of ancient Pundranagara on the Karatoya.",
    story: [
      "A limestone slab in Brahmi script, found in 1931, names the city 'Pudanagala' — Pundranagara — and dates it to at least the 3rd century BCE. Banglapedia notes the city was probably founded by the Mauryas.",
      "Alexander Cunningham identified the ruins as Pundranagara in 1879. The city stayed the headquarters of the Pundravardhana region for many centuries and flourished again under the Palas and Senas.",
      "The citadel stands on the slightly raised red soil of the Barind Tract, about 13 km north of Bogura town. The place is sacred to Buddhists, Hindus and Muslims, and is on UNESCO's Tentative List as part of the 'Cultural Landscape of Mahasthan and Karatoya River'."
    ],
    facts: [["Ancient name", "Pundranagara"], ["Identified", "1879, by Cunningham"], ["Distance", "≈13 km north of Bogura"]],
    look: ["The citadel walls above the Karatoya", "Govinda Bhita and nearby mounds"],
    sources: [
      ["Banglapedia — Mahasthan", "https://en.banglapedia.org/index.php/Mahasthan"],
      ["Banglapedia — Pundranagara", "https://en.banglapedia.org/index.php/Pundranagara"],
      ["UNESCO Tentative List — Mahasthan and Karatoya River", "https://whc.unesco.org/fr/listesindicatives/6671/"],
      ["Wikipedia — Mahasthangarh", "https://en.wikipedia.org/wiki/Mahasthangarh"]
    ]
  },
  {
    id: "shalban-vihara", name: "Shalban Vihara", bn: "শালবন বিহার",
    era: "buddhist", sortYear: 700, type: "vihara",
    division: "Chattogram", district: "Cumilla", place: "Kotbari, Cumilla",
    lat: 23.42623, lon: 91.13721,
    photo: "images/sites/shalban-vihara.jpg",
    credit: {"author": "Toufique E Joarder", "license": "CC BY 2.0", "licenseUrl": "https://creativecommons.org/licenses/by/2.0", "source": "https://commons.wikimedia.org/wiki/File:Shalvan_Vihara_(15108060312).jpg", "file": "Shalvan Vihara (15108060312).jpg"},
    built: "Late 7th – early 8th century",
    builder: "King Bhavadeva of the Early Deva dynasty",
    unesco: "tentative",
    summary: "The centrepiece of the Mainamati ruins: a great square monastery built by a Deva king.",
    story: [
      "Locals long called the mound 'Shalban Rajar Bari', the king's house in the Shalban forest. Excavation revealed terracotta seals and copper plates showing it was in fact a residential Buddhist monastery.",
      "Banglapedia credits Shri Bhavadeva, fourth ruler of the Early Deva dynasty of Devaparvata, with building it at the end of the 7th or start of the 8th century; its original name was Bhavadeva Mahavihara. Each side of the square is about 168 m long.",
      "Finds span the 7th to 12th centuries, and many are shown in the Mainamati Museum next door. The Mainamati sites are on UNESCO's Tentative List."
    ],
    facts: [["Original name", "Bhavadeva Mahavihara"], ["Each side", "≈168 m"], ["Finds date from", "7th – 12th century"]],
    look: ["The cruciform central shrine", "Rows of monks' cells around the courtyard", "Mainamati Museum beside the site"],
    sources: [
      ["Banglapedia — Shalvan Vihara", "https://en.banglapedia.org/index.php/Shalvan_Vihara"],
      ["Cumilla District Portal — Shalban Buddhist Monastery", "https://www.comilla.gov.bd/"],
      ["UNESCO Tentative List — Mainamati", "https://whc.unesco.org/fr/listesindicatives/6670/"],
      ["Wikipedia — Shalban Vihara", "https://en.wikipedia.org/wiki/Shalban_Vihara"]
    ]
  },
  {
    id: "paharpur", name: "Somapura Mahavihara (Paharpur)", short: "Paharpur", bn: "সোমপুর মহাবিহার",
    era: "buddhist", sortYear: 790, type: "vihara",
    division: "Rajshahi", district: "Naogaon", place: "Paharpur, Badalgachhi, Naogaon",
    lat: 25.03111, lon: 88.97694,
    photo: "images/sites/paharpur.jpg",
    credit: {"author": "Khan-Tanvir", "license": "CC BY-SA 3.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0", "source": "https://commons.wikimedia.org/wiki/File:Ruins_of_Bhuddist_Bihara_-_Somapura_Mahavihara.jpg", "file": "Ruins of Bhuddist Bihara - Somapura Mahavihara.jpg"},
    built: "Late 8th century",
    builder: "Dharmapala, second Pala king (c. 781–821)",
    unesco: "world",
    unescoNote: "World Heritage Site, 1985 (ref. 322)",
    summary: "One of the best-known Buddhist monasteries of the subcontinent, and a UNESCO World Heritage Site since 1985.",
    story: [
      "Clay seals found during excavation carry the monastery's name together with that of Dharmapala, the second Pala king, which is how it is dated to the late 8th century.",
      "UNESCO describes it as a centre of Mahayana Buddhism in Bengal until the 12th century. Its simple, harmonious lines and carved decoration influenced Buddhist architecture as far away as Cambodia.",
      "The ruins were declared a protected site in 1919 and excavation began a few years later. It was inscribed on the World Heritage List in 1985, alongside the Mosque City of Bagerhat."
    ],
    facts: [["UNESCO", "World Heritage, 1985"], ["Dynasty", "Pala"], ["Active until", "c. 12th century"]],
    look: ["The towering central shrine", "Terracotta plaques along the shrine's walls", "The site museum"],
    sources: [
      ["UNESCO — Ruins of the Buddhist Vihara at Paharpur", "https://whc.unesco.org/en/list/322/"],
      ["Britannica — Somapura Mahavira", "https://www.britannica.com/topic/Somapura-Mahavira"],
      ["Wikipedia — Somapura Mahavihara", "https://en.wikipedia.org/wiki/Somapura_Mahavihara"]
    ]
  },
  {
    id: "sixty-dome-mosque", name: "Sixty Dome Mosque", bn: "ষাট গম্বুজ মসজিদ",
    era: "sultanate", sortYear: 1450, type: "mosque",
    division: "Khulna", district: "Bagerhat", place: "Bagerhat",
    lat: 22.67444, lon: 89.74194,
    photo: "images/sites/sixty-dome-mosque.jpg",
    credit: {"author": "Belayet (User:Bellayet)", "license": "CC BY 3.0", "licenseUrl": "https://creativecommons.org/licenses/by/3.0", "source": "https://commons.wikimedia.org/wiki/File:Shat_Gombuj_Mosque_0016.JPG", "file": "Shat Gombuj Mosque 0016.JPG"},
    built: "Mid-15th century",
    builder: "Khan Jahan Ali (Ulugh Khan Jahan)",
    unesco: "world",
    unescoNote: "World Heritage Site, 1985 (ref. 321)",
    summary: "The largest Sultanate-era mosque in Bangladesh, and the heart of the lost 15th-century city of Khalifatabad.",
    story: [
      "Khan Jahan, a general of Turkic origin, was sent by the Bengal Sultanate to govern the Sundarbans region. He founded Khalifatabad and filled it with mosques, roads, bridges, palaces and reservoirs, all of baked brick.",
      "Despite its name, the mosque has 60 pillars and 77 domes. It stands on the east bank of the Ghora Dighi tank and is still used for daily prayer.",
      "The wider Historic Mosque City of Bagerhat became a UNESCO World Heritage Site in 1985. Khan Jahan's own tomb nearby hosts an annual festival in his memory."
    ],
    facts: [["UNESCO", "World Heritage, 1985"], ["Pillars / domes", "60 / 77"], ["Prayer hall", "≈1,605 m²"]],
    look: ["The forest of stone pillars inside", "Terracotta flowers around the mihrabs", "Khan Jahan's tomb nearby"],
    sources: [
      ["UNESCO — Historic Mosque City of Bagerhat", "https://whc.unesco.org/en/list/321/"],
      ["World Monuments Fund — Mosque City of Bagerhat", "https://www.wmf.org/node/17734"],
      ["Wikipedia — Sixty Dome Mosque", "https://en.wikipedia.org/wiki/Sixty_Dome_Mosque"]
    ]
  },
  {
    id: "choto-sona-mosque", name: "Choto Sona Mosque", bn: "ছোট সোনা মসজিদ",
    era: "sultanate", sortYear: 1500, type: "mosque",
    division: "Rajshahi", district: "Chapai Nawabganj", place: "Shibganj, Chapai Nawabganj",
    lat: 24.8137, lon: 88.1432,
    photo: "images/sites/choto-sona-mosque.jpg",
    credit: {"author": "Rocky Masum", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0", "source": "https://commons.wikimedia.org/wiki/File:Choto_Sona_Mosque_-_East_South_exposure.jpg", "file": "Choto Sona Mosque - East South exposure.jpg"},
    built: "Between 1493 and 1519",
    builder: "Wali Muhammad, under Sultan Alauddin Husain Shah",
    unesco: null,
    summary: "The 'gem of Gaur': a stone-faced mosque whose fifteen domes were once gilded.",
    story: [
      "An inscription over the central doorway names the builder as Majlis Mansur Wali Muhammad bin Ali. It also names Sultan Alauddin Husain Shah, so the mosque is dated to his reign, 1493–1519.",
      "It stands in Gaur-Lakhnauti, a former capital of the Bengal Sultanate whose ruins are now split between Bangladesh and West Bengal in India.",
      "The walls are thin brick faced with stone. The gilding on its fifteen domes, which gave it the name 'Little Golden Mosque', has long since gone."
    ],
    facts: [["Domes", "15, once gilded"], ["Reign", "Alauddin Husain Shah"], ["Old capital", "Gaur-Lakhnauti"]],
    look: ["Carved stone panels on the façade", "Black stone mihrabs inside"],
    sources: [
      ["Banglapedia — Chhota Sona Mosque", "https://en.banglapedia.org/index.php/Chhota_Sona_Mosque"],
      ["The Daily Star — 500-yr-old mosque in danger", "https://www.thedailystar.net/backpage/500-yr-old-mosque-danger-1477942"],
      ["Wikipedia — Choto Sona Mosque", "https://en.wikipedia.org/wiki/Choto_Sona_Mosque"]
    ]
  },
  {
    id: "lalbagh-fort", name: "Lalbagh Fort", bn: "লালবাগ কেল্লা",
    era: "mughal", sortYear: 1678, type: "fort",
    division: "Dhaka", district: "Dhaka", place: "Lalbagh, Old Dhaka",
    lat: 23.719, lon: 90.3881,
    photo: "images/sites/lalbagh-fort.jpg",
    credit: {"author": "Shmunmun (author assumed by Wikimedia Commons)", "license": "Public domain", "licenseUrl": "", "source": "https://commons.wikimedia.org/wiki/File:Dhaka_Lalbagh_Fort_5.JPG", "file": "Dhaka Lalbagh Fort 5.JPG"},
    built: "Begun 1678, never finished",
    builder: "Prince Muhammad Azam; continued by Shaista Khan",
    unesco: "tentative",
    summary: "An unfinished Mughal fort-palace by the Buriganga, abandoned after the death of Pari Bibi.",
    story: [
      "First called Fort Aurangabad, it was begun in 1678 by Prince Muhammad Azam, a son of Emperor Aurangzeb, during his 15-month viceroyalty of Bengal. He was recalled before the work was done.",
      "The governor Shaista Khan took over the project. When his daughter Iran Dukht, remembered as Pari Bibi, died here, he came to see the fort as unlucky and work stopped. Banglapedia dates her death to 1684; a few sources say 1678.",
      "The complex holds a governor's residence, a mosque and the tomb of Pari Bibi. It is on UNESCO's Tentative List."
    ],
    facts: [["Original name", "Fort Aurangabad"], ["Begun", "1678"], ["Key buildings", "Residence, mosque, tomb"]],
    look: ["The tomb of Pari Bibi", "The three-domed fort mosque", "Gateways and bastion walls"],
    sources: [
      ["Banglapedia — Lalbagh Fort", "https://en.banglapedia.org/index.php/Lalbagh_Fort"],
      ["Archnet — Lalbagh Fort", "https://archnet.org/sites/4730"],
      ["UNESCO Tentative List — Lalbagh Fort", "https://whc.unesco.org/fr/listesindicatives/6675"],
      ["Wikipedia — Lalbagh Fort", "https://en.wikipedia.org/wiki/Lalbagh_Fort"]
    ]
  },
  {
    id: "kantajew-temple", name: "Kantajew Temple", bn: "কান্তজীর মন্দির",
    era: "mughal", sortYear: 1752, type: "temple",
    division: "Rangpur", district: "Dinajpur", place: "Kantanagar, Dinajpur",
    lat: 25.79056, lon: 88.66667,
    photo: "images/sites/kantajew-temple.jpg",
    credit: {"author": "Ahammed Saad", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0", "source": "https://commons.wikimedia.org/wiki/File:Kantajew_Temple_by_Ahammed_Saad_(2).jpg", "file": "Kantajew Temple by Ahammed Saad (2).jpg"},
    built: "Completed 1752",
    builder: "Begun by Maharaja Pran Nath, completed by his son Ramnath",
    unesco: null,
    summary: "Bangladesh's finest terracotta temple, its walls covered in carved clay panels.",
    story: [
      "The temple's inscription records that Maharaja Ramnath completed it in 1752 (Shaka 1674) to fulfil the wish of his father, Maharaja Pran Nath of Dinajpur. Sources disagree on when building began: some say 1704, Banglapedia says about 1722.",
      "It was built as a nava-ratna temple with nine spires. All nine were brought down by the earthquake of 1897.",
      "The temple is dedicated to Krishna and his consort Rukmini, and is the focus of the annual Rash mela."
    ],
    facts: [["Completed", "1752"], ["Style", "Nava-ratna (nine spires)"], ["Spires lost", "1897 earthquake"]],
    look: ["Terracotta scenes from the epics on every wall", "Carved columns at the entrances"],
    sources: [
      ["Banglapedia — Kantanagar Temple", "https://en.banglapedia.org/index.php/Kantanagar_Temple"],
      ["The Daily Star — High soil salinity nearly ruins Kantaji temple", "https://www.thedailystar.net/news-detail-1329"],
      ["Wikipedia — Kantajew Temple", "https://en.wikipedia.org/wiki/Kantajew_Temple"]
    ]
  },
  {
    id: "star-mosque", name: "Star Mosque", bn: "তারা মসজিদ",
    era: "colonial", sortYear: 1830, type: "mosque",
    division: "Dhaka", district: "Dhaka", place: "Armanitola, Old Dhaka",
    lat: 23.71569, lon: 90.40166,
    photo: "images/sites/star-mosque.jpg",
    credit: {"author": "Subarashitours", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0", "source": "https://commons.wikimedia.org/wiki/File:Star_Mosque,_Dhaka,_Bangladesh.jpg", "file": "Star Mosque, Dhaka, Bangladesh.jpg"},
    built: "First half of the 19th century",
    builder: "Mirza Golam Pir; redecorated by Ali Jan Bepari",
    unesco: null,
    summary: "A small Old Dhaka mosque covered in blue stars made from broken china.",
    story: [
      "Banglapedia says it was built by Mirza Golam Pir. Because he died in 1860, the mosque is dated to the first half of the 19th century, although some accounts place it in the 18th.",
      "It began as a plain oblong mosque with three domes. In the early 20th century the merchant Ali Jan Bepari paid for a renovation that added a front verandah and covered the surfaces in chinitikri.",
      "Chinitikri is a mosaic of broken porcelain. Archnet notes that Japanese and English china was used here, and the blue star motif gave the mosque its name."
    ],
    facts: [["Decoration", "Chinitikri mosaic"], ["Original plan", "Three domes"], ["Builder died", "1860"]],
    look: ["Blue stars across the domes", "Mosaic flowers and tiles on the verandah"],
    sources: [
      ["Banglapedia — Star Mosque", "https://en.banglapedia.org/index.php/Star_Mosque"],
      ["Archnet — Star Mosque", "https://archnet.org/sites/646"],
      ["Wikipedia — Star Mosque", "https://en.wikipedia.org/wiki/Star_Mosque"]
    ]
  },
  {
    id: "ahsan-manzil", name: "Ahsan Manzil", bn: "আহসান মঞ্জিল",
    era: "colonial", sortYear: 1872, type: "palace",
    division: "Dhaka", district: "Dhaka", place: "Kumartoli, Old Dhaka",
    lat: 23.7086, lon: 90.40606,
    photo: "images/sites/ahsan-manzil.jpg",
    credit: {"author": "Mahbub Hossain Shaheed (mahosha)", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0", "source": "https://commons.wikimedia.org/wiki/File:Ahsan_Manzil-Front_View.jpg", "file": "Ahsan Manzil-Front View.jpg"},
    built: "1859 – 1872",
    builder: "Nawab Khwaja Abdul Ghani, with Martin & Co.",
    unesco: null,
    summary: "The 'Pink Palace' on the Buriganga: seat of the Nawabs of Dhaka, now a museum.",
    story: [
      "Khwaja Alimullah bought the riverside property from French traders in 1830. His son, Nawab Khwaja Abdul Ghani, hired the European firm Martin & Co. to plan a new palace, built from 1859 to 1872 and named after his own son, Khwaja Ahsanullah.",
      "The new building was known as the Rang Mahal and the older one as the Andar Mahal. The decision to form the Muslim League was taken at a meeting here in 1906.",
      "The state acquired the estate in 1952 when the zamindari system was abolished. After restoration in 1985–89 the palace opened as a museum in 1992; it is run by the Bangladesh National Museum."
    ],
    facts: [["Built", "1859 – 1872"], ["Named after", "Khwaja Ahsanullah"], ["Museum since", "1992"]],
    look: ["The great central dome", "Museum galleries, including the Nawabs' iron safes", "The long front facing the Buriganga"],
    sources: [
      ["Banglapedia — Ahsan Manzil", "https://en.banglapedia.org/index.php/Ahsan_Manzil"],
      ["The Daily Star — A Palace on the River: Ahsan Manzil", "https://www.thedailystar.net/in-focus/palace-the-river-ahsan-manzil-1598293"],
      ["Prothom Alo — the Nawab family's safes at Ahsan Manzil", "https://en.prothomalo.com/amp/story/bangladesh/hlpw2jtfjb"]
    ]
  },
  {
    id: "panam-nagar", name: "Panam Nagar", bn: "পানাম নগর",
    era: "colonial", sortYear: 1880, type: "town",
    division: "Dhaka", district: "Narayanganj", place: "Sonargaon, Narayanganj",
    lat: 23.656, lon: 90.6042,
    photo: "images/sites/panam-nagar.jpg",
    credit: {"author": "ArifHossain.ED", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0", "source": "https://commons.wikimedia.org/wiki/File:Panam_Nagar_4k.jpg", "file": "Panam Nagar 4k.jpg"},
    built: "Mostly 19th – early 20th century",
    builder: "Hindu cloth merchants of Sonargaon",
    unesco: null,
    summary: "A single street of 52 crumbling merchant mansions in old Sonargaon.",
    story: [
      "Panam is said to have been part of Sonargaon, the capital of the region in the late 13th century. In the 19th century the area revived as a hub of the cotton and muslin trade.",
      "Wealthy Hindu merchants lined the street with two- and three-storey houses. The decoration borrows European styles, but the room plans stayed local.",
      "Today 52 buildings survive, 31 on the north side and 21 on the south, along a street about 600 m long and 5 m wide. Most of the residents left after the riots of 1964 and the war of 1965."
    ],
    facts: [["Surviving buildings", "52"], ["Street length", "≈600 m"], ["Trade", "Cotton & muslin"]],
    look: ["European-style arches and columns on the façades", "Canals that once ringed the town"],
    sources: [
      ["Banglapedia — Sonargaon", "https://en.banglapedia.org/index.php/Sonargaon"],
      ["Prothom Alo — Panam Nagar returning to its original glory", "https://en.prothomalo.com/bangladesh/panam-nagar-returning-to-its-original-glory"],
      ["Wikipedia — Panam Nagar", "https://en.wikipedia.org/wiki/Panam_Nagar"]
    ]
  },
  {
    id: "puthia-temples", name: "Puthia Temple Complex", bn: "পুঠিয়া মন্দির",
    era: "colonial", sortYear: 1823, type: "temple",
    division: "Rajshahi", district: "Rajshahi", place: "Puthia, Rajshahi",
    lat: 24.3681, lon: 88.8667,
    photo: "images/sites/puthia-temples.jpg",
    credit: {"author": "Tanweer Morshed", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0", "source": "https://commons.wikimedia.org/wiki/File:Shiva_temple_at_Puthia,_Rajshahi.JPG", "file": "Shiva temple at Puthia, Rajshahi.JPG"},
    built: "Mainly 19th century (Shiva Temple, 1823)",
    builder: "The Puthia Raj family; Rani Bhubanmoyee Devi",
    unesco: null,
    summary: "The largest group of historic temples in Bangladesh, clustered round a rajbari and the Shiv Sagar lake.",
    story: [
      "The Puthia zamindari was created under the Mughals in the early 17th century and became one of the oldest estates in Bengal. It lasted until zamindari estates were abolished under the 1950 law.",
      "The Bhubaneshwar Shiva Temple, the largest Shiva temple in Bangladesh, was built from 1823 by Rani Bhubanmoyee Devi, widow of Raja Jagat Narayan Roy. It overlooks the Shiv Sagar.",
      "The Pancha Ratna Govinda Temple, built sometime between 1823 and 1895, is covered in terracotta and still keeps its five spires. The complex is about 23 km east of Rajshahi city."
    ],
    facts: [["Shiva Temple", "1823"], ["Distance", "≈23 km east of Rajshahi"], ["Estate ended", "1950 Act"]],
    look: ["The Shiva Temple over the Shiv Sagar", "Terracotta on the Govinda Temple", "The Puthia Rajbari"],
    sources: [
      ["Banglapedia — Puthia", "https://en.banglapedia.org/index.php/Puthia"],
      ["The Daily Star — Lost in a city of temples", "https://www.thedailystar.net/news-detail-36213"],
      ["Wikipedia — Puthia Temple Complex", "https://en.wikipedia.org/wiki/Puthia_Temple_Complex"]
    ]
  },
  {
    id: "shaheed-minar", name: "Central Shaheed Minar", short: "Shaheed Minar", bn: "কেন্দ্রীয় শহীদ মিনার",
    era: "independence", sortYear: 1963, type: "minar",
    division: "Dhaka", district: "Dhaka", place: "Dhaka University area",
    lat: 23.72721, lon: 90.39664,
    photo: "images/sites/shaheed-minar.jpg",
    credit: {"author": "Biswarup Ganguly", "license": "CC BY 3.0", "licenseUrl": "https://creativecommons.org/licenses/by/3.0", "source": "https://commons.wikimedia.org/wiki/File:Central_Shaheed_Minar_-_Dhaka_Medical_College_Campus_-_Dhaka_2015-05-31_2577.JPG", "file": "Central Shaheed Minar - Dhaka Medical College Campus - Dhaka 2015-05-31 2577.JPG"},
    built: "First memorial 1952; rebuilt 1973",
    builder: "Designed by Hamidur Rahman with Novera Ahmed",
    unesco: null,
    summary: "The memorial to those killed on 21 February 1952 while demanding Bangla as a state language.",
    story: [
      "Students raised the first memorial on 23 February 1952, the day after the killings near Dhaka Medical College. It was soon demolished.",
      "Hamidur Rahman designed a much larger memorial complex, assisted by sculptor Novera Ahmed, and construction began in November 1957. The minar that stands today was rebuilt in 1973 from a revised version of the 1963 design.",
      "In 1999 UNESCO proclaimed 21 February International Mother Language Day. Each year the nation gathers at the minar from midnight to lay flowers."
    ],
    facts: [["First memorial", "23 Feb 1952"], ["Designers", "Hamidur Rahman, Novera Ahmed"], ["Height", "≈14 m"]],
    look: ["The bowed central column", "The red disc behind the columns"],
    sources: [
      ["Banglapedia — Shaheed Minar", "https://en.banglapedia.org/index.php/Shaheed_Minar"],
      ["Dhaka Tribune — How the Central Shaheed Minar design evolved", "https://www.dhakatribune.com/bangladesh/nation/305330/how-the-central-shaheed-minar-design-evolved"],
      ["Wikipedia — Shaheed Minar, Dhaka", "https://en.wikipedia.org/wiki/Shaheed_Minar,_Dhaka"]
    ]
  },
  {
    id: "national-martyrs-memorial", name: "National Martyrs' Memorial", short: "Savar Memorial", bn: "জাতীয় স্মৃতিসৌধ",
    era: "independence", sortYear: 1982, type: "memorial",
    division: "Dhaka", district: "Dhaka", place: "Savar, Dhaka",
    lat: 23.91122, lon: 90.25483,
    photo: "images/sites/national-martyrs-memorial.jpg",
    credit: {"author": "Mfsam12", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0", "source": "https://commons.wikimedia.org/wiki/File:Jatiyo_Smriti_Soudho,_Savar_(1).jpg", "file": "Jatiyo Smriti Soudho, Savar (1).jpg"},
    built: "1978 – 1982",
    builder: "Architect Syed Mainul Hossain",
    unesco: null,
    summary: "Seven rising concrete triangles at Savar, honouring those who died in the 1971 Liberation War.",
    story: [
      "A national design competition was held in June 1978. Out of 57 entries, the jury chose the design of Syed Mainul Hossain, then 26 years old.",
      "The monument itself is concrete; the paths and buildings around it are red brick. It is about 46 m tall and stands roughly 35 km north-west of Dhaka.",
      "It was inaugurated on 16 December 1982. The seven triangles are often said to stand for seven stages of the independence movement, though interpretations differ."
    ],
    facts: [["Inaugurated", "16 Dec 1982"], ["Height", "≈46 m"], ["Competition entries", "57"]],
    look: ["How the triangles change from front to side", "The reflecting lake and mass graves"],
    sources: [
      ["Banglapedia — National Martyrs' Memorial", "https://en.banglapedia.org/index.php/National_Martyrs%E2%80%99_Memorial"],
      ["The Daily Star — A monument of Bangladesh and the world", "https://www.thedailystar.net/perspective/monument-bangladesh-and-the-world-1332946"],
      ["Wikipedia — National Martyrs' Memorial", "https://en.wikipedia.org/wiki/National_Martyrs%27_Memorial"]
    ]
  }
];

const TRAILS = [
  { id: "old-dhaka", name: "Old Dhaka in a day",
    text: "Mughal fort, a mosaic mosque, a nawab's palace and the Language Movement memorial, all within the city.",
    stops: ["lalbagh-fort", "star-mosque", "ahsan-manzil", "shaheed-minar"] },
  { id: "terracotta-north", name: "The terracotta north",
    text: "Monasteries, an ancient citadel and temple towns across the Rajshahi and Rangpur divisions.",
    stops: ["mahasthangarh", "paharpur", "puthia-temples", "choto-sona-mosque", "kantajew-temple"] },
  { id: "near-dhaka", name: "Day trips from Dhaka",
    text: "A merchant street, a 2,500-year-old fort-city and the national memorial.",
    stops: ["panam-nagar", "wari-bateshwar", "national-martyrs-memorial"] },
  { id: "world-heritage", name: "World Heritage pair",
    text: "Bangladesh's two cultural World Heritage Sites, both inscribed in 1985.",
    stops: ["paharpur", "sixty-dome-mosque"] }
];
