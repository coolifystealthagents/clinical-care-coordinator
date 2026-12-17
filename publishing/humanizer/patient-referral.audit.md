# Humanizer audit: Patient Referral

Policy: plain-language-humanizer-2026-12-08. Skill commit: a32f24407364c74c812b43c15926d638bee1e072.
Source before edit: publishing/humanizer/patient-referral.before.md (saved from the working draft, 12239 bytes).
Reviewed source after edit: publishing/humanizer/patient-referral.md.

## Pass 1: humanize (tells removed)
- Rewrote the full 15-section draft in plain words for a grade 3 reader. Kept the exact H1, the six required sheet H2 headings, "Common questions", the five FAQ H3 headings, "Conclusion", and "References" in the same order.
- Split dense four- and five-sentence paragraphs at natural idea boundaries so every body paragraph has 2-3 short sentences. Split long compound sentences into one-idea sentences (average sentence length 8.0 words, zero sentences over 25 words).
- Removed repeated filler and replaced longer words with familiar terms: "specialist" became "expert" or "special doctor" where it kept the meaning clear, "appointment" became "visit", "information" became "facts", "transport" became "a ride", "interpreter" became "language help", "communication" appears only in the required secondary phrase "healthcare communication", and "management" appears only in the required secondary phrase "patient management".
- Removed the full HMO expansion and wrote "An HMO is a kind of health plan" instead. Removed "glossary" phrasing while keeping the HealthCare.gov definition and source. Kept straight quotes and no em or en dashes.

## Pass 2: audit (facts and claims checked)
- Checked the saved AHRQ excerpt (state/sheet-execution/2026-12-17/clinicalcarecoordinator.src-ahrq.txt): care coordination shares facts with the right people at the right time; patients may not know why they were referred or how to book; specialists may lack a clear reason or prior test results; primary care doctors may not hear what happened at the visit; referral staff face many processes and lost information. All of these remain in the article.
- Checked the HealthCare.gov referral definition in the saved source: a written order from your primary care doctor to see a specialist or get certain medical services, and some plans need this step. The article keeps this definition, the HMO referral and possible non-payment point, and the required link to https://clinicalcarecoordinator.com/services/patient-scheduling as normal inline text.
- Kept all six required referral types and the illustrative table label. Kept the sample medical referral letter table (required asset) and its warning to use the clinic's own approved form and secure systems and never put real patient data in a sample file.
- Checked the follow-up section: referral log fields (patient, date sent, expert, reason, plan referral number, status, owner, due date, next step), status labels, patient call, booking check, office confirmation, late-note follow-up, sharing results, closing the log, and weekly review all remain.
- Checked all challenge fixes: unclear reason, missing records, patient confusion, lost requests, no return note, plan denial risk, urgent requests, wrong contact details, language and access needs, and data safety. No prices, offers, statistics, quotes, or invented personal examples were added.
- Kept the 3 sources in References: AHRQ Care Coordination, CMS Care Coordination, and HealthCare.gov Referral Glossary. No dated sources heading or image credit block was added.

## Pass 3: final_fix
- Shortened remaining long sentences and split the four paragraphs that still exceeded three sentences into 2-sentence paragraphs. Restored the "Routine referral" table label after a typo check. Merged a stray one-sentence note into its neighboring 3-sentence paragraph so every body paragraph stays within 2-3 sentences.
- Reviewed every heading in order: 15 headings, 0 unreviewed sections.
- Final metrics from humanizer_gate.metrics: {"words": 1703, "sentences": 211, "average_sentence_words": 8.07, "estimated_grade": 3.38, "long_sentences": 0}.
- Kept all factual claims, source URLs, the internal service-handoff link, both tables, and the sample-letter asset. No facts dropped. The conclusion stays one 3-sentence paragraph so the shared template renders it as a single short paragraph.
