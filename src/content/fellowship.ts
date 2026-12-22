export type ServiceOutlineItem = {
  time: string;
  activity: string;
  leader: string;
  notes?: string;
};

export type ProgramSchedule = {
  id: string;
  title: string;
  subtitle: string;
  dayBadge: string;
  timeRange: string;
  location: string;
  accent: "royal" | "sky" | "amber" | "emerald";
  overview: string;
  orderOfService: ServiceOutlineItem[];
};

export const PROGRAMS: ProgramSchedule[] = [
  {
    id: "holy-sabbath",
    title: "Holy Sabbath Worship",
    subtitle: "Sacred Sabbath celebration & apostolic impartation",
    dayBadge: "Every Saturday",
    timeRange: "9:00 AM – 1:30 PM GMT",
    location: "Main Sanctuary (Accra) & Global Broadcast",
    accent: "royal",
    overview:
      "Our premier weekly celebration service gathering soul winners across the world in deep worship, revelatory scriptures, and Holy Ghost impartation.",
    orderOfService: [
      { time: "09:00 AM", activity: "Opening Prayer & Altar Consecration", leader: "Presiding Elder" },
      { time: "09:25 AM", activity: "Praise & High Adoration", leader: "Outreach Mass Choir" },
      { time: "10:10 AM", activity: "Scripture Reading & Confession of Faith", leader: "Scripture Reader" },
      { time: "10:30 AM", activity: "Testimonies & Covenant Tithes / Offering", leader: "Pastoral Board" },
      { time: "10:55 AM", activity: "Special Song Ministration", leader: "Voice of Souls" },
      { time: "11:15 AM", activity: "The Word of Truth & Revelation", leader: "Apostle Paul Lawrence Amofah", notes: "Core apostolic teaching" },
      { time: "12:45 PM", activity: "Altar Call, Healing & Apostolic Impartation", leader: "Apostle Paul Lawrence Amofah" },
      { time: "01:20 PM", activity: "Announcements & Apostolic Benediction", leader: "Resident Pastor" },
    ],
  },
  {
    id: "tuesday-teachings",
    title: "Tuesday Teachings Service",
    subtitle: "In-depth biblical revelations & discipleship school",
    dayBadge: "Every Tuesday",
    timeRange: "6:00 PM – 8:30 PM GMT",
    location: "Sanctuary & YouTube Live Stream",
    accent: "sky",
    overview:
      "Midweek discipleship focused on unfolding the 5 Core Revelations, verse-by-verse scriptural exegesis, and interactive questions for believer growth.",
    orderOfService: [
      { time: "06:00 PM", activity: "Intimate Prayer & Soul Cleansing", leader: "Prayer Team" },
      { time: "06:20 PM", activity: "Hymns of Grace & Worship", leader: "Praise Team" },
      { time: "06:40 PM", activity: "Apostolic Exegesis & Revelation Study", leader: "Apostle Paul Lawrence Amofah" },
      { time: "07:50 PM", activity: "Interactive Believer Q&A", leader: "Apostle Paul Lawrence Amofah" },
      { time: "08:15 PM", activity: "Targeted Intercession & Closing Blessing", leader: "Minister on Duty" },
    ],
  },
  {
    id: "push-midnight",
    title: "PUSH Midnight Prayers",
    subtitle: "Pray Until Something Happens · Global midnight altar",
    dayBadge: "Every Friday",
    timeRange: "12:00 AM – 1:30 AM GMT",
    location: "Global Teleconference & Live Altar",
    accent: "amber",
    overview:
      "A worldwide midnight prayer mantle enforcing territorial breakthroughs, breaking generational yokes, and securing families under the blood of Jesus.",
    orderOfService: [
      { time: "12:00 AM", activity: "Sounding of the Shofar & Midnight Call", leader: "Apostolic Altar" },
      { time: "12:15 AM", activity: "Blood Cleansing & Warfare Thanksgiving", leader: "Intercessory Leader" },
      { time: "12:35 AM", activity: "Midnight Apostolic Decrees & Declarations", leader: "Apostle Paul Lawrence Amofah" },
      { time: "01:05 AM", activity: "Breakthrough Intercession for Nations & Sick", leader: "Apostle & Global Intercessors" },
      { time: "01:25 AM", activity: "Prophetic Sealing & Morning Breakthrough Blessing", leader: "Apostle Paul Lawrence Amofah" },
    ],
  },
  {
    id: "harvest-revival",
    title: "Annual Harvest Revival",
    subtitle: "Grand convention of thanksgiving, souls & miracles",
    dayBadge: "Annual Convention",
    timeRange: "3-Day Global Conference",
    location: "International Outreach Grounds",
    accent: "emerald",
    overview:
      "Our flagship global harvest gathering uniting delegates from Ghana, Africa, UK, Europe, and the Americas for soul winning momentum and harvest consecration.",
    orderOfService: [
      { time: "Day 1 · 6:00 PM", activity: "Opening Night of Soul Winners & Holy Fire", leader: "Apostle Paul Lawrence Amofah" },
      { time: "Day 2 · 9:00 AM", activity: "Apostolic School of Ministry & Leadership", leader: "Global Mission Council" },
      { time: "Day 2 · 6:00 PM", activity: "Miracle & Deliverance Explosion", leader: "Apostle Paul Lawrence Amofah" },
      { time: "Day 3 · 8:30 AM", activity: "Grand Harvest Thanksgiving & Commissioning", leader: "Apostle Paul Lawrence Amofah" },
    ],
  },
];

export type AnnouncementCategory = "All" | "General" | "Harvest" | "Youth & Evangelism" | "Diaspora";

export type DetailedAnnouncement = {
  id: string;
  category: "General" | "Harvest" | "Youth & Evangelism" | "Diaspora";
  title: string;
  dateBadge: string;
  timeInfo: string;
  summary: string;
  fullBody: string[];
  actionLabel?: string;
  actionRoute?: "forms" | "giving" | "prayer";
};

export const ANNOUNCEMENT_LIST: DetailedAnnouncement[] = [
  {
    id: "ann-passover-2026",
    category: "General",
    title: "Sacred Passover Service & Vigil Registration is Open",
    dateBadge: "Fri, 18 Apr 2026",
    timeInfo: "6:00 PM GMT · All Regional Branches",
    summary: "Register your household for our sacred annual Passover vigil, communion, and family blessing.",
    fullBody: [
      "Beloved in Christ, registration for the sacred 2026 Passover Service is now officially open across all regional branches and international fellowship hubs.",
      "Apostle Paul Lawrence Amofah urges all families, whether attending in Accra, Kumasi, London, or streaming abroad, to register their households early to ensure communion emblems and seating preparations are completed.",
      "Special prayers for firstborn protection, family health covenants, and economic breakthrough will be ministered during the midnight altar.",
    ],
    actionLabel: "Register for Passover",
    actionRoute: "forms",
  },
  {
    id: "ann-harvest-seed",
    category: "Harvest",
    title: "Annual Harvest Outreach Seed & 12-Center Expansion",
    dateBadge: "Sun, 02 May 2026",
    timeInfo: "9:00 AM GMT · Global Offering",
    summary: "Commit your harvest covenant seed towards planting 12 new rural outreach centers this year.",
    fullBody: [
      "Our annual harvest season represents a sacred covenant opportunity to honor God with the firstfruits of our labor.",
      "This year's seed is specifically earmarked to plant 12 new outreach centers across West Africa, provide clean water boreholes in rural mission fields, and translate Gospel tracts into five local dialects.",
      "Members both at home and in the diaspora may submit their harvest commitments through the Giving tab under Church Dues / Harvest.",
    ],
    actionLabel: "Support Harvest Mission",
    actionRoute: "giving",
  },
  {
    id: "ann-street-evangelism",
    category: "Youth & Evangelism",
    title: "Global Soul Winners Street Evangelism Drive",
    dateBadge: "Sat, 25 Apr 2026",
    timeInfo: "7:00 AM GMT · Regional Hubs",
    summary: "Join over 500 soul winners for our simultaneous citywide witnessing and hospital outreach.",
    fullBody: [
      "In obedience to the Great Commission (Mark 16:15), the Youth and Evangelism Ministry is rallying soul winners across all branches for a day of intensive street witnessing, hospital visitation, and prayer for the sick.",
      "Branded evangelism tracts and New Convert intake cards will be distributed at all regional meeting points at 6:30 AM.",
      "Bring comfortable walking shoes and a heart ready to see souls won for the Kingdom!",
    ],
  },
  {
    id: "ann-diaspora-zoom",
    category: "Diaspora",
    title: "Quarterly Diaspora Fellowship with Apostle Amofah",
    dateBadge: "Sun, 12 Apr 2026",
    timeInfo: "7:00 PM BST / 2:00 PM EST / 11:00 AM PST",
    summary: "Live interactive fellowship and dedicated family prayers for members in the UK, Europe, and Americas.",
    fullBody: [
      "Apostle Paul Lawrence Amofah cordially invites all members and partners living outside Ghana to our quarterly Diaspora Fellowship on Zoom.",
      "This session features English translation notes, live interactive Q&A on living as a soul winner abroad, and specific intercessory prayers for immigration status, workplace favor, and family unity.",
      "The Zoom link will be broadcast via official member WhatsApp bulletins 24 hours prior to service.",
    ],
  },
];

export const CHURCH_BRANCHES = [
  "Accra Main Sanctuary (Headquarters)",
  "Kumasi Central Assembly",
  "Takoradi Port Branch",
  "Tema Community 1 Assembly",
  "London UK Fellowship Hub",
  "North America Online Assembly",
  "Diaspora Global Community",
];

export const DAILY_DEVOTIONAL = {
  date: "Today's Devotional",
  scriptureRef: "Romans 8:37",
  scriptureText:
    "“Nay, in all these things we are more than conquerors through him that loved us.”",
  title: "More Than A Conqueror in Christ",
  author: "Apostle Paul Lawrence Amofah",
  readingTime: "3 min read",
  reflection:
    "A conqueror fights to win, but someone who is 'more than a conqueror' receives the victory already won by another. Through the cross and resurrection of Jesus Christ, every believer enters life from a position of finished triumph. Whatever trial, delay, or spiritual opposition confronts you today, do not speak defeat. Align your confession with the revelation of Christ's victory and watch the mountain move.",
  prayer:
    "Heavenly Father, I thank You that my victory is sealed in Christ Jesus. Today, I silence every voice of fear and doubt. I step out as more than a conqueror, bringing light and salvation to everyone I meet. In Jesus' mighty name, Amen.",
  actionThought:
    "Speak words of faith over your family and workspace today. A soul winner radiates hope!",
};
