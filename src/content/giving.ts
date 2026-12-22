export type CurrencyCode = "GHS" | "USD" | "GBP";

export type Currency = {
  code: CurrencyCode;
  symbol: string;
  label: string;
};

export const CURRENCIES: Currency[] = [
  { code: "GHS", symbol: "₵", label: "GHS" },
  { code: "USD", symbol: "$", label: "USD" },
  { code: "GBP", symbol: "£", label: "GBP" },
];

export type GivingCategoryKey = "tithe" | "offering" | "welfare" | "dues";

export type GivingCategory = {
  key: GivingCategoryKey;
  title: string;
  subtitle: string;
  icon: "coin" | "seed" | "shield" | "receipt";
  tone: "royal" | "sky" | "emerald" | "amber";
};

export const GIVING_CATEGORIES: GivingCategory[] = [
  {
    key: "tithe",
    title: "Tithe",
    subtitle: "Covenant faithfulness",
    icon: "coin",
    tone: "royal",
  },
  {
    key: "offering",
    title: "Offering",
    subtitle: "Seed & thanksgiving",
    icon: "seed",
    tone: "sky",
  },
  {
    key: "welfare",
    title: "Welfare",
    subtitle: "Monthly member support",
    icon: "shield",
    tone: "emerald",
  },
  {
    key: "dues",
    title: "Church Dues",
    subtitle: "Annual & harvest dues",
    icon: "receipt",
    tone: "amber",
  },
];

export type PaymentMethod = {
  id: "momo" | "telecel" | "card";
  name: string;
  detail: string;
  icon: "phone" | "card";
};

export const PAYMENT_METHODS: PaymentMethod[] = [
  { id: "momo", name: "MTN MoMo", detail: "Mobile money · Ghana", icon: "phone" },
  { id: "telecel", name: "Telecel Cash", detail: "Mobile money · Ghana", icon: "phone" },
  { id: "card", name: "Visa / Mastercard", detail: "Card · local & abroad", icon: "card" },
];

/** Privacy-first submission log entry: intentionally stores NO monetary amount. */
export type SubmissionRecord = {
  id: string;
  category: string;
  date: string;
  status: "Sent ✓";
};

export const INITIAL_SUBMISSIONS: SubmissionRecord[] = [
  { id: "sub-welfare-nov", category: "Monthly Welfare", date: "Nov 2026", status: "Sent ✓" },
  { id: "sub-tithe-nov14", category: "Sunday Tithe", date: "Nov 14", status: "Sent ✓" },
  { id: "sub-offering-oct28", category: "Harvest Offering", date: "Oct 28", status: "Sent ✓" },
];

export const MEMBER_ID = "WSWO-0419";
