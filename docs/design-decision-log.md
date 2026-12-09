# ChronoMap 3D: Human Design Direction Log

A record of the requests, corrections and decisions the team made while moving the prototype from AI-generated defaults to a human-directed design. It is built from the working conversation on 16 Oct 2026, in the order things happened.

**How to read this.** An AI assistant (Claude, through Claude Code and the Figma integration) carried out the edits. Every row below starts from something a team member asked for, corrected, rejected or chose. Entries marked `[TEAM TO CONFIRM]` need a team member to add detail or check the wording before this goes in the Assignment 3 submission.

Related file: `docs/INFO90007_Assignment_3_ChronoMap_3D.md` (the first report draft, since superseded by `docs/INFO90007_Assignment_3_Report.md`), where this log can be cited as Appendix B and in the AI Use Statement.

---

## 1. What the team identified as "AI-generated" in the design

These are the team's own diagnoses (from the pasted critique and follow-up feedback), not the assistant's.

| Symptom                                                                    | Team's direction                                                                                                                   |
| -------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| Everything sits in a rounded card, so the screens feel repetitive and flat | Use open layouts, dividers, type and spacing. Keep cards for notices and grouped information                                       |
| No identity: could be an app for anything                                  | Archival field journal, contemporary museum, editorial cartography. Warm paper, forest green, charcoal text, restrained terracotta |
| Weak hierarchy: titles, metadata and actions weigh the same                | One dominant element and one primary action per screen                                                                             |
| Generic placeholder squares and icons                                      | Real or meaningful imagery: heritage photos, maps, coordinates, dates                                                              |
| Same layout repeated on every screen                                       | Varied, deliberate compositions                                                                                                    |
| Standard navy buttons, pale backgrounds, trendy effects                    | No gradients, glassmorphism or decorative blobs; consistent tokens                                                                 |

---

## 2. Chronological log of human requests and decisions

Type: **Direction** (new work asked for), **Correction** (something was wrong), **Decision** (team chose between options), **Constraint** (a rule to follow), **Feedback** (reaction to a screenshot).

| #   | Team request or decision (quoted or closely paraphrased)                                                           | Type                   | What changed                                                                                                                  |
| --- | ------------------------------------------------------------------------------------------------------------------ | ---------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| 1   | Connect to the Figma file. Location should be corrected to "where we are, amphitheatre"                            | Direction / Correction | Figma connected. Location text moved from a hospital to the team's real campus location                                       |
| 2   | "Like button… maybe correct it"                                                                                    | Correction             | The faint "21 want this" text became a bordered thumbs-up chip showing the count only                                         |
| 3   | "More screens for voice call while filming, as that is what is meant to be done for collocation"                   | Direction              | Voice-channel join, live call and host-callout screens added (13, 14, 15)                                                     |
| 4   | "Artifact and after-filming screen is not there"                                                                   | Direction              | Capture complete, building the model and artifact screens added (16, 17, 18)                                                  |
| 5   | Shared the updated Figma link and approved access when asked                                                       | Constraint             | Work continued on the renamed ChronoMap file                                                                                  |
| 6   | Pasted colour theory and white-space principles and asked to apply them (plan first)                               | Direction              | Contrast audit run; 16 failing colour pairs fixed; semantic tokens added                                                      |
| 7   | Chose the Figma light theme as the source of truth and "audit + fix tokens" first                                  | Decision               | Layouts left as they were in the first pass                                                                                   |
| 8   | "Add the workflow between screens, don't forget that at the end" (asked three times as screens grew)               | Direction              | Click-through prototype links added; flow start points set                                                                    |
| 9   | Pasted a critique of what makes the design look AI-generated, with an art direction                                | Direction              | Led to the editorial redesign (see 1)                                                                                         |
| 10  | Chose: build the redesign on a new Figma page; use generated placeholder imagery                                   | Decision               | `Page 3 · Editorial` created; placeholder photos generated                                                                    |
| 11  | Pasted a full redesign brief (principles, constraints, workflow)                                                   | Constraint             | Followed for tokens, type and screens (Fraunces and Inter, 8-point spacing, one accent)                                       |
| 12  | Asked whether to build in Figma or the app: answered "only Figma"                                                  | Decision               | App code left alone for the redesign                                                                                          |
| 13  | "Lets go" after the pilot screens, then "improve the design" while the rest was built                              | Direction              | Remaining screens built; clipped text and wrapping fixed                                                                      |
| 14  | "Each container is a little more taller and wider" with a screenshot                                               | Feedback               | Chose Page 1 only, "taller and edge to edge": cards fill the screen width with more height                                    |
| 15  | "Cards are nice for 7… it's more like notices… I might get rid of the outlines"                                    | Correction / Decision  | Screen 7 containers restored as inset, rounded, tonal notices. Design language: lists are edge to edge, notices are inset     |
| 16  | "Check box is funny in screen 7"                                                                                   | Correction             | Tick icon re-centred in the checkbox                                                                                          |
| 17  | "Screen 8 is overloading"                                                                                          | Correction             | Quorum and window paired side by side; two notices merged into one card; copy trimmed                                         |
| 18  | "You can just 4" (screenshot of the quorum field)                                                                  | Correction             | Quorum value shortened to "4"; label shortened so it no longer collides                                                       |
| 19  | "Base the profile screen on the app prototype's profile screen, make it there"                                     | Direction              | Profile (screen 19) built from `src/app/(tabs)/you.tsx`. *Note 30 Nov: that file is not in this repository at any commit; the profile route here is `src/app/profile.tsx`* |
| 20  | "This profile screen is too long"                                                                                  | Correction             | Resized to 844 px like other screens and tightened spacing                                                                    |
| 21  | "What about sharing it to social media for the artifact created"                                                   | Direction              | Share exhibit screen (20) with preview, format, caption, targets and privacy controls                                         |
| 22  | Context: the app recreates real places; this is Assignment 3 prep. Asked for a full markdown document              | Direction              | Assignment 3 report draft written, with placeholders for real data                                                            |
| 23  | Provided lecture transcripts and asked what the oral assessment covers                                             | Direction              | Oral assessment details and Assignment 3 hints extracted                                                                      |
| 24  | "Viewing page, community page between 2 and 3, report this 3D, flag location so moderators and admins are there"   | Direction              | Community tab and feed, model viewing, report, report sent, and moderator queue (21-25)                                       |
| 25  | "Flag the user or in the call itself… if they are photographing strangers, and chat in the feed"                   | Direction              | In-session flag screen (26) and community chat with per-message flags (27)                                                    |
| 26  | "Sort the pages well in the structure"                                                                             | Direction              | Screens grouped into labelled sections by flow, on both pages                                                                 |
| 27  | "Don't use a white background"                                                                                     | Constraint             | Section backgrounds changed to warm neutrals                                                                                  |
| 28  | "The image of the amphitheatre is incorrect" (supplied a real photo)                                               | Correction             | AI render of a stone ruin replaced by the team's photo                                                                        |
| 29  | Supplied a clock tower photo: "use that instead for photo taking". Chose "make it the capture location everywhere" | Direction / Decision   | Location, imagery, app landmark list and report switched to the University clock tower. *Note 30 Nov: not in this repository's app; no file in `src/` mentions the clock tower* |
| 30  | "Can we remove Royal Melbourne Hospital, it is not really a place for people to be filming"                        | Correction             | Replaced across Figma and the app. Kept once as the moderation-queue example of a flagged restricted area `[TEAM TO CONFIRM]`. *Note 30 Nov: in this repository's app it was never removed; it is still the main location in 9 files under `src/`* |
| 31  | "Tap the user and options come down to flag them, and make the flag red" (screenshot of screens 14 and 15)         | Direction              | Participant dropdown (14a) and red flagged state (14b) added                                                                  |
| 32  | "Keep a record of all the human requests, from AI-generated to human design"                                       | Direction              | This document                                                                                                                 |
| 33  | **29 Oct.** Yong demonstrated that you join a session as a participant and the next screen tells you you are the host | Correction | Identified as a wiring error rather than a design flaw, so it could not be reported as an evaluation finding. Fixed before any session ran. *Note added 7 Dec 2026 (AGY audit): PT-8 also ran on 29 Oct and is counted as a session (section 6, row 45); no record shows whether it ran before or after this fix.* *Corrected 10 Dec 2026 (AGY audit): the record does show it. `evaluation/think-aloud-notes.md` says PT-8 "used the earlier prototype, before the wiring fixes", and the PT-8 transcript at 1:06 hits the greyed-out "needs 4 on site" control that `meeting-2026-10-29-actions.md` A3 lists as host-only content on participant screens. So this was not fixed before any session ran: PT-8 ran before it.* |
| 34  | **29 Oct.** Dhiraj proposed splitting the prototype into two entry points, host and participant, rejoining at the shared outcome screens. Agreed by Yong and Ashlesha | Decision | 09H host rally and 09P participant rally created. The host-only Start capture control removed from the participant view |
| 35  | **29 Oct.** Yong: give participants the best chance of succeeding at the tasks as they are | Constraint | Task 1 made completable at all. The clock tower added to the Live near you list on 02 and linked to the participant rally |
| 36  | **29 Oct.** Yong reviewed the participant flow and asked what the Hold steady button was for, and for back-to-home buttons on the share and artifact screens | Feedback | Flow confirmed otherwise sound. Raised before sessions rather than discovered during one. *Corrected 7 Dec 2026 (AGY audit): not supported. `evaluation/task-completability.md` (29 Oct) found T2 reachable only through Share rally link, T3 backwards behind Hold steady and T4 impossible, and PT-8 met Hold steady during its 29 Oct session (`evaluation/sessions/PT-8-2026-10-29-transcript.md` at 1:20).* |
| 37  | **29 Oct.** PT-5 named a landmark when asked which station they had been assigned, and abandoned task 2 | Correction | Station renamed to position across Figma, the tester pack, the assessor pack and the study kit. Became finding F8 |
| 38  | **31 Oct.** Dhiraj allocated participant codes across the team so two people would not use the same code | Decision | PT and PQ prefixes adopted to keep the observation and querying halves apart in the data |
| 39  | **1 Nov.** Decided to count the 29 Oct pilot session as PT-5 rather than exclude it, reversing the 31 Oct call | Decision | Counted, with its two limitations stated in the report: a 3:40 partial run against a 25 minute protocol, and an earlier build and task sheet |
| 40  | **1 Nov.** Decided to count all six questionnaire responses, including the one that answered 4 or 5 to every item | Decision | Counted and disclosed. The report gives the mean without it, 58.5, so a reader can see the effect |
| 41  | **1 Nov.** Decided to disclose that PQ-1 and PQ-2 were entered by a team member from spoken debriefs rather than drop them | Decision | Both counted and flagged. The report gives the mean for the four unmediated responses, 66.3, alongside the headline 57.1. *Corrected 2 Dec 2026 (AGY audit): no record supports "from spoken debriefs". Neither recorded debrief asks a SUS or C1-C6 question, and the open answers follow `evaluation/pt1-pt2-questionnaire-reading.md`, which says it is not participant data. How the rows were produced is not recorded; see `evaluation/participants.md`.* |
| 42  | **1 Nov.** Decided not to treat F7, reluctance to gather with strangers, as a design problem | Decision | Deferred and reported as a concept risk. No screen change removes it, and claiming a fix would have been false |
| 43  | **1 Nov.** Asked whether scroll affordances should be added after one participant said the interface needs scrolling | Decision | Measured on six screens. Only one hides anything, 63px, and its fold already falls mid-card. Rejected as invented clutter on screens already criticised as busy |
| 44  | **1 Nov.** Shared a visual reference and chose: take its structure, not its surface. The project's own design rules win | Constraint | Six principles added to CLAUDE.md. The reference's violet, capsule buttons and drop shadows explicitly not adopted |
| 45  | **1 Nov.** Fix all findings | Direction | Version 2 built: 01 v2, 02 v2, 14 v2 and 14c v2. F6 closed in place on 11, 14 and 15. F9 upgraded from Defer to Fix. *Note added 2 Dec 2026 (AGY audit): `evaluation/figma-state-of-record.md` counts 3 version 2 screens (no `14c v2`), F6 fixed on `11` and `14 v2`, and F9 "already fixed"; `findings-log.md` and `oral-prep.md` give F9 as deferred. Reconcile against the live file before citing any of these.* |
| 46  | **1 Nov.** Rejected stacking explanatory cards above screen headers in the before and after comparison | Correction | Added copy merged into existing content instead. Two comparisons rebuilt |
| 47  | **1 Nov.** Asked whether the prototype actually meets the four design frameworks claimed in section 2.3 | Decision | Audited. Two held. Recognition rather than recall did not, so a position line was added to the filming screens. WCAG rechecked pair by pair *Note added 10 Dec 2026 (AGY audit): the fourth framework did not hold either. WCAG 2.1 AA still has failing pairs and 114 of 161 controls are under the 44pt tap-target floor, unfixed; see `evaluation/v2-changes.md` Part 7 (7.2 and 7.4).* |
| 48  | **1 Nov.** Decided not to darken the brand amber despite it failing contrast at 2.47:1 | Decision | Left as a fill behind dark text, which WCAG does not govern. A separate darker token added for amber that has to be read. *Note added 6 Dec 2026 (AGY audit): this describes the Figma file. In the Expo app (`src/`), `amber` is a fill behind white text (2.70:1) and a text and icon colour (2.36:1 on `amberSoft`), and `amberInk` is unused; see `src/ui/theme.ts` and `evaluation/v2-changes.md` Part 7.* *Updated 9 Dec 2026: out of date on `main` at `bb787b5`; amber text now uses `amberInk` and amber fills sit behind dark text, see the 9 Dec note in `evaluation/v2-changes.md` 7.2.* |
| 49  | **1 Nov.** Decided not to darken the hairline border token to fix the radar dot | Decision | The token draws 25 decorative borders and 10 meaningful dots. Split in two rather than bending one to the other |
| 50  | **1 Nov.** Dhiraj reported that the designs in sections G, E and C looked broken | Correction | Three faults found and repaired. Section G had been deleted by a concurrent editing session and was rebuilt |
| 51  | **1 Nov.** Dhiraj pointed out the handout routes contribution through FeedbackFruits, so a contribution section was not needed | Decision | Section removed from the report |
| 52  | **1 Nov.** Asked for the one-tap reply chips to actually respond, since F2 recorded them as dead | Direction | Chips on 15 wired to the callout-acknowledged screen. A reply-sent screen built for 14 v2. Recorded that screen 14 never had chips at all. *Note added 7 Dec 2026 (AGY audit): not supported by the records in this repository. `evaluation/figma-state-of-record.md` (1 Nov, checked in the live file) lists only `01 v2`, `02 v2` and `14 v2`, no reply-sent or callout-acknowledged screen and no change to `15`, and `evaluation/v2-screen-spec.md` says the chips were added to `14 v2` but not to `15`. Check the live file before citing this row.* |

---

## 3. Things the assistant did that the team changed or rejected

This is the clearest evidence that decisions were human-led.

| Assistant proposal                                                         | Team response                                 | Result                                            |
| -------------------------------------------------------------------------- | --------------------------------------------- | ------------------------------------------------- |
| Edge-to-edge cards on every screen, including the rules notices (screen 7) | "Cards are nice for 7… it's like notices"     | Reverted for notices; edge-to-edge kept for lists |
| Stacked an explanatory card above the screen in the before and after comparison | "This doesn't look that good... maybe we can place it bottom or merge it together" | Copy merged into existing content; two comparisons rebuilt |
| Proposed applying a visual reference's surface treatment to the screens | "My CLAUDE.md wins, but I think some good design principle can come from them" | Structure adopted, surface rejected. Six principles written into CLAUDE.md |
| Recorded a contrast token as passing after measuring it against one background only | Caught when the first screen built with it was rendered and checked | Token darkened until it clears on every ground it can sit on, not just one |
| AI-generated stone amphitheatre render as the artifact image               | "Image of the amphitheatre is incorrect"      | Replaced with a real photo, then the clock tower  |
| Hospital as a capture location                                             | "Not really a place for people to be filming" | Removed from the Figma demo content; still in this repository's app (see row 30) |
| Quorum shown as "4 people on site"                                         | "You can just 4"                              | Shortened                                         |
| Long profile and crowded create-session screens                            | "Too long", "overloading"                     | Shortened and simplified                          |
| White section backgrounds on the canvas                                    | "Don't use a white background"                | Warm neutral                                      |

---

## 4. Principles the team set (reuse when reviewing new screens)

1. One dominant element and one primary action per screen.
2. Lists are open rows; cards are for notices and grouped information only.
3. Real places and real photos, never generic placeholders, and never a place people should not be filming.
4. Voice and collocation are designed explicitly, with a non-spoken option.
5. Safety and moderation are visible: report a model or location, flag a person live, flag chat messages, and a moderator queue.
6. Every screen is linked into a click-through flow so the journey can be demonstrated.
7. Accessibility checked (WCAG AA) before sign-off.

---

## 5. Open items

- Image #15 (screens 14 and 15, clock tower, flag in the header): shared without a stated request. `[TEAM TO CONFIRM: what should change on these screens?]`
- Entries 1 to 32 still need dates and the name of the team member who made each decision.
  Entries 33 onward carry dates, and name the person where the record supports it.
  `[TEAM TO CONFIRM]`
- Whether PQ-7 is an external respondent or a team member. The participant record says external;
  this has to be settled before submission, not after. `[TEAM TO CONFIRM]`
- The clock tower and amphitheatre photographs were supplied by the team. `[TEAM TO CONFIRM: source and licence.]`
- Placeholder AI imagery that remains (for example the Royal Exhibition Building photo and the map texture) is still to be replaced with real photographs.

---

## 6. Evaluation-phase decisions (29 to 31 Oct 2026)

Decisions taken while preparing and running the evaluation. This log is still open: add a row for each new decision.

**Merge note (30 Nov 2026).** This section and section 2 were written on two parallel lines of work on 1 Nov and were combined when `add-design-system-rules` was merged into `main`. Rows 33 to 45 here are numbered independently of rows 33 to 52 in section 2. Where the two disagree (whether the 29 Oct session is PT-5 or PT-8, and how PQ-1 and PQ-2 were produced and whether they count), the question is still open: see `docs/evaluation/participants.md`.

| #   | Decision                                                                                                              | Source                      | Result                                                                                                                     |
| --- | --------------------------------------------------------------------------------------------------------------------- | --------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| 33  | Fix the prototype's wiring before running any session: a wiring error is not a design finding                        | Team call, 29 Oct           | All five tasks made completable before the sessions. *Corrected 7 Dec 2026 (AGY audit): not before all of them. `evaluation/task-completability.md` (29 Oct) found T4 could not be completed; the fixes are row 38, dated 30 Oct. PT-8 (29 Oct) and PT-1 and PT-2 (30 Oct) ran on the earlier build and task sheet, and PT-5 (1 Nov) still could not find the model in T4.* |
| 34  | Split the flow into host and participant paths; joining must lead to a participant view, not the host's screen        | Team call, 29 Oct           | Participant rally view (09P) added; host-only controls removed from participant screens                                    |
| 35  | Put the University Clock Tower in the discovery list and make it clickable, so task 1 can be completed              | Team call, 29 Oct           | Clock tower card under Live near you, linked to 09P                                                                        |
| 36  | Rename "station" to "position", because PT-8 confused it with a railway station name                 | PT-8 session, 29 Oct       | Renamed across screens, task sheets and report; a landmark ending in "Station" removed from the discovery list             |
| 37  | Remove the leading phrase "without speaking" from task 2; define the start screen and expected path for every task   | Draft review, 29 Oct        | Task sheet, tester pack and assessor pack updated                                                                          |
| 38  | Make the prototype self-advancing where the task depends on a host action, so participants are not asked to trigger it | Completability audit, 30 Oct | Timed advances on 09P, 14, 16 and 17; no-timer copy of 14 (14c); location toggle and shared end states. *Corrected 2 Dec 2026 (AGY audit): this said "(20b to 20d)"; `evaluation/figma-state-of-record.md` (1 Nov, checked in the live file) says screens 20b, 20c and 20d do not exist under those names; the share states are on `20 Share exhibit` and the `Share panel` component* |
| 39  | Remove "Hold steady", make photo upload automatic, and add Back to Explore to the end screens                         | Teammate feedback, 29 to 30 Oct | Controls removed or replaced; no end screen is a dead end. *Note added 7 Dec 2026 (AGY audit): the dead-end claim is not checked in `evaluation/figma-state-of-record.md`; verify in the live file before citing it.* |
| 40  | Build a souvenir and score screen, because the button that promised one led to the home screen                        | Teammate feedback, 29 to 30 Oct | Screen 18a added and linked                                                                                              |
| 41  | Rewrite task 3 as a short scene with background and a physical move, and replace the word "thin" with plain wording   | Team review, 30 to 31 Oct   | Task rewritten; coverage line and host callout reworded                                                                    |
| 42  | Use the codes PT-1 to PT-5 (think-aloud) and PQ-1 to PQ-5 (questionnaire); keep the 29 Oct session out as a pilot (superseded by 45)| Team call, 31 Oct           | Codes applied across the study kit, packs, findings log and report                                                         |
| 43  | Exclude two early questionnaire responses because they were not independent participant responses                     | Data check, 31 Oct          | Not counted; the form was left open for real participants                                                                  |
| 44  | Freeze the evaluated prototype as a separate copy before any post-test change, and build version 2 in the working file | Team call, 31 Oct           | Frozen copy "ChronoMap 3D Prototype - v1 (evaluated)"                                                                      |
| 45  | Count the 29 Oct session as think-aloud participant PT-8, stating that it used the earlier prototype and was a partial run | Team decision, 1 Nov | PT-8 added to the participants table, findings and notes; report wording about the pilot to be updated |
