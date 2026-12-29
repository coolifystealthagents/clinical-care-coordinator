# Humanizer audit: Physician Referral Form - nckl

Policy: plain-language-humanizer-2026-12-08. Skill commit: a32f24407364c74c812b43c15926d638bee1e072.
Source before edit: publishing/humanizer/referral-form-for-patient.before.md (saved byte-for-byte from the working draft, 7030 bytes; SHA256 9d87d54ec9da2c4d654709e8443ea2e83b30e4ddfa49b56dc9cd3dbd05c857b5).
Reviewed source after edit: publishing/humanizer/referral-form-for-patient.md (7239 bytes; SHA256 e90548fb7464a03ee88f93b8a0be5c49966f43fa90773eddf1c07bec96e278e9).

## Pass 1: humanize (tells removed)
- Read the full 14-heading draft and rewrote every section in plain words for a grade 3 reader. Kept the exact H1, the six required sheet H2 headings in order, the sample-form bold label, "Common questions", the four FAQ H3 headings, "Conclusion", and "References".
- Replaced formal or fuzzy wording with familiar words: "advises a set way to track each form" became "advises a clear way to track each form"; "The sample below is a draft form for teaching" became "This sample form is a draft for teaching"; "private health facts" became "private health information"; "a prior OK from the plan" became "prior approval from the plan"; "send a form straight to other doctors" became "send a form straight to another doctor"; "Last, check the process now and then." became "Check the process now and then."; "plan cover" became "the patient's plan".
- Converted the five-part bulleted list in "Key Components of an Effective Referral Form" into a two-column Markdown table (Part | What to include) so the site renders a real table. One prose paragraph was split into two sentences at its natural boundary; all body paragraphs remain 2 to 3 sentences.
- Checked the Humanizer tells: no em dashes, en dashes, or double-hyphen dashes in prose; no "not X but Y" contrasts; no staged openers; no one-line closers; no sales language; no bold-labeled lists; no curly quotes; no chatbot residue. Kept the secondary terms "referral forms", "physician communication", and "patient transfer" in natural sentences.

## Pass 2: audit
- Original article: 7030 bytes, 1,242 raw words.
- Edited article: 7239 bytes, 1,289 raw words including headings and table cells; 1089 prose words in 110 sentences; average sentence length 9.9 words; estimated Flesch-Kincaid grade 3.78; 0 sentences over 25 words. These meet the <=12 word average, <=25 word maximum, and <=3.9 grade limits.
- Facts preserved: the AHRQ Tool 21 points (detailed referral with reason, history, medicines, and test results; do not rely on patients to relay facts; electronic referrals; language access needs; insurance participation and prior approval; teach-back; help booking and transportation barriers; tracking and follow-up; the 20-record monthly sample check) are unchanged. The internal link target https://clinicalcarecoordinator.com/services/patient-scheduling is unchanged. The sample form is still labeled as an illustrative teaching draft, not a real patient record. The title and meta description are unchanged.
- Clarity read: every body paragraph has 2 to 3 short sentences, one idea per sentence, direct verbs, and contractions only where the draft already used them. No invented experience, quotes, results, or claims were added.

## Pass 3: final_fix
- Re-read the final file from top to bottom against the outline and required asset. No remaining AI tells, stray placeholders, or unverified claims. Kept the final text unchanged after this pass and regenerated the final SHA256 above.
