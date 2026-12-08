# Assignment 3 run sheet - what is left, who does it, when

First written Thu 29 Oct 2026. **Updated Sat 31 Oct 2026** after the prototype fixes, the new
participant codes and the first two think-aloud sessions. Audited against the handout
(`course-materials/Assignment 3.pdf`), the Canvas rubric, and the repo. The report itself lives in
Overleaf (see `../latex/README.md`); `INFO90007_Assignment_3_Report.md` is a draft outline and can lag.

**Report + Figma link due Mon 2 Nov, 11:59pm.** Two days left. Late penalty is 10% of 55 marks -
**5.5 marks per day**, so a one-day slip costs more than the whole video component was worth.

| Deadline                            | When                   | Who                              |
| ----------------------------------- | ---------------------- | -------------------------------- |
| Report PDF + Figma link, via Canvas | **Mon 2 Nov, 11:59pm** | one member submits for the group |
| Individual oral assessment          | Thu 5 Nov, 3:00pm, Melbourne Connect L5 Room 5211 | everyone, bring student ID |
| FeedbackFruits peer review          | Sun 9 Nov              | everyone, individually           |

---

## 1. The state of things

**Done since 29 Oct**

- Prototype fixed so all five tasks can be completed: timed advance on 09P and 14, no-timer copy 14c,
  automatic upload on 16 and 17, location toggle and shared end states (Corrected 2 Dec 2026 (AGY audit): this said "20b to 20d";
  `evaluation/figma-state-of-record.md` (1 Nov, checked in the live file) says screens 20b, 20c and 20d do not exist under those names; the share states are on `20 Share exhibit` and the `Share panel` component), souvenir and score
  screen (18a), "Hold steady" removed, plain wording for the coverage line. ~~Record in
  `evaluation/task-completability.md`.~~ *(Corrected 6 Dec 2026 (AGY audit):
  `task-completability.md` is the 29 Oct audit from before these fixes and records none of them;
  it still says T2 goes through Share rally link, T3 needs Hold steady and T4 cannot be completed.
  The fixes are listed as decisions 38 to 41 in section 6 of `design-decision-log.md` (section 2
  has its own, unrelated row 38); for what the live file showed
  on 1 Nov, see `evaluation/figma-state-of-record.md`.)*
- Figma v1 frozen as a separate copy ("ChronoMap 3D Prototype - v1 (evaluated)"); the original file is now
  the working file for v2. Links are in `PROJECT-LINKS.md`.
- Participant codes agreed: PT-1 to PT-5 think-aloud, PQ-1 to PQ-5 questionnaire, PT-6 and PQ-6 spares, the 29 Oct
  session counted as PT-8 (earlier prototype, partial run). Allocation is in `evaluation/participants.md`.
  *(Corrected 7 Dec 2026 (AGY audit): `evaluation/participants.md` has no allocation by recruiter, lists no
  PT-6 or PQ-6 spares ("No PQ-6 exists"), and codes the 29 Oct session as PT-5, not PT-8; its "Code clash to
  resolve" section records the two schemes.)*
- Questionnaire built as a Google Form with a responses sheet (links in `PROJECT-LINKS.md`).
- Task sheet, tester pack and assessor pack rewritten (T3 background scene, run cards, scoring sheet) and PDFs rebuilt.
- Two think-aloud sessions recorded (PT-1, PT-2). Local transcripts are in `evaluation/sessions/`.
- `evaluation/findings-log.md` filled with findings from PT-8, PT-1, PT-2, PT3 and PT4, and the questionnaire (proposed severity and
  decisions, quotes not yet checked against the audio).

**Not done**

- **Evaluation is thin.** Two of ten participants, and the PT-1 and PT-2 recordings are short (1 to 4 minutes),
  so confirm they count as full think-aloud sessions. Zero questionnaire responses.
  *(Stale, noted 2 Dec 2026: this bullet predates the PT3, PT4 and questionnaire entries listed under
  "Done" above. The current counts are in `evaluation/participants.md`.)*
- **Report evaluation sections 3.4 and 3.5 are empty** in the draft; check Overleaf for the real state.
- **Version 2** of the prototype is not decided. Only changes motivated by findings count (see 3.5 note below).

---

## 2. What is missing

### A. Evaluation (blocks the report)

- [ ] 3 more think-aloud participants (PT-3, PT-4, PT-5), in person, on a phone, ~25 min each
- [ ] 5 questionnaire participants (PQ-1 to PQ-5), remote, ~15 min each - **different people** from the think-aloud five
- [ ] Task outcomes (C, P or F) for PT-1 and PT-2 scored by whoever moderated, not guessed from the transcript
- [ ] Participant details (age, gender, background, device) for every participant, no names
- [ ] Check the PT-1 and PT-2 transcripts against the audio before quoting anything
- [ ] SUS scores tallied, per-item means, open-answer themes (only from real responses)
- [ ] Version 2 changes chosen from the findings, with before and after figures (v1 copy is the "before")
- [ ] Team decision on C5 and C6 wording (double-barrelled and leading); change the form only before responses arrive

### B. Report gaps (in Overleaf)

- [ ] Evaluation: participants table (3.4.1), task table (3.4.2), questionnaire results (3.4.3), findings (3.4.4)
- [ ] Changes made (3.5): findings-driven v2 changes, plus a separate list of fixes made before testing
- [ ] Task table wording: "position", not "station"; T3 as the background scene
- [ ] Screen count claims (`[VERIFY: 27]`): the flow is now about 36 frames; confirm in Figma
- [ ] Images of all initial prototypes embedded (handout requirement); seven figures in `a2-figures/`
- [ ] References: placeholders filled, access dates added
- [ ] A2 annotated comments copied across from `A2-FEEDBACK.md`
- [ ] Market comparison placeholders (Street View, Mapillary, Polycam)
- [ ] AI Use Statement with logs, including the Claude Code sessions
- [ ] Word budget: check in Overleaf; findings need roughly 700 words

### C. Submission mechanics - any one of these can cost the whole grade

- [ ] **Figma sharing "Anyone with the link - can view", checked logged out.** Both the working file and the v1 copy.
- [ ] The report's Figma links point at the right files (v1 evaluated, and the working or final v2 file)
- [ ] YouTube link works without sign-in, not "Made for Kids"
- [ ] Questionnaire form link opens in a private window without a Google sign-in
- [ ] Participant audio is not committed, and is deleted after submission

### D. After submission

- [ ] FeedbackFruits peer review, Sun 9 Nov - individual
- [ ] Oral prep, Thu 5 Nov - 5 minutes each, individually assessed. Everyone must be able to justify design
      decisions they did not make. `design-decision-log.md` is the revision document.

---

## 3. Day by day

### Saturday 31 Oct (today)

| Task                                                                  | Owner                                                            |
| --------------------------------------------------------------------- | ---------------------------------------------------------------- |
| Send the questionnaire link to your own PQ participants (John PQ-1 and PQ-2, Yong PQ-3, Dhiraj PQ-4, Ashlesha PQ-5) | everyone |
| Run remaining think-aloud sessions on a phone (PT-3 to PT-5)          | Yong (PT-3), Dhiraj (PT-4), Ashlesha (PT-5)                      |
| Score PT-1 and PT-2 tasks, add participant details                    | John                                                             |
| Review the findings log and agree severity and decisions              | everyone                                                         |
| Decide v2 changes from findings; build them in the working Figma file | John, Dhiraj                                                     |

### Sunday 1 Nov - writing and v2

- Fill the report's evaluation sections from real data only. Update the Discussion.
- Screenshot before (v1 copy) and after (working file) for every v2 change.
- Finish the AI Use Statement with logs. Word count check.
- Chase questionnaire non-responders by midday; anything later may miss the report.

### Monday 2 Nov - submit

- Read end to end, out loud, by someone who did not write it.
- Export PDF. Open both Figma links and the form link from a logged-out browser.
- Submit by early evening, not 11:58pm.

---

## 4. Suggested split

| Person       | Owns                                                                                               |
| ------------ | -------------------------------------------------------------------------------------------------- |
| **John**     | Figma v2 changes, task scoring for PT-1 and PT-2, transcripts, submission mechanics, AI log export |
| **Yong En**  | Evaluation design, moderating think-alouds (PT-3), findings analysis                               |
| **Dhiraj**   | Think-aloud PT-4, questionnaire distribution, SUS tallies, market comparison in the report         |
| **Ashlesha** | Think-aloud PT-5, recruitment coordination, references and figures, peer-review reminders          |

~~Recruiter allocation by code is in `evaluation/participants.md`.~~ *(Corrected 7 Dec 2026 (AGY audit), narrowed 9 Dec
2026: `evaluation/participants.md` does not record recruiter allocation. The planned allocation is in section 3 of this
run sheet and in the "Sessions at a glance" table of `evaluation/think-aloud-notes.md` (see also
`evaluation/findings-log.md`), but the questionnaire response sheet records no recruiter for any PQ row, as
`evaluation/teammate-records.md` notes, so which recruiter actually produced each PQ response is not recorded.)*

---

## 5. Risk register

| Risk                                                     | Likelihood | Impact                                                            | Mitigation                                                                                                                   |
| -------------------------------------------------------- | ---------- | ----------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| Fewer than 10 participants                               | High       | **High** - the handout minimum; a direct hit on System Evaluation | Use the spares (PT-6, PQ-6). The questionnaire half is remote and needs no scheduling. If still short, say so in the report. |
| PT-1 and PT-2 do not count as full think-alouds          | Medium     | High                                                              | Decide now; if not, recruit replacements and treat them as extra evidence                                                    |
| Questionnaire responses arrive too late                  | Medium     | High                                                              | Send today; chase Sunday midday; report the real count                                                                       |
| Figma link not viewable by markers                       | Low        | **Catastrophic**                                                  | Test logged out today and again on submission day                                                                            |
| Overleaf edits made late or without a compile check      | Medium     | Medium                                                            | Edit in small steps, compile each time, use history to undo                                                                  |
| Invented or estimated participant data enters the report | Low        | **Catastrophic**                                                  | Only real responses and transcript quotes; interpretation files never go in the report as data                               |
| Report exceeds 5,000 words                               | Medium     | Medium                                                            | Trim sections 2 and 4 rather than the findings                                                                               |

---

## 6. Definition of done

- [ ] 10 participants, 5 per technique, none from the team (or the real count stated honestly)
- [ ] findings-log.md complete, every finding carrying a decision
- [ ] Prototype v2 built, before and after figures in the report
- [ ] Zero `[FILL]`, `[DECIDE]` or `[VERIFY]` markers remaining
- [ ] All initial prototype images embedded
- [ ] Every reference real, consistently formatted, with access dates
- [ ] Figma, YouTube and form links open from a logged-out browser
- [ ] AI Use Statement with logs
- [ ] 3,000-5,000 words
- [ ] Submitted to Canvas by one member, confirmed visible to the others
