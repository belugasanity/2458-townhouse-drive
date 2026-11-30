# 2458 W Townhouse Drive

Single-property static website for MLS 2190226, Harvest Park in Mapleton, Utah.
No package manager or build step needed. All 20 seller-provided images are optimized to WebP and retain original credits. The site uses vanilla HTML, CSS and JS.

## Preview
From this directory: `python3 -m http.server 8000`, then open http://localhost:8000.

## GitHub Pages
Create a new repository named `2458-townhouse-drive` under `belugasanity`. Commit these files to its main branch, then in Settings > Pages choose Deploy from a branch, main, / (root). The intended address is https://belugasanity.github.io/2458-townhouse-drive/. Verify pricing and availability with Homie before publishing. Update the Open Graph image URL in index.html if the repository name or domain changes.

## Showing requests and analytics
All showing CTAs send visitors to the listing brokerage phone number and official MLS/Zillow listing. No unconnected form or personal information collection. The project includes optional `gtag` event hooks (virtual_tour, gallery_view, floor_plan_view, showing_cta_click, call_listing_brokerage, mls_listing, zillow_listing, directions, share_property). No GA4 or Meta tracking is enabled yet: add the appropriate measurement ID and privacy disclosures before enabling. No price change or ad campaign is created by this code.
