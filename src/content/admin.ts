export type AdminRole = "pastor" | "media" | "finance" | "admin";

export type RoleDefinition = {
  id: AdminRole;
  label: string;
  badge: string;
  title: string;
  description: string;
};

export const ADMIN_ROLES: RoleDefinition[] = [
  {
    id: "pastor",
    label: "Head Pastor",
    badge: "Executive",
    title: "Apostle Paul Lawrence Amofah's Executive Overview",
    description: "Global harvest oversight, revelation editorial & prophetic alerts",
  },
  {
    id: "media",
    label: "Media Team",
    badge: "Broadcast",
    title: "Apostle Lawrence Amofah TV & Media Operations",
    description: "YouTube streaming sync, diaspora dubbing & offline packages",
  },
  {
    id: "finance",
    label: "Finance Committee",
    badge: "Treasury",
    title: "Ministry Finance & Covenant Accounting",
    description: "Tithes, welfare, diaspora collections & member standing",
  },
  {
    id: "admin",
    label: "Administration",
    badge: "Secretariat",
    title: "Church Administration & Member Secretariat",
    description: "Convert follow-ups, baptism, passover passes & announcements",
  },
];

export type DubbingQueueItem = {
  id: string;
  title: string;
  date: string;
  duration: string;
  status: "ready" | "translating" | "queued";
};

export const INITIAL_DUBBING_QUEUE: DubbingQueueItem[] = [
  {
    id: "haKEuDuX8KU",
    title: "SERMON TIME WITH APOSTLE PAUL LAWRENCE AMOFAH || 21-11-26",
    date: "21 Nov 2026",
    duration: "25:15",
    status: "ready",
  },
  {
    id: "ccw3gP2UIUA",
    title: "LIVE BROADCAST • HOLY SABBATH WORSHIP",
    date: "20 Nov 2026",
    duration: "3:17:46",
    status: "translating",
  },
  {
    id: "vJPE8BO88z8",
    title: "ANNUAL HARVEST TEACHINGS SERVICE || WITH APOSTLE AMOFAH",
    date: "18 Nov 2026",
    duration: "1:52:08",
    status: "queued",
  },
  {
    id: "ucfzT7Ak4M8",
    title: "TUESDAY TEACHINGS SERVICE || 08-09-2026",
    date: "08 Sep 2026",
    duration: "2:23:50",
    status: "ready",
  },
];

export type MemberStandingRecord = {
  memberId: string;
  fullName: string;
  branch: string;
  phone: string;
  status: "Active & In Good Standing ✓" | "Active · Dues Due";
  welfareStanding: "Up to date (Nov 2026)" | "1 Month Pending";
  annualDues: "Paid for 2026" | "Pending Annual Harvest";
  joinedDate: string;
};

export const MOCK_MEMBER_DATABASE: MemberStandingRecord[] = [
  {
    memberId: "WSWO-0419",
    fullName: "Kwame Mensah",
    branch: "Accra Main Sanctuary",
    phone: "+233 24 123 4567",
    status: "Active & In Good Standing ✓",
    welfareStanding: "Up to date (Nov 2026)",
    annualDues: "Paid for 2026",
    joinedDate: "Feb 2022",
  },
  {
    memberId: "WSWO-0102",
    fullName: "Sarah Osei-Bonsu",
    branch: "London UK Fellowship Hub",
    phone: "+44 7700 900123",
    status: "Active & In Good Standing ✓",
    welfareStanding: "Up to date (Nov 2026)",
    annualDues: "Paid for 2026",
    joinedDate: "Jun 2021",
  },
  {
    memberId: "WSWO-0834",
    fullName: "Daniel K. Mensah",
    branch: "Kumasi Central Assembly",
    phone: "+233 20 555 4321",
    status: "Active · Dues Due",
    welfareStanding: "1 Month Pending",
    annualDues: "Pending Annual Harvest",
    joinedDate: "Jan 2024",
  },
  {
    memberId: "WSWO-1240",
    fullName: "Emmanuel Appiah",
    branch: "North America Online Assembly",
    phone: "+1 555 019 8832",
    status: "Active & In Good Standing ✓",
    welfareStanding: "Up to date (Nov 2026)",
    annualDues: "Paid for 2026",
    joinedDate: "Nov 2023",
  },
];

export type ConvertSubmission = {
  id: string;
  name: string;
  phone: string;
  branch: string;
  date: string;
  prayerRequest?: string;
  status: "Followed Up ✓" | "Pending Follow-up";
};

export type BaptismSubmission = {
  id: string;
  name: string;
  phone: string;
  branch: string;
  testimony: string;
  status: "Approved for Immersion ✓" | "Pending Interview";
};

export type PassoverSubmission = {
  id: string;
  name: string;
  contact: string;
  branch: string;
  count: string;
  status: "Pass Confirmed ✓" | "Awaiting Check-in";
};

export const INITIAL_CONVERTS: ConvertSubmission[] = [
  {
    id: "conv-1",
    name: "Kwabena Frimpong",
    phone: "+233 24 555 1204",
    branch: "Accra Main Sanctuary",
    date: "22 Nov 2026",
    prayerRequest: "Complete deliverance and spiritual strength",
    status: "Pending Follow-up",
  },
  {
    id: "conv-2",
    name: "Abena Serwaa",
    phone: "+233 50 888 3491",
    branch: "Kumasi Central Assembly",
    date: "21 Nov 2026",
    prayerRequest: "Job breakthrough and family salvation",
    status: "Followed Up ✓",
  },
  {
    id: "conv-3",
    name: "Kofi Mensah Boateng",
    phone: "+44 7700 900123",
    branch: "London UK Fellowship Hub",
    date: "20 Nov 2026",
    prayerRequest: "Immigration favor and spiritual growth",
    status: "Followed Up ✓",
  },
  {
    id: "conv-4",
    name: "Doreen Agyei",
    phone: "+233 20 444 7812",
    branch: "Tema Community 1 Assembly",
    date: "19 Nov 2026",
    prayerRequest: "Fruit of the womb and peace at home",
    status: "Pending Follow-up",
  },
];

export const INITIAL_BAPTISM: BaptismSubmission[] = [
  {
    id: "bap-1",
    name: "David Ofori",
    phone: "+233 24 333 9021",
    branch: "Takoradi Port Branch",
    testimony: "Gave my life to Christ in October. Ready for holy immersion.",
    status: "Approved for Immersion ✓",
  },
  {
    id: "bap-2",
    name: "Comfort Addo",
    phone: "+233 55 123 4567",
    branch: "Accra Main Sanctuary",
    testimony: "Desire to walk in total obedience to the Lord Jesus Christ.",
    status: "Pending Interview",
  },
  {
    id: "bap-3",
    name: "Michael Ansah",
    phone: "+233 27 777 8899",
    branch: "Kumasi Central Assembly",
    testimony: "Delivered from alcoholism through Apostle Amofah's ministry.",
    status: "Approved for Immersion ✓",
  },
];

export const INITIAL_PASSOVER: PassoverSubmission[] = [
  {
    id: "pass-1",
    name: "Elder Samuel Owusu",
    contact: "WSWO-0219",
    branch: "Accra Main Sanctuary",
    count: "5 Persons",
    status: "Pass Confirmed ✓",
  },
  {
    id: "pass-2",
    name: "Deaconess Beatrice Manu",
    contact: "WSWO-0512",
    branch: "Kumasi Central Assembly",
    count: "4 Persons",
    status: "Pass Confirmed ✓",
  },
  {
    id: "pass-3",
    name: "Patrick & Grace Osei",
    contact: "+233 24 111 2233",
    branch: "Tema Community 1 Assembly",
    count: "3 Persons",
    status: "Pass Confirmed ✓",
  },
  {
    id: "pass-4",
    name: "Mary Darko",
    contact: "WSWO-0994",
    branch: "London UK Fellowship Hub",
    count: "2 Persons",
    status: "Pass Confirmed ✓",
  },
];
