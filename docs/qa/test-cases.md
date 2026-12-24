# Test cases — phase 1

Implemented as table-driven tests in `src/domain/commission/commission.test.ts`. Two kinds:

- **Guideline cases (TC-xx)**: inputs and expected results printed in the guidelines.
- **Derived cases (S-xx)**: synthetic inputs whose expected results follow from verified rules
  (cited). They test boundaries; they are not official RINGANA results.

All amounts EU standard market (factor 1.32, EUR) unless stated. Rounding per BR-17
(provisional: final amount to cents, half up). Synthetic data only.

## Guideline cases

| ID | Inputs | Level | Points | Expected | Source |
|---|---|---|---|---|---|
| TC-01 | CT 1,000; no team | 3 (CT ≥ 825) | 390 | **514.80 €** · MX: 10,140 MXN | EU-ES p. 14; MX p. 13–14 |
| TC-02 | CT 1,000. Team 1: A (gen 1) 700 → C (gen 2) 1,000. Team 2: B (gen 1) 900 → D (gen 2) 600, E (gen 2) 300 | 3 (CT ≥ 330, TT-1 2,700 ≥ 1,600) | 689 | **909.48 €** · MX: 17,914 MXN · USA: $ 1,102.40 | EU-ES p. 9–10, 15; MX p. 15–16; USA p. 15–16 |
| TC-04 | TC-01 and TC-02 in Peru, Colombia and Argentina | 3 | 390 / 689 | PE 2,028 / 3,582.8 PEN · CO 2,433,600 / 4,299,360 COP · AR 861,900 / 1,522,690 ARS | PER, COL, ARG p. 13–16 (PER p. 14 prints 2,208: erratum, Q-21) |
| TC-03 | Same team as TC-02 | — | — | TT = 4,500; TT-1 = 2,700 | EU-ES p. 9–10 |

**TC-02 and the strongest-team limit (Q-01).** Team 2 (TT 1,800) is above the level 3 limit
(1,500). With the default (limit not applied, D-005) the result is the guideline's 909.48 €,
with a note. Under the alternative reading BR-12a/b its commission (153 points) becomes
153 × 1,500 / 1,800 = 127.5, total 663.5 points = 875.82 €. The tests cover the three
strategies; none may be «fixed» to match another.

## Derived cases (boundaries)

| ID | Inputs | Level | Points | Expected | Rules |
|---|---|---|---|---|---|
| S-00 | CT 109; no team | none | 0 | 0 € (no commission) | BR-07, BR-09 |
| S-01 | CT 110; no team | 1 | 20.90 | 27.59 € · voucher reminder | BR-07, BR-10, BR-16 |
| S-02 | CT 384; no team | 1 | 72.96 | 96.31 € | BR-07, BR-10 |
| S-03 | CT 385; no team | 2 | 111.65 | 147.38 € | BR-07, BR-10 |
| S-04 | CT 824; no team | 2 | 238.96 | 315.43 € | BR-07, BR-10 |
| S-05 | CT 825; no team | 3 | 321.75 | 424.71 € | BR-07, BR-10 |
| S-06 | CT 220; one direct partner with 780 (TT 1,000) | 2 (CT ≥ 220, TT ≥ 1,000) | 126.20 | 166.58 € | BR-05, BR-07, BR-11 |
| S-07 | CT 400; one direct partner with 10,000 (TT 10,400; TT-1 400) | 2 | 916 | **1,209.12 €** by default (limit not applied, D-005) | BR-07, BR-12 — 258.72 € under BR-12a/b (800 × 1,000 / 10,000 = 80 points); 1,209.12 € also under Q-01 option (c) |
| S-08 | Payout threshold, EUR | — | — | 65.00 € → voucher; 65.01 € → transfer | BR-16 («superiores a 65 €») |

## Reverse-engineering scenarios (D-021)

Synthetic partner E: CT 600, generations 900 / 700, legs with VE 1,000 and 600 → level 2,
361.68 €. Expected values derived by hand from the verified rules; tests in
`src/domain/scenarios/`.

| ID | Case | Expected |
|---|---|---|
| R-01 | Reach 529.32 € (entering level 3, TT-1 ≥ 1,600) with team points only | levelling 400 (all to the weak leg) · equal 800 · proportional 1,066.66 |
| R-02 | Target 600 €, «Solo yo» | +225 CT → level 3, 602.91 € (exact minimum) |
| R-03 | Target 600 €, «Mayor aportación del equipo» | 0 CT + 1,069.28 team points (334.64 / 734.64) → 600.00 € (599.996 rounded, BR-17) |
| R-04 | Target 600 €, «Mi equipo y yo» | +112.50 CT + 520.84 team points (60.42 / 460.42) → 600.00 € |
| R-05 | Manual own +100, target 600 € | 581.78 team points, levelled |
| R-06 | +600 to the weak leg | legs 1,000 / 1,200: the weak leg becomes the strongest; TT-1 = 1,600 → level 3 |
| R-07 | No legs / own CT below level 1 | team scenarios infeasible (`noLegs` / `ownBelowLevel1`) |

Property tests (seeded random partners in ES, MX, US, PL): the commission never decreases when
own or leg points grow; every returned scenario reaches the target when recomputed with the
engine; the two team scenarios never dominate each other.

## Planner and tab 3 (D-022)

Synthetic plan P: own CT 600, legs expected at 1,000 and 600. Tests in `src/domain/planning/`
and `src/features/target/`.

| ID | Case | Expected |
|---|---|---|
| P-01 | Target level 5 | VE-2 = 600 (own only: two legs are the two strongest) → missing 3,400; own CT needed 4,000 |
| P-02 | Target level 3 | missing VE-1 400 or CT 225; own CT needed 825; estimated 593.67 € (legs in generation 1) |
| P-03 | Legs 2,000 / 2,000 / 1,000, target 5 | own CT needed 3,000 (VE-2 = own + 1,000) |
| P-04 | Pace: forecast 1,000, made 400, 14 days left | 600 missing, 42.86 a day |
| P-06 | Plan with 1 / 2 fictitious partners (D-024, team statistic of 10 CN each) | 10 / 20 CN; join the month before the goal month |
| P-07 | Planned month December 2026 / January 2027 (D-025, BR-23) | latest joining month November 2026 / December 2026; planning the current month with a fictitious partner → too late |
| P-05 | Tab 3: willing 600, legs 1,000 / 600 (generations 900 / 700), target 600 € | not enough (361.68 €, 238.32 € short); +225 own CT; or +1,069.28 from the legs; partners at 800 on average: 2 more (656.04 €) |

## Order simulator (D-027)

Spain, catalogue from ringana-knowledge-base S-21 (D-036), Founder Bonus Sets S-18. Tests in `src/domain/orders/`.

| ID | Case | Expected |
|---|---|---|
| O-01 | Founder medium (139.2) + 5 × «4 pasos» (BP2-BGL, 75.70) + 5 × CAPS move (23.90) | customers 995 € / 498 points; CT 637.2 → level 2 → 243.92 € (637.2 × 29 % × 1.32); Fast Track month 1: 100 € |
| O-02 | Same orders without Founder Bonus Set | CT 498 → level 2 → 190.63 € |
| O-03 | O-02 + two active partners at level 1 (110 each, generation 1) | 498 × 29 % + 220 × 8 % = 162.02 points → 213.87 € |
| O-04 | Fast Track month 1 | level 1 → 0 €; level 2 → 100 €; level 3, 0 partners → 100 €; level 3, 1 partner → 200 €; no level → out |
| O-05 | Starting cost of O-01 (D-028) | investment 34 + 273.40 = 307.40 €; earnings 243.92 + 100 = 343.92 € → exceeds the investment by 36.52 € |
| O-06 | Founder medium alone (D-028) | 139.2 points → level 1 → 139.2 × 19 % × 1.32 = 34.91 €; no Fast Track; final cost 307.40 − 34.91 = 272.49 € |

## Fast Track plan (PF-10, D-030)

Derived from BR-07 (EU-ES p. 5–6) and BR-24 (EU-ES p. 17–22). Tests in `src/domain/orders/fast-track-plan.test.ts`.

| ID | Case | Expected |
|---|---|---|
| FTP-01 | 4-month plan, partners at 110, example CT 637.2 | levels 3/3/3/4; required CT 825 / 825 / 825 / 2,870 (level 4: CT 440 and TT-1 3,200 = CT + 3 × 110); month 1 uses CT 637.2 → level 2, 187.8 points missing, bonus 100 €; then 200 / 200 / 2,000 €; month 2 commission 447.94 € |
| FTP-02 | Same with example CT 1,316.2 | month 1 reaches level 3: nothing missing, bonus 200 € |
| FTP-03 | Partners at 825 | required CT 825 (1 leg: TT-1 = own only) / 775 (330 path, TT-1 = CT + 825 ≥ 1,600) / 330 (TT-1 = CT + 1,650) / 725 (level 4: 440 and TT-1 = CT + 2,475 ≥ 3,200) |
| FTP-04 | Length 2; length 8; length 1 | 2 months: level 3 (200 €) then level 4 (2,000 €); lengths are clamped to 2–4 |
| FTP-05 | Simulation sheet with a 4-month plan | scenario «plan de 4 meses con una socia nueva cada mes»; «qué hacer» table («Conseguir 2870 puntos (≈ … € en pedidos)», «dar de alta a la socia 2»); result «En la 4.ª liquidación (abr 27) se conseguiría …»; no month 8 |

## First page of the simulation PDF (D-033)

Derived from BR-07, BR-10, BR-24 and the starter sets of S-18. Tests in `src/domain/orders/starter-comparison.test.ts` and `src/features/orders/StartSheet.test.tsx`.

| ID | Case | Expected |
|---|---|---|
| SC-01 | 4 × «los 4 pasos» (302.8 points), Founder medium (139.2), no partners | Basic: CT 302.8, level 1, 75.94 €. Business Booster: investment 307.40 €, CT 442, level 2, 169.20 € + Fast Track 100 € = 269.20 € |
| SC-02 | 2 × «los 4 pasos» (151.4), one partner at 110, no Founder | both 49.59 € (level 1; 110 × 8 % × 1.32 = 11.62); no bonus; Business Booster investment 34 € |
| SC-03 | Page 1 with SC-01, Business Booster chosen | contents of both options, payment date, «ene 27 – ago 27», difference 193.26 €, example «4 × 2000,00 € = 8000,00 €», neutral tone |
| SC-04 | Page 1, Basic chosen, below level 2 | «Sin Fast Track con el alta Basic»; month 1 does not reach level 2 |
| SC-05 | Page 1 with two promo gifts (eye serum ×2) | promo strip and row with the catalogue value (2 × price, no points); ROI note; no promo row without gifts |

## Cross-plan and cross-locale checks

- Same inputs ⇒ same level and points in every UI language; only the formatting changes.
- Same inputs and plan `eu` ⇒ points identical in every EU market; only the factor and currency
  change.
- Plan `usa`: a partner with CT 300 + PT 200 (DT 500) and TT-1 3,500 reaches level 3, **not**
  level 4, because level 4 requires CT ≥ 330 (BR-18).
