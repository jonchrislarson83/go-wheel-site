# Legal Pages Setup (v54)

Plain-language guide. These pages are templates built from the text you supplied. They have NOT been reviewed by an attorney and are not guaranteed to be legally compliant. Have a lawyer look before launch if you can.

## 1. Pages created
- Privacy Policy: `/privacy` (rewritten) - `src/pages/privacy.astro`
- Terms of Use: `/terms` - `src/pages/terms.astro`
- Affiliate & Sponsorship Disclosure: `/affiliate-disclosure` (rewritten) - `src/pages/affiliate-disclosure.astro`
- Off-Road & Technical Disclaimer: `/off-road-disclaimer` - `src/pages/off-road-disclaimer.astro`
All four use `src/components/LegalPage.astro`. The "Last updated" date comes from `LEGAL_UPDATED` in `src/data/legal.ts` (December 8, 2026). Change it whenever you edit a legal page.

## 2. Footer
Legal links, "As an Amazon Associate I earn from qualifying purchases." and "(c) <current year> Go Wheel with Jon. All rights reserved." are in `src/layouts/Base.astro`. The year updates itself.

## 3. Where the reusable pieces live
- `src/data/legal.ts`: the wording of every short notice (trail, technical, calculator, map, download, contact) and the Amazon line. Edit text there.
- `src/components/Disclaimer.astro`: the short notice box. `<Disclaimer kind="trail" />` etc.
- `src/components/AffiliateNotice.astro`: the affiliate disclosure box.
- `src/components/SponsorNotice.astro`: the sponsorship / free product box.
- `src/components/content/ContentPage.astro`: shows them automatically on articles.

Where each one shows: map page (above the map), trail reviews (end of the review), technical articles and installation guides (end of the article), pages with calculators (`/tools` and articles that load the calculator scripts), the Excel Trip Planner page and Free Downloads page, and above the contact form's Send button.

## 4. Affiliate disclosures on future articles
Nothing extra. If an article has a `products:` list, a link ending in `#aff`, or `affiliateDisclosure: true`, the affiliate box appears at the top, before the first link. `#aff` links and `products:` links get `rel="sponsored"`, open in a new tab and show "(affiliate link)". Pages with no affiliate links show nothing. Existing articles with affiliate links keep working.

## 5. Sponsored content and free products
Add these optional lines to the top (front matter) of an article ONLY when true:
```
sponsoredBy: "Company Name"      # shows: This article is sponsored by Company Name.
productProvided: true             # shows: The manufacturer provided this product for review.
productDiscounted: true           # shows: This product was provided at a discount.
```
Nothing is labeled sponsored automatically, and no existing article was changed. For trail reviews, add `visited: 2026-09-14` (the real date) to show "Last visited". No date means no line.

## 6. Services the site actually uses (audit)
- Cloudflare Pages: hosting and security.
- Web3Forms: contact form (the form posts to api.web3forms.com).
- YouTube (youtube-nocookie.com) for videos; YouTube image server (i.ytimg.com) for preview pictures.
- Google Fonts (fonts.googleapis.com / gstatic.com): fonts load from Google, which receives visitors' IP addresses.
- Leaflet map software from Cloudflare's cdnjs.
- OpenStreetMap tiles (tile.openstreetmap.org) on the trail map.
- Amazon affiliate links (links out only; no Amazon script on the site).
Off / not used: Google Analytics, Cloudflare Web Analytics (token blank), newsletter (Buttondown blank), advertising scripts, social media widgets, any first-party cookies.

## 7. Cookie and tracking audit
- Cookies set by the site itself: none found in the code.
- Local storage: the camping gear checklist and death wobble checklist save checkbox progress in the visitor's browser. It never leaves the device.
- Third parties (YouTube, Google Fonts, OpenStreetMap, Cloudflare) can see a visitor's IP address when their content loads and may set their own cookies. YouTube in privacy-enhanced mode generally avoids cookies until a video is played, but I did not test this in a live browser.
- Affiliate links: Amazon may track visitors after they click through.
- A cookie banner was NOT added. Nothing on the site needs consent to function, so a banner would control nothing.
- Global Privacy Control: nothing on the site sells or shares data for advertising, so there is nothing to opt out of right now. Revisit when analytics or ads are added.
- Google Fonts: you may want to host the two fonts yourself before launch (free) so visitors' IP addresses are not sent to Google just for fonts. Some European privacy rulings have treated this as an issue. This is optional and a separate change.

## 8. Map licensing and attribution
- The map shows "(c) OpenStreetMap contributors" and Leaflet's own attribution. Keep both visible. Do not hide the attribution box.
- OpenStreetMap's public tile server is meant for light use. If the site gets heavy traffic, move to a tile provider with a free plan or host tiles, and update the attribution and Privacy Policy.
- Trail pins are placed by you. I did not add GPS tracks or third-party trail databases.
- Photos and videos: copyright notice covers only what you created. Third-party photos or logos need their own permission.

## 9. When Google Analytics is turned on, update the Privacy Policy
- Replace the "planned, not enabled" section with what GA4 collects (page views, device/browser, approximate location, cookies or similar identifiers), why, and how to opt out (Google's browser opt-out add-on, browser settings).
- Add a Google Analytics link to the Google privacy list.
- Decide on consent: visitors in the EU/UK and some US states may need a notice or choice. If needed, add a consent control that really blocks analytics until accepted.
- Consider honoring Global Privacy Control.
- Update `LEGAL_UPDATED` in `src/data/legal.ts`.
Disclosures and consent requirements to evaluate BEFORE turning on Google Analytics 4:
- Notice at collection: say plainly that GA4 collects page views, approximate location, device and browser data, and uses cookies or similar identifiers, and that Google receives it.
- California (CCPA/CPRA): analytics that share data with Google may count as "sharing" or a service-provider relationship depending on settings. Check whether you meet the law's thresholds and add an opt-out link if needed. Honor Global Privacy Control signals where required.
- EU/UK visitors (GDPR/ePrivacy): analytics cookies normally need opt-in consent BEFORE GA loads. That needs a real consent control that blocks the script until accepted.
- Google Analytics settings: turn off Google signals and ad personalization, set a short data retention period, and review Google's data processing terms.
- Cookie list: add GA's cookies to the Cookies section of the Privacy Policy.
- Children: confirm the under-13 statement still holds.
- Consider cookie-free Cloudflare Web Analytics instead.
Also update the same way if you add ads, the newsletter, or Cloudflare Web Analytics.

## 10. Items needing Jon's confirmation before launch
- Data retention sentence ("retained only as reasonably necessary"): is that true for how you handle emails from the contact form (Web3Forms email, your inbox)?
- "Does not directly sell visitor contact information": confirm.
- Privacy requests are handled through the contact form only. Is that what you want?
- Is the site "owned and operated by Jon Larson" (an individual, no LLC)? Nothing about a business entity or address was added.
- The Terms and Disclaimer limitation-of-liability wording came from your text. Have a lawyer review it.
- Affiliate program(s): only Amazon Associates is named. Any other affiliate programs, sponsors or free products should be disclosed on the relevant pages.
- The Recommended Shops page and Camping Gear page still say "Some links may be affiliate links" even though those pages have no affiliate links today. Tell me if you want that wording removed.
- The Amazon Associates agreement has its own rules (for example about showing prices and about where the disclosure appears). Please read it.
- OpenStreetMap Foundation privacy policy link (osmfoundation.org/wiki/Privacy_Policy) could not be confirmed. Please click it.
- Existing articles with affiliate links were not individually checked to see whether each link really is an affiliate link.

## 11. Outstanding legal and privacy questions
- Whether a consent tool is needed once analytics or ads are on.
- Whether to self-host fonts.
- Whether a copyright/DMCA contact process is wanted.
- Whether a business entity, address or contact email is needed for the Amazon Associates or Google programs.

## 12. Pre-launch legal checklist
- [ ] Jon has read all four legal pages and confirmed each statement in section 10
- [ ] A lawyer has reviewed them (recommended)
- [ ] Amazon Associates agreement read; disclosure shows near affiliate links
- [ ] Every legal page link in the footer works on the live site
- [ ] Map attribution is visible on the live map
- [ ] Contact form works and the privacy note shows above Send
- [ ] Privacy Policy matches what is actually running at launch (analytics, ads, newsletter)
- [ ] `LEGAL_UPDATED` is correct
- [ ] Check the third-party privacy links in the Privacy Policy
- [ ] No existing article is labeled sponsored unless it really is
