export type Country = {
  code: string;
  name: string;
  dial: string;
  flag: string;
  /** Example local number, shown as the input placeholder. */
  example: string;
};

export const COUNTRIES: Country[] = [
  { code: "GH", name: "Ghana", dial: "+233", flag: "🇬🇭", example: "24 123 4567" },
  { code: "US", name: "United States", dial: "+1", flag: "🇺🇸", example: "555 123 4567" },
  { code: "GB", name: "United Kingdom", dial: "+44", flag: "🇬🇧", example: "7700 900 123" },
  { code: "NG", name: "Nigeria", dial: "+234", flag: "🇳🇬", example: "802 123 4567" },
  { code: "ZA", name: "South Africa", dial: "+27", flag: "🇿🇦", example: "82 123 4567" },
  { code: "CA", name: "Canada", dial: "+1", flag: "🇨🇦", example: "555 123 4567" },
  { code: "KE", name: "Kenya", dial: "+254", flag: "🇰🇪", example: "712 123 456" },
  { code: "DE", name: "Germany", dial: "+49", flag: "🇩🇪", example: "1512 3456789" },
  { code: "FR", name: "France", dial: "+33", flag: "🇫🇷", example: "6 12 34 56 78" },
  { code: "AE", name: "United Arab Emirates", dial: "+971", flag: "🇦🇪", example: "50 123 4567" },
];
