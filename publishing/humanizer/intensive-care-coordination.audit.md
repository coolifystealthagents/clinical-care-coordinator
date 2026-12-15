# Humanizer audit: Intensive Care Coordination

Policy: plain-language-humanizer-2026-12-08. Skill commit: a32f24407364c74c812b43c15926d638bee1e072.
Source before edit: publishing/humanizer/intensive-care-coordination.before.md (7320 bytes, saved from the working draft).

## Pass 1: humanize (tells removed)
- Split long multi-clause sentences into short one-idea sentences (average dropped from 10.78 to 8.78 words; no sentence over 25 words).
- Replaced nominalizations and formal wording with direct verbs and plain words: "defines" -> "says ... means", "medicine errors" -> "drug errors", "consultation" wording avoided, "primary care" kept only in the AHRQ FAQ claim, "providers" mostly "doctors"/"staff".
- Removed "Here is an illustrative example" style phrasing in favor of "Here is a made-up case" while still labeling the example as illustrative.
- Kept the required outline headings verbatim and kept the contact-us handoff link in Best Practices.
- Grouped body sentences into 2-3 sentence paragraphs for the owner paragraph gate.

## Pass 2: audit (specific findings fixed)
- Estimated Flesch-Kincaid grade was 7.06 before edits (above the 3.9 gate) because of long sentences and many multi-syllable words. Rewrite brings it to 3.63.
- FAQ answers had 4-5 sentences each, which would fail the dense-paragraph gate; each answer was tightened to 3 sentences without dropping any claim.
- Markdown bold in the final FAQ answer is preserved for semantic bold rendering; renderer must convert it to <strong> so no visible asterisks appear.
- No em dashes or en dashes are present.

## Pass 3: final_fix (facts preserved)
- Kept all source-backed claims: CMS Innovation Center definition and communication/repeat-test/medicine-error point; CMS housing, transportation, food needs; AHRQ care coordination aims (safety, effectiveness, efficiency rendered as safer, work better, waste less); AHRQ disjointed-systems and referral information-loss points; privacy/consent; shared record and Accountable Care Organizations points; AHRQ care management and measurement tools.
- The patient example remains explicitly labeled as made-up/illustrative; no invented statistics, offers, prices, quotes, or personal experience were added.
- All three reference URLs and the contact-us link target are unchanged. No frontmatter or link target was changed.
- Reviewed every heading in order: 15 headings, 0 unreviewed sections.

## Final precision pass (source alignment)
- Tightened AHRQ wording to "can make care safer" and "cut waste" to match the page's potential/effectiveness/safety/efficiency language.
- Replaced the unsupported "shared e-records are now the norm" generalization with a plain statement that shared records give teams one place to look, followed by the CMS electronic-record example.
- Changed the privacy/consent claim into practical clinic guidance to follow local privacy policy on handoffs.
- Changed "often has an admin role" to "may have an admin role" to match the FAQ wording.
- Re-ran Humanizer metrics and review_errors on the final Markdown; headings, links and source facts are unchanged.

## Final fix addendum
- Added one short paragraph in "What is Intensive Care Coordination?" using the sheet secondary phrases "patient management" and "healthcare support" in plain grade-3 wording. Metrics after this edit: {"words": 1128, "sentences": 128, "average_sentence_words": 8.81, "estimated_grade": 3.75, "long_sentences": 0}. Facts, links and headings unchanged; final_sha256 updated.
