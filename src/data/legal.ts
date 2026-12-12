// Wording for the short disclosures shown around the site, plus the "last updated" date of the legal pages.
// Change the text here and it changes everywhere. Set LEGAL_UPDATED to the date you actually edit a legal page.
export const LEGAL_UPDATED = 'December 12, 2026';
export const LEGAL_UPDATED_ISO = '2026-12-12';
export const AMAZON_LINE = 'As an Amazon Associate I earn from qualifying purchases.';
export const notices = {
  trail: 'Trail conditions and difficulty can change. This review reflects conditions and personal experience at the time of the visit. Verify current trail access, closures, weather and regulations before your trip.',
  technical: 'This article is based on personal experience and is provided for educational purposes. Always verify procedures and specifications using the appropriate manufacturer documentation and consult a qualified professional when necessary.',
  calculator: 'Calculator results are estimates based on the information provided. Actual results may vary. Verify measurements, specifications and vehicle compatibility before purchasing parts or making modifications.',
  map: 'Trail information is provided for planning purposes only. Trail conditions, access and legal restrictions may change. Verify current conditions and closures with the appropriate land management agency before traveling. Do not rely on this map as your sole navigation source.',
  download: 'Free for personal use. Provided for informational and planning purposes. Commercial resale or redistribution requires permission, except where otherwise permitted by law or an applicable license.',
  contact: 'Information submitted through this form is used to respond to your inquiry.',
} as const;
export type NoticeKind = keyof typeof notices;
