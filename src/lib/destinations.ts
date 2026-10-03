/**
 * Licensed destination photos bundled in /public/images/destinations.
 * Used as automatic artwork for tours that have no image of their own.
 */
const KEYWORDS: Array<[RegExp, string]> = [
  [/ooty|nilgiri|coonoor|doddabetta/i, "ooty"],
  [/kodai/i, "kodaikanal"],
  [/munnar/i, "munnar"],
  [/valparai|aliyar|sholayar|solaiyar/i, "valparai"],
  [/wayanad/i, "wayanad"],
  [/rameshwaram|rameswaram|dhanushkodi/i, "rameswaram"],
  [/guruvayur/i, "guruvayur"],
  [/sabari/i, "sabarimala"],
  [/yercaud/i, "yercaud"],
  [/coorg|madikeri/i, "coorg"],
  [/alleppey|alappuzha|kumarakom|backwater/i, "alleppey"],
  [/mysore|mysuru/i, "mysore"],
  [/kanyakumari/i, "kanyakumari"],
  [/navagraha|thanjavur|tanjore|kumbakonam/i, "thanjavur"],
  [/athirap+[il]+y|malampuzha/i, "athirappilly"],
  [/thekkady|periyar/i, "thekkady"],
  [/hampi/i, "hampi"],
  [/palani/i, "palani"],
  [/madurai|meenakshi/i, "madurai"],
];

export function destinationImage(...texts: Array<string | null | undefined>): string {
  const haystack = texts.filter(Boolean).join(" ");
  // Ignore the origin city so "Madurai – Kodaikanal – Madurai" picks Kodaikanal.
  const parts = haystack.split(/\s+[–-]\s+/);
  const ordered = parts.length > 2 ? [...parts.slice(1, -1), haystack] : [haystack];
  for (const text of ordered) {
    for (const [re, key] of KEYWORDS) if (re.test(text)) return `/images/destinations/${key}.webp`;
  }
  return "/images/destinations/hero.webp";
}
