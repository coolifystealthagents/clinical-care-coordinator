# Humanizer audit: Top Healthcare Software for ReferralMD in 2026

Policy: plain-language-humanizer-2026-12-08. Skill commit: a32f24407364c74c812b43c15926d638bee1e072.
Source before edit: publishing/humanizer/referral-management-software.before.md (saved byte-for-byte from the working draft, 9443 bytes; SHA256 813f606b82e55444df6b3bedba53c8ae4a7eacf1c90db36055eb1239701b48d0).
Reviewed source after edit: publishing/humanizer/referral-management-software.md (SHA256 780c60a1d358caa05e0fdfed260af445638b20642cefc159416a25f241e37cc5).

## Pass 1: humanize (tells removed)
- Read the full 14-heading draft and rewrote every section in short, plain sentences for a grade 3 reader. Kept the exact H1, the six required sheet H2 headings in order, the table title and four-column comparison table, "Common questions", the four FAQ H3 headings, "Conclusion", and "References".
- Removed the three leftover drafting notes ("Review this paragraph: keep to three sentences in final") from the body.
- Replaced formal or multi-syllable wording with familiar words where meaning allowed: "scheduling" became "booking"; "provider" became "doctor"; "specialty" became "care type"; "templates" became "forms"; "conditional logic" became "rules that show or hide them"; "enterprise plan" became "large-group plan"; "unlimited users" became "no user limit"; "measures" became "counts"; "references" became "past clients you can call"; "feature list" became "long tool list"; "features" in the opening line became "key parts".
- Split body paragraphs at natural idea boundaries so each body paragraph has 2 to 3 sentences.
- Checked the Humanizer tells: no em dashes or en dashes in prose; no "not X but Y" contrasts; no staged openers; no sales language; no bold-labeled lists; no curly quotes; no chatbot residue. Kept the primary phrase "referral management software" in the introduction, FAQ, and conclusion, and kept the secondary terms "referral software", "appointment reminders", and "healthcare technology" where the sources support them.

## Pass 2: audit (facts and structure checked)
- Compared every claim with the saved working draft and its first-party vendor references: ReferralMD, Eceptionist, Artera, and Kyruus Health. Kept all listed features, EHR names, integration methods, pricing figures, pricing page date (November 2, 2026), check date (December 30, 2026), and the note that no vendor page showed a star rating.
- Confirmed the single required internal link uses the sheet URL https://clinicalcarecoordinator.com/services/referral-coordination in the implementation section.
- Confirmed the table has the required title "Comparison of Referral Management Software Features" and the four required columns: Software, Key Features, Integration Options, User Ratings, with one row per vendor.
- Confirmed the FAQ keeps all four questions and answers, the conclusion stays a heading with one paragraph, and References keeps all eleven HTTPS links.

## Pass 3: final_fix (measured plain-language pass)
- Measured prose with humanizer_gate.metrics: words 1209, sentences 130, average sentence words 9.3, estimated grade 3.82, sentences over 25 words 0.
- All body paragraphs hold 2 to 3 sentences. No fact, link target, product name, price, or date was removed.
- Post-render repair (owner audit short_desktop.paragraphs_max_three): the last two FAQ answers rendered as single 4-sentence paragraphs from lib/december30-blog.ts, so each was tightened to 3 short sentences without dropping any fact. The Markdown source was updated to the same wording. No other section changed.
- Final SHA256 after all edits: 133d4daf5aeb44a5e6787f64544bb06752d1574de7615aa2e0d18b74ca85998e.
