# Logistics — Case Study Interview

_Raw interview via `case-study-interview`, started 2026-08-29. Verbatim-first — draft copy comes later, gaps stay flagged rather than filled._

Scope confirmed: three connected chapters (same shape as the MSK case
study). Positioning context: Track A primary evidence per `positioning.md`
— arguably the single highest-stakes proof point for
operator-trust/regulated-systems positioning, given literal safety and
medical-cold-chain stakes.

## Q1: What was the problem, in the terms it was actually described to you at the time?

**Chapter 1 — The warehouse relocation.**
On arrival in-country, the existing logistics system took 1–2 months to
get resupply to sites. Presented a case to move the warehouse from one
country into another — moving it *into* a combat zone — to get the most
vulnerable, attack-prone locations resupplied within 1–2 weeks instead.
Moved in phases she tracked, most-essential to least-essential, splitting
personnel so all locations kept getting resupplied even while the move was
happening. Move completed a month ahead of schedule.

**Chapter 2 — The visibility system.**
After the move succeeded, sites gave feedback that they wanted to track
their own orders. Built an online (SharePoint) system making order status
visible to every site — what they'd ordered, what status it was at.
Created slideshow training materials explaining how to order and what each
status meant.

**Chapter 3 — Time-critical cold-chain coordination.**
Some required supplies (vaccines) had a hard 48-hour delivery window and
needed to be kept at a specific temperature. Tracked all missions,
submitted the critical paperwork required, and worked with her team to
ensure safety, since the delivery routes ran through dangerous areas.

## Scoping decision

Three chapters, same structure as MSK — confirmed after two rounds of
clarification (the vaccine/cold-chain thread was initially unclear whether
it was a detail inside Chapter 1 or its own chapter; confirmed as its own
chapter).

## Q2: What was your specific contribution, separate from the team?

**Chapter 1:** Built the case and the phase-by-phase tracking (data/
analytics behind "most-essential to least-essential" sequencing). Also did
physical labor during the move itself, alongside her team — not purely a
planning/data role.

**Chapter 2:** Personally built the databases and SharePoint components —
hands-on, not just directed.

**Chapter 3:** The paperwork/data person — tracked missions, submitted
critical paperwork, built the Excel/analytics. Also personally ran one
mission herself, specifically to relieve her team, who were burnt out from
back-to-back runs.

## Q3: Decision/trade-off made that someone else might have made differently

**Chapter 1:** Chose to move the warehouse *into* a combat zone — accepting
more risk to the location — to get the most vulnerable sites resupplied in
1–2 weeks instead of 1–2 months. The warehouse was sited next to her own
team specifically so they could oversee and own it directly, rather than
delegate oversight remotely.

**Chapter 2:** The prior default was long email chains with data buried in
lines of text. Chose a real-time online system everyone could access and
see status changes in, instead.

**Chapter 3:** Ran one mission herself instead of pushing an already
burnt-out team further.

## Q4: What would you do differently?

Nothing — no changes identified across any of the three chapters.

## Q5: Observable result + honest limitation/status

**Chapter 1:** 85% faster resupply — this figure belongs specifically to
the warehouse relocation, not the combined effort.

**Chapter 2:** 60% cost reduction — this figure belongs specifically to the
visibility system: real-time order status meant sites stopped
over-ordering or "going black" on supplies (running out), which is what
drove the cost reduction, not the relocation itself.

**Chapter 3:** No isolated percentage. The honest result: every deadline
was met, no one died, even under sporadic, last-minute cold-chain ordering
requirements — met by working proactively with local units to get what was
needed in time.

## Q6: AI disclosure

**Confirmed: no.** No AI involved at all — consistent with the MSK
timeframe; this predates AI tooling in her practice.

## Draft-readiness

All six questions answered across all three chapters. The 85%/60% figures
are now precisely attributed to specific chapters, not a combined,
ambiguous claim the way the resume bullet reads. Ready to draft.

## Draft brief

_Built only from the answers above. TODO marks anything still missing._

**Three connected chapters in Iraq, medical resupply for 5,000+ soldiers
across 7 aid stations in 3 countries:** diagnose the real constraint, make
a structural change, then keep adapting to what the mission actually
demanded next.

### Chapter 1 — Moving the warehouse into harm's way

**What:** Resupply took 1–2 months under the existing system — too slow
for the most vulnerable, attack-prone locations.

**Contribution:** Built the case for relocating the warehouse, planned and
tracked the move in phases (most-essential to least-essential), split
personnel so every location kept getting resupplied during the move
itself, and worked the physical labor of the move alongside her team.

**Decision:** Moved the warehouse into a combat zone — accepting more risk
to the location — and sited it next to her own team so they could oversee
and own it directly.

**Result:** 85% faster resupply. Move completed a month ahead of schedule.

### Chapter 2 — Making status visible

**What:** After the move, sites wanted to track their own orders. The
prior default was long email chains with data buried in lines of text.

**Contribution:** Personally built the databases and SharePoint components
making order status visible in real time, plus slideshow training
materials on how to order and what each status meant.

**Decision:** Real-time online visibility instead of email-chain reporting.

**Result:** 60% cost reduction — driven specifically by sites no longer
over-ordering or running out of supplies ("going black"), now that they
could see real status instead of guessing.

### Chapter 3 — Cold-chain under pressure

**What:** Some required supplies (vaccines) carried a hard 48-hour delivery
window and strict temperature requirements, with sporadic, last-minute
ordering.

**Contribution:** Tracked all missions, submitted the critical paperwork,
built the supporting Excel/analytics, and worked with her team on safety
for routes through dangerous areas. Personally ran one mission herself to
relieve a team that was burnt out from back-to-back runs.

**Decision:** Ran the mission herself rather than push an already
exhausted team further.

**Result:** Every deadline met. No one died. Met by working proactively
with local units, even under sporadic, last-minute requirements.

### Retrospective

Nothing she'd change.

### Open items before this counts as finished
- TODO: paraphrase-back check not yet run
- TODO: `anti-ai-audit` not yet run on this draft
- TODO: headline/positioning language for this case study not yet written
  against `positioning.md`

---

## Follow-up interview — 2026-09-27

Purpose: a scored critic panel found the live site crediting the 60% to a
mechanism this file does not describe. Raw answers below.

### F1: What earned the 60% — forecasting or order-status visibility?

**Asked because:** `FlagshipLogistics.tsx:54` said "Built weekly and
monthly forecasting; the service record reports 60% lower spending", and
Home said "AFTER · WEEKLY + MONTHLY DEMAND → 60% less spend". But Q5
Chapter 2 in this file is specific about the causal chain: "real-time order
status meant sites stopped over-ordering or going black on supplies, which
is what drove the cost reduction". "Forecasting" appeared nowhere in the
original interview, and entered the code in `a10ac50` (2026-08-22), a week
before an interview.

**Answer: order-status visibility earned the 60%** — matching this file.

**Amendment, volunteered immediately after:** "btw i also built
forecasting." So forecasting is real work, not an invention. The site's
error was welding the two into one sentence, which made forecasting appear
to earn the saving.

**Applied:** the 60% is credited to shared real-time order status. Both the
case-study line and the Home line change.

**Not captured:** what the forecasting actually was — its scope, who used
it, whether it shipped, and whether any result attaches to it.
**TODO: interview the forecasting work on its own.** Until then it stays
out of public copy rather than being described from inference. It is
recorded here so it is not lost, and so nobody later assumes its absence
from the site means it did not happen.

### F2: Pentagon reporting — Iraq or 2020 COVID?

**Asked because:** the résumé attaches Pentagon reporting to the Iraq
bullet (5,000+ soldiers, $2M — this case study); the About page attaches it
to New Jersey National Guard COVID-19 response in 2020.

**Answer: two separate deployments, both true.** Pentagon reporting
happened in both. Not a contradiction. Recorded so future audits stop
flagging it.

## Claim audit — 2026-10-13 (answers from Hillary)

- **$2M:** the relocated warehouse held essentially all of the $2M in
  supplies, so "$2M in supplies" and "$2M move" are both true.
- **Seven aid stations each used different request/reporting formats**
  before the shared protocol — confirmed.
- **Rank:** Captain (Army rank dates from 2019).

## 2026-10-14 review — applied

Item 17 of Hillary's 2026-10-14 review, applied on the `copy-review` branch.
Each of the three move cards gained one sentence, sourced only from this file:

- Move 01: the phased move, most essential first, with personnel split so
  no aid station went unsupplied (Q1/Q2 Chapter 1).
- Move 02: training each site on how to order and what each order status
  meant (Q1/Draft brief Chapter 2).
- Move 03: "going black" as the failure the shared order status was built
  against. This file defines it as running out of supplies (Q5 Chapter 2),
  so the copy says that. The review brief glossed it as "losing contact";
  that reading is not in this file and was not used. **Confirmed by Hillary
  2026-10-14: "going black" means running out of supplies.**

Hero contribution line: "Plan the move · build shared tracking · train the
handoffs" → "Plan the move · one request protocol · shared order status".

## 2026-10-15 decision — lead with the range, not the 85%

Hillary's call 1 of her 2026-10-15 review. The service record supports
"1–2 months to 1–2 weeks"; the 85% is a summary of that range. The site now
leads with the range:

- Logistics H1: "Resupply went from months to weeks." (ES: "El
  reabastecimiento pasó de meses a semanas.")
- Hero sub states "from 1–2 months to 1–2 weeks"; the 85% moves to one small
  attributed line in the hero evidence: "85% faster in my service record
  (owner-reported)".
- One phrasing site-wide for the row/ledger title: "Medical resupply went
  from months to weeks" (Home work row, About ledger, recruiter panel,
  Spanish next-project links).
- Home proof tile big value: "1–2 mo → 1–2 wk".
- The résumé passages in the Ask knowledge base still quote the résumé's own
  "Cut medical resupply time by 85%" line verbatim; they are quotes of the
  résumé, not site copy.

---

## Storytelling interview — 2026-11-10 (Better Stories fixes; human moment near the top)

Raw answers, verbatim first. Nothing below is site copy; it needs her approval.

**Q (the mission she ran herself):** What do you remember: where you were, what you
were carrying, what you were thinking in the moment?

**A (verbatim):** "I was carrying life saving vaccines across countries to a more
austere enviornment, more dangerous"

**Captured:** she personally carried vaccines across countries to a more austere,
more dangerous environment. Her words: "life saving".
- Consistent with the existing notes (Chapter 3: vaccines with a hard 48-hour window
  and temperature requirement, routes through dangerous areas; she ran one mission to
  relieve her burnt-out team).
- Keep sites, countries and routes out of the copy: the site's own rule for this case
  is generic, with no names, places, routes or unit positions.
- TODO: no sensory or small detail captured (what it felt like, what she checked, what
  she was thinking). "Life saving" is her framing; do not add a quantity of doses or
  people served.

**Q (what she checked before leaving; what would go wrong if late or if the temperature slipped):**

**A (verbatim):** "if the temperature slipped it would make the vaccines less
effective and might have life endangering effects, slightly late is fine but i had
to make it by 48 hrs for the second vaccine"

**Captured:**
- If the temperature slipped: the vaccines would be less effective and might have
  life-endangering effects (her words).
- Slightly late was acceptable; the hard limit was 48 hours, for "the second vaccine".
- TODO: "the second vaccine" is ambiguous (a second dose of the same vaccine, a second
  product, or the second leg of the run). Confirm before any copy uses it.
- TODO: the clinical claim ("life endangering effects") is her statement. Keep it as
  hers and hedged ("might"); do not strengthen it, and do not add a medical
  explanation she did not give.

### Material so far for the Logistics human line (not copy)
She personally carried life-saving vaccines across countries to a more austere, more
dangerous environment; a temperature slip would make them less effective and might
endanger lives; slightly late was fine, but the second vaccine had to arrive within
48 hours.

**Follow-up (what "the second vaccine" meant):**

**A (verbatim):** "the second part of the rabies vaccine that requires several doses
within certain time periods"

**Captured (resolves the earlier TODO):** "the second vaccine" was the second part of
the rabies vaccine series, which requires several doses within certain time periods.
Her 48-hour limit applied to getting that second part there.
- TODO: confirm she is comfortable naming rabies on the site. The case currently says
  "vaccines" generically, and avoids names, places, routes and unit positions.
- TODO: no dose schedule or medical detail was given; add none. Say "second part of a
  multi-dose series" if the specific name stays out.

**Statement (2026-11-10, after the flags above), verbatim:** "Logistics, I was the medical
officer in charge of distributing the rabbies vaccines and supplying 3 countires, what is
the issue"

**Captured:**
- She was the medical officer in charge of distributing the rabies vaccines and
  supplying three countries.
- She is comfortable naming rabies (she named it herself). The flag was a check, not a
  block: the case's rule is no site names, countries, routes or unit positions. The live
  page already says "three countries" (a count, not names), which is consistent.
- TODO: wording of her role in this chapter. Older notes (Chapter 3) describe her as the
  paperwork/data person who tracked missions and also ran one mission herself; this says
  "medical officer in charge of distributing". Confirm which wording is accurate for this
  chapter before copy uses "in charge".

**Follow-up (role wording), verbatim:** "Medical logistics officer is the same thing as
what i said"

**Captured (resolves the earlier TODO):** "Medical logistics officer" and "medical officer
in charge of distributing the rabies vaccines and supplying 3 countries" describe the same
role. The page's existing "Medical logistics officer" is accurate; "in charge of
distributing" is hers to use for this chapter.
- Still keep: no country, site or route names; no dose schedule or medical explanation.

## Bar-story interview — 2026-11-16 (Lex's five steps; her words only)

Purpose: same as MSK's 2026-11-13 round. What it was, the problem for the people served, why it mattered, her role, what happened. Verbatim first; nothing here is site copy until she approves.

**Q1 (bar version):** "So what was your logistics project?" Two or three sentences, out loud.
**A (verbatim):** "my deployment to iraq was really moving because i felt like i had a direct purpose supporting 3 different countries with medical supplies"

**Captured:**
- She tells it as a deployment to Iraq, not as a project.
- It was "really moving" to her because she felt she had "a direct purpose".
- What she did: supported three different countries with medical supplies.
- Consistent with earlier notes (three countries, medical resupply). Nothing new contradicts the file.
- NEW: the emotional frame ("really moving", "direct purpose") is the first time she has given one for the whole deployment. Keep her words; do not inflate it.
- Gaps still open: who the supplies were for and what was going wrong for them before; why it mattered; her role in one line; what happened.

**Q2:** Who were the supplies for, and what was going wrong for them when you got there?
**A (verbatim):** "I was supporting 5,000 soldiers with medical equipment/expendable supplies"

**Captured:**
- Who: 5,000 soldiers.
- What she supplied: medical equipment and expendable supplies (her split, keep both).
- Number note: earlier notes and the draft say "5,000+". Today she says "5,000". Same order, no conflict; use whichever she approves, do not add the plus sign on her behalf.
- Not answered yet: what was going wrong for them before. Asked again as Q2b.

**Q2b:** When you arrived, what was going wrong for those soldiers or their medics?
**A (verbatim):** "yeah plus is fine, I was in charge of the resupply for 6 different satelite aid stations, making sure we had enough if they ran out"

**Captured:**
- APPROVED: "5,000+" soldiers.
- Her role: in charge of resupply for six satellite aid stations, making sure there was enough if they ran out.
- NEW word: "satellite" aid stations.

**Conflict to settle, do not smooth over:**
- Today: SIX satellite aid stations. The site (`FlagshipLogistics.tsx:104`, `:130`) and notes (lines 107, 218) say SEVEN aid stations.
- Possible reading (unconfirmed): six satellites plus one main station = seven. Do not assume; ask.
- Still not answered: what was going wrong before she arrived.

**Q2c:** Six, seven, or six satellites plus a main station?
**A (verbatim):** "yes 6 plus main station make 7"

**Captured (resolves the conflict):** six satellite aid stations plus the main station = seven. The site's "seven aid stations" stays accurate. If copy ever says what she was "in charge of resupply for", use her split: six satellites, plus the main station.

---

## Decision-story interview — 2026-11-30 (lens: "show how you think"; who approved the move)

Raw answers, verbatim first. Nothing below is site copy; it needs her approval.

**Q3 (who had to approve moving the warehouse into the combat zone; did anyone object?):**

**A (verbatim):** "My direct boss and my boss'es boss, they objected at first but then once i presented my full plan, it was approved"

**Captured:**
- Approvers: her direct boss and her boss's boss (two levels up).
- They objected at first.
- After she presented her full plan, it was approved.
- TODO: what the objection was (the risk of the location?), and which part of the plan changed their minds. Do not assume it was the risk.
- Pending (awaiting her OK): the 2026-11-30 content-writer draft adds the combat-zone trade-off to move 01.

**Q3b (what was the objection; what in the plan changed their minds?):**

**A (verbatim):** "they needed more of the details to flush out for logistics and i gave them the numbers to showcase in my full presentation"

**Captured:**
- The objection: not enough detail. They needed the logistics fleshed out. Copy must NOT call it a risk objection, because she never said that.
- What changed their minds: she gave them the numbers in a full presentation.
- TODO (optional): which numbers? For example, the projected time from 1–2 months to 1–2 weeks, the cost, or the supply volume. Do not assume. If she doesn't say, copy says "the numbers" with no figures.

**Q6 (the time she delivered the vaccines herself; why her and not the team?):**

**A (verbatim):** "I took a trip to deliver the vaccines when my team was burned out"

**Captured:** CONFIRMED, and it matches the 2026-08-29 Q3 Chapter 3 note ("Ran one mission herself instead of pushing an already burnt-out team further") and the 2026-11-10 vaccine answers above. The why is the burnt-out team. Copy can now join "Once, I delivered them myself." to the reason.
