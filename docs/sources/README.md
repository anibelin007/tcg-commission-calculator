# Sources

The calculator reproduces RINGANA's official commission rules. **The commission guidelines
are the source of truth** (decision D-001). The team's Google Sheet calculator is *not* a
reference; it was only used to understand what the product owner wants to build.

The source PDFs are RINGANA documents provided by the product owner. **They are not stored in
this repository** (decision D-011): only the extracted rules, with the document, version and
printed page they come from.

## Evidence classification

Every functional statement in this project is tagged with one of:

| Tag | Meaning |
|---|---|
| **Verified rule** | Stated in a source below, with a precise citation (document, version, printed page). |
| **Observed behaviour** | Seen in a real commission settlement (Billing Document, Personal Report). |
| **Inference** | Deduced from the sources but not stated in them. |
| **Pending verification** | Not yet confirmed: source missing, ambiguous or contradictory. |
| **Provisional decision** | A product-owner decision taken to keep moving while a rule is pending verification. Must be revisited when the evidence arrives. |
| **Proposed improvement** | A feature or behaviour that is not a RINGANA rule. Never applied without explicit approval. |

Citations use the short IDs below, e.g. *EU-ES p. 13* = printed page 13 of S-01.

## Inventory

| ID | Source | Version / date | Language(s) | Status |
|---|---|---|---|---|
| S-01 | RINGANA commission guidelines — EU (ES) | RCG 3.4, 06/2026 | es | Available (PO upload). **Reference text** for EU rules. |
| S-02 | RINGANA commission guidelines — EU (other languages) | RCG 2.5, 06/2026 | en, de, cs, sk, pl, hu, pt, nl, it | Available (PO upload). Same rules and figures as S-01 (cross-checked, see below). |
| S-03 | RINGANA commission guidelines — Mexico | RCG 2.4, 06/2026 | es (MX) | Available (PO upload). Same target plan as EU; own points factor, currency and payout threshold. |
| S-04 | RINGANA commission guidelines — USA | RCG 1.0, 10/2026 | en | Available (PO upload). **Different plan** (Direct Turnover; other qualification minima). |
| S-15 | RINGANA commission guidelines — Peru | RCG 1.1, 06/2026 | es | Available (PO upload, 2026-11-17). Same target plan as EU/MX; factor 5.2 PEN; tax-specific settlement (SUNAT). Erratum on p. 14 (Q-21). |
| S-16 | RINGANA commission guidelines — Colombia | RCG 2.4, 06/2026 | es | Available (PO upload, 2026-11-17). Same target plan; factor 6,240 COP; tax-specific settlement. |
| S-17 | RINGANA commission guidelines — Argentina | RCG 1.0, 09/2026 | es | Available (PO upload, 2026-11-17). Same target plan; factor 2,210 ARS (valid from June 2026); payment depends on the AFIP tax category. |
| S-05 | RINGANA GC Rules (Governance & Communication Rules) | V2.4, 06/2026 | es | Available (PO upload). Affects commission (fair score, «RINGANA only») and what the tool may say (earnings claims, brand). |
| S-06 | RINGANA GC Rules — Turkey | V1.2, 06/2026 | tr, en | Available (PO upload). Not yet analysed; no Turkish commission guideline available (Q-09). |
| S-07 | RINGANA points table (ES) | Created 15.11.2026 (PO upload, 2026-11) | es | **Superseded by S-21** (D-036). Was transcribed into `src/domain/orders/catalog-es.ts` for tab 4 (D-027). |
| S-18 | Team slides «Cómo arrancar mi negocio» (Starter set Basic 0 €, Business Booster 34 €) and «Founder Bonus 30 % en el momento del alta» (six Founder Bonus Sets with price and points) | Shared by the PO, 2026-12-14 | es | Screenshots in the conversation, **not stored** (product images, BR-22). Prices and points transcribed into `src/domain/orders/starter-sets.ts`; the contents of both starter sets (slide resent 2026-12-17) as `STARTER_SET_CONTENTS` (D-033). The asterisk after «RINGANA fresh take off» in the Basic set has no visible footnote and is not reproduced. |
| S-19 | Team handout «Inversión inicial» / objectives meta 2–4 (4-page PDF made by team colleagues: Founder Bonus Set cost vs. commission, CT = own consumption + customer sales, commission table, Fast Track table, team diagram) | Shared by the PO, 2026-12-14 | es | **Not stored** (real names, product images, older prices). Used only as layout inspiration for the PDF sheets (D-028); its figures match the engine. |
| S-20 | RINGANA product photos (28 PNG/WebP, transparent background) | Shared by the PO, 2026-12-14 | — | **Superseded by S-21** (D-036); the originals are not stored. |
| S-21 | `ringana-knowledge-base` (private repository of the PO): `catalog/partner/points.json` (price and points per SKU, market ES, read from the RINGANA shop) and the product records and photos | Synced from commit recorded in `KNOWLEDGE_BASE_COMMIT` (`src/domain/orders/catalog-es.data.ts`) | es | Source of the products, prices, points and photos of tab 4 (D-036), copied as they are. Points are partner information there (`access_level: restricted`); the PO decided to keep the calculator public for now. Never edit the generated files by hand. |
| S-22 | Team guide «Los 3 círculos» (4-page PDF, The Crazy Greens, Green Building of 21 December 2026) | Shared by the PO, 2026-12-24 | es | **Not stored.** Used only as the style reference of the PDF sheets (D-038): palette, type, tables, callouts, step numbers and footer. |
| S-08 | «Guidelines for Websites related to RINGANA» | — | — | **Missing.** Referenced by S-05 as mandatory for partner websites (Q-08). |
| S-09 | Real Billing Document with a strongest team above the limit | — | — | **Missing.** Requested by the PO from a fellow partner (Q-01). |
| S-10 | RINGANA Online Office data services (current points) | — | — | **Missing.** PO to list the available services (Q-03). |
| S-12 | RINGANA countries service response (country, ISO code, currency, partner registration) | Snapshot 2026-11-16 | — | Provided by the PO. Mapped to plans and factors in [`ringana-countries.md`](ringana-countries.md). Endpoint not recorded. |
| S-13 | RINGANA Online Office screens: «Estadísticas → Estructura de equipo» (generation, number of partners, points) and the direct-partners list (level, CT, own consumption, TT, TT-1, TT-2, TT-3) | Seen 2026-11-17 | es | Screenshots shared by the PO in the conversation; **not stored** (they contain real names). Used to shape the form (Q-12). |
| S-14 | RINGANA Online Office services `/teams/generations` and `/teams/revenue` (response shape) | Seen 2026-11-17 | — | Sample responses shared by the PO in the conversation; **not stored** (real names and partner numbers). Field mapping only; see Q-18. |
| S-11 | Team Google Sheet «Calculadora de comisión TCG» | Read 2026-11-15 | es | Read-only. **Not a reference** (D-001). Its known defects are listed below only to explain why. |

## Cross-language check of the EU guidelines (S-01 vs S-02)

All numbers of the English edition were compared with the es, de, cs, pl, hu, pt, nl and it
editions (sk extracted, comparison pending). The target plan, qualification minima, limits,
points factors and Fast Track amounts are identical. Differences found:

| Where | Finding | Impact |
|---|---|---|
| BT10 promotion table (p. 29), NPV-5 (3Gen) for *Team Focus* | **ES says 10,000 points**; en, pt, it, pl say **7,000** (= 10,000 − 30 %). | ES erratum. Out of scope until phase 3 (Q-10). |
| BT10 promotion table, struck-through original values | it and pt show different struck-through values. | Typos in crossed-out values; effective values agree. |
| Payout section (p. 34) | The en edition adds: «small commission limit in Mexico is MXN 1,700 or € 89». | Consistent with S-03. |

## Why the team Google Sheet is not a reference (S-11)

Recorded so the differences are not mistaken for regressions:

- It does not determine the target level; the user picks the column. Only levels 1–2 check
  the 110-point minimum; levels 3–10 check no qualification criterion.
- The limit for the strongest team is applied to the **generation** with the most points, not
  to the strongest **team** (EU-ES p. 11).
- Level 5: generation 6 (1 %) has a rate but no input or formula and is not summed.
- Levels 6–7: the `MAX` range shifts row by row, so several generations can be capped.
- It mentions «VE-3 − VC ≥ 10,000 for levels 8–10», which is not in S-01. The closest current
  rule is in S-05 (VE − VE-1 < 7,000 ⇒ commission limited to level 7, only for partners who
  promote other brands); see BR-19.
