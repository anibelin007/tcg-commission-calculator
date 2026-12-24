# Novice review of the calculator (pending)

Review of the four tabs from the point of view of a new partner who does not know RINGANA, done
on 2026-12-24 on `main` (after PR #28). **Nothing here is implemented yet.** The PO decided to deal
with it later, after the review of the prospect PDF (tab 4). Each item is a *Proposed improvement*;
the wording and names are the PO's decision. Text changes affect all seven locales (non-Spanish
texts stay drafts).

## Priority 1: what confuses most

1. **Unexplained jargon.** VC, VE, VE-1/2/3, meta, generación, pata, «Activo 🔄», fair score,
   «RINGANA only», liquidación and Beyond Target 10 are never explained. Worst: VE-1/2/3, which tab 1
   asks for without saying what they are. VC is defined as «ventas a clientes» but includes own
   orders. Proposal: a «?» next to each term with one plain sentence (e.g. «VE-1: the points of your
   team without your strongest leg»), plus a short glossary.
2. **«Ingeniería inversa» says nothing** to a non-engineer. Proposal: «¿Cuánto quiero ganar?»;
   possibly «Planificar mi mes» for tab 2.
3. **Tab 3 overwhelms.** Each of the three alternatives shows nine figures (VC/VE/VE-1/VE-2/VE-3
   final…), often all equal; points with decimals («8382,15»); badges «Mínimo exacto» / «Propuesta»
   and the button «Solo socias reales (1)» are unclear. Proposal: one action sentence per
   alternative (e.g. «Haz 1.643 puntos más tú (≈ 3.200 € en pedidos) → meta 3, 1.000 €»), VE details
   folded, points rounded up.
4. **Tab 4 mixes who «tú» is.** The partner simulates for someone else, but texts say «Sus puntos
   cuentan en tu VC», «Pedidos de tus clientas», «ya llegas a meta 1», meaning the prospect.
   Proposal: speak about «la futura socia» in prospect mode.
5. **Unhelpful VE error.** Tab 1 shows «Tus VE-1, VE-2 y VE-3 no cuadran…» but still shows the
   commission. Proposal: mark the field that fails («VE-2 no puede ser menor que tu VC: 420») and say
   the result may be wrong.

## Priority 2: redundancies and order

6. The estimate disclaimer appears twice per tab (notes and footer); the «Comisión aproximada: no
   sabemos en qué generación…» note is repeated in tabs 2 and 3. Proposal: legal disclaimer only in
   the footer; the rest in a «¿Cómo se calcula?» disclosure.
7. Tab 1 explains privacy twice and seems contradictory («no se guarda nada» / «se guarda en esta
   pestaña»). Proposal: one message.
8. Tab 2: the «Guardar mi planificación» checkbox comes first, before the plan exists (move it next
   to «Borrar planificación»); «Opción 1 / Opción 2» with ❌ does not say they are alternatives («Puedes
   llegar a la meta 3 de dos maneras»); too many figures in the result box (drop «173 % por encima del
   requisito principal»); «Socia ficticia» sounds fake («Socia que aún no ha entrado (prevista)»);
   «Llevo hasta hoy (opcional)» does not say what it is for.
9. Tab 4: «Añadir rápido» now shows about 120 photo tiles (catalogue from the knowledge base),
   duplicating the search box; keep about 8 common products. «Un mes cualquiera» → «Un mes normal (ya
   soy socia)».
10. Tab 1: five empty generation fields by default (start with two); generations 4–5 disappear from
    the result without explanation («Con meta 2 cobras hasta la 3.ª generación»); «Factor de
    conversión × 1,32» → «1 punto = 1,32 €».

## Priority 3: consistency

- «Office Online» (tab 1, three times) vs «Online Office» (starter set contents): choose one.
- «socios» («la lista de socios») vs «socias» elsewhere.
- «Mercado / País de facturación»: «País» would be enough.

## What already reads well

The «no llegas a la meta 1 (110 puntos de VC propios)» message, the chart with «Previsión», the
large «Comisión estimada», the structure of tab 4 and the PDF sheets.
