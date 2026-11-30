# Participant results

Per-participant record of both halves of the evaluation, so the report can cite what somebody
actually did or answered rather than a mean.

Ratings transcribed from `ChronoMap 3D - questionnaire responses` in Drive (six rows, A1:AB7),
read 1 Nov 2026, into `scripts/gen-participant-results.py`. The script checks every rating
against `data/questionnaire-responses-anonymised.csv` and stops if one differs. **Every score
and mean on this page is computed from those ratings, not copied.** Regenerate rather than
hand-editing.

Counting decisions and think-aloud participants live in [`participants.md`](participants.md).
All six responses are counted, per the 1 Nov decision.

**Codes only, no names.** Backgrounds are generalised.

What to change in Figma as a result, screen by screen with the evidence attached:
[`v2-changes.md`](v2-changes.md).

---

# Think-aloud (observation)

Five sessions. Findings are the IDs in the consolidated table in report Section 3.4.

| Code | Age | Background | Device | Date | Duration | Findings contributed |
| --- | --- | --- | --- | --- | --- | --- |
| PT-1 | 18-24 | Commerce student, marketing | Laptop | 30 Oct | 4:51 | F1, F2, F4, F5, F6, F7 |
| PT-2 | 18-24 | Science student | [confirm] | 30 Oct | 3:55 | F1, F4, F5, F6, F7 |
| PT-3 | not recorded | not recorded | not recorded | [awaiting notes] | not recorded | Quick replies, with PT-2 and PT-4 |
| PT-4 | not recorded | not recorded | not recorded | [awaiting notes] | not recorded | Quick replies, with PT-2 and PT-3 |
| PT-5 | 25-34 | Engineering student | Laptop | 29 Oct | 3:40 | F3, F7, F8, F9 |

**PT-1.** Longest of the recorded sessions: 4:51 in total, a 3:42 task run and a 1:09 debrief (`sessions/PT-1-2026-10-30-transcript.md`). Contributed to six of the nine findings, more than any other participant.

**PT-2.** 3:55 in total, a 2:25 task run and a 1:30 debrief (`sessions/PT-2-2026-10-30-transcript.md`). Asked whether they would use the voice channel or the quick replies, chose quick replies: "quick replies because um for the voice ones um there could be some misunderstandings" (debrief, 1:07).

**PT-3.** No demographic data recorded. Dhiraj's two written-up sessions (his labels PT3 and PT4, recode pending) are copied into `think-aloud-notes.md` from the team Google Doc; they hold observations and debrief answers but no age, background, device, date or duration.

**PT-4.** No demographic data recorded, as above.

**PT-5.** Ran first, on an earlier prototype and the first task sheet. A partial run: reached T1 and T2 only, with T2 not completed. Found the "station" collision that stopped a task outright (F8).

### What this table shows about the observation half

Two of the five sessions, PT-3 and PT-4, have no recorded age, background, device or duration.
Two more, PT-1 and PT-5, ran on a laptop rather than a phone, so at least two of five sessions
were not conducted in the posture the design assumes. Both facts belong in the limitations
paragraph rather than being left for a marker to notice in the participants table.

Durations are the recording lengths in each transcript header. All three recorded sessions in
this table are short against a protocol budgeting about 25 minutes: PT-1 4:51, PT-2 3:55 and
PT-5 3:40 (n = 3, PT-3 and PT-4 have no recorded duration). The 1 Nov session, not yet in this
table because of the code clash in `participants.md`, ran 2:15.

PT-5 is the shortest session in this table at 3:40 and reached only two tasks, yet produced four
findings including the one that stopped a task outright. Session length and usefulness are not
the same thing, which is worth a sentence in the report.

---

# Questionnaire (querying)

## Summary

| Code | SUS | Device | Minutes | Failed a task | Age | Background | Used 3D apps | Caveat |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| PQ-1 | **35** | Phone | 5 | Task 3 | 18-24 | Student, also a student experience manager | No | open answers quote PT-1's session; not independent |
| PQ-2 | **42.5** | Phone | 6 | None | 18-24 | Scientist | No | open answers quote PT-2's session; not independent |
| PQ-3 | **80** | Laptop | 3 | None | 25-34 | Student | No |  |
| PQ-4 | **92.5** | Phone | 7 | None | 25-34 | Student | No |  |
| PQ-5 | **42.5** | Phone | 16 | None | 18-24 | Student | No |  |
| PQ-7 | **50** | Phone | 10 | None | 18-24 | Student | Yes | straight-line answers |

| Set | n | Mean SUS |
| --- | --- | --- |
| **All six, the figure the report carries** | 6 | **57.1** |
| Without PQ-1 and PQ-2 (PQ-3, PQ-4, PQ-5, PQ-7) | 4 | 66.3 |

Standard deviation across all six (n = 6) is **23.4**, range **35 to 92.5**. The published average is 68.

The spread matters more than the mean. On the same build and the same tasks, scores run from
the mid thirties to the low nineties. With six responses a mean is a weak statistic; the range
is the finding, and the report should lead with it.

Counting all six lowers the mean rather than raising it, because PQ-1 and PQ-2 are two of the
three lowest scores. Including them is the conservative choice.

---

## SUS item responses

1 = strongly disagree, 5 = strongly agree. Items marked (rev) are reverse-scored, so on those
a *lower* number is the better result.

| Item | PQ-1 | PQ-2 | PQ-3 | PQ-4 | PQ-5 | PQ-7 |
| --- | --- | --- | --- | --- | --- | --- |
| 1. I would like to use this system frequently | 2 | 2 | 3 | 5 | 2 | 4 |
| 2. I found the system unnecessarily complex (rev) | 4 | 3 | 1 | 2 | 4 | 4 |
| 3. I thought the system was easy to use | 2 | 2 | 4 | 4 | 2 | 5 |
| 4. I would need the support of a technical person (rev) | 3 | 3 | 1 | 1 | 4 | 5 |
| 5. The various functions were well integrated | 2 | 3 | 4 | 5 | 4 | 5 |
| 6. There was too much inconsistency (rev) | 4 | 3 | 1 | 1 | 1 | 5 |
| 7. Most people would learn to use this very quickly | 3 | 4 | 3 | 5 | 2 | 5 |
| 8. I found the system very cumbersome (rev) | 2 | 3 | 1 | 1 | 2 | 5 |
| 9. I felt very confident using the system | 3 | 2 | 3 | 4 | 2 | 5 |
| 10. I needed to learn a lot before getting going (rev) | 5 | 4 | 1 | 1 | 4 | 5 |
| **SUS score** | **35** | **42.5** | **80** | **92.5** | **42.5** | **50** |

### Weakest items across all six (n = 6)

The four lowest, plus any item tied with the fourth.

| Item | Mean contribution (0-4) |
| --- | --- |
| 10. I needed to learn a lot before getting going (rev) | 1.67 |
| 1. I would like to use this system frequently | 2.00 |
| 2. I found the system unnecessarily complex (rev) | 2.00 |
| 3. I thought the system was easy to use | 2.17 |
| 4. I would need the support of a technical person (rev) | 2.17 |
| 9. I felt very confident using the system | 2.17 |

The weakest are learnability rather than capability: complexity, needing a technical person,
and having a lot to learn before getting going. That matches what the think-aloud sessions
found at the opening screens (F1) and at the radar (F6), so the two methods agree.

---

## Custom items

| Item | PQ-1 | PQ-2 | PQ-3 | PQ-4 | PQ-5 | PQ-7 | Mean, all six (n = 6) | Mean without PQ-1 and PQ-2 (n = 4) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| C1. Understood what ChronoMap 3D is for before doing anything | 1 | 2 | 3 | 5 | 2 | 5 | 3.00 | 3.75 |
| C2. Would join a capture session with people I do not know | 2 | 2 | 3 | 5 | 2 | 5 | 3.17 | 3.75 |
| C3. Would be comfortable joining the voice channel | 2 | 2 | 2 | 3 | 2 | 5 | 2.67 | 3.00 |
| C4. The coverage radar made it clear where to stand | 2 | 3 | 4 | 3 | 4 | 5 | 3.50 | 4.00 |
| C5. Trusted that faces and exact locations would be protected | 3 | 1 | 2 | 3 | 2 | 5 | 2.67 | 3.00 |
| C6. Receiving the model and a badge would make me take part again | 2 | 2 | 4 | 5 | 4 | 4 | 3.50 | 4.25 |

All six (n = 6): lowest **C3** and **C5** at 2.67, tied; highest **C4** and **C6** at 3.50, tied.

Without PQ-1 and PQ-2 (n = 4): lowest **C3** and **C5** at 3.00, tied; highest **C6** at 4.25.

The pattern is consistent and uncomfortable for the concept: the reward is attractive, the
social and privacy exposure is not. These items measure stated intention rather than
behaviour, and the report should say so rather than treating them as evidence of what people
would do.

---

## Open answers

### PQ-1

**Most confusing moment.** The whole start: "no context for any background. I was asked to do something." Sharpest points: task 3, "I do not understand this instruction for the context", and task 4, "share the model to who, when and how?" (screens 18 and 20).

**What would stop you using this at a real landmark.** No reason to be there: "why would I join it when it is not even paid?" and "I do not know what is the benefit for me".

### PQ-2

**Most confusing moment.** The position and radar screens: "several dots", "the yellow thing", "you are like the northeast", but "I had no context" (screens 11 and 14).

**What would stop you using this at a real landmark.** Safety and strangers: "I do not like people", "some safety hazards", and voice could cause "misunderstandings".

### PQ-3

**Most confusing moment.** Clicking next went straight from the tutorial screen to the main app. Did not get time to process whether there were more pages to the tutorial.

**What would stop you using this at a real landmark.** Nothing. The app seems fun to use.

### PQ-4

**Most confusing moment.** Reporting the security risk was the most confusing: assumed the flag icon was for bookmarking progress or retracing steps for editing. Other confusions came from forgetting the starting instructions to move on when stuck, and that the interface needs scrolling.

**What would stop you using this at a real landmark.** Would be a regular user if reassured that security risks are minimal: that identities are completely secure and not just nominally unidentifiable with only their eyes covered, and that people cannot be tracked on a voice call. The interface being slightly unintuitive at first would not be a deal-breaker.

### PQ-5

**Most confusing moment.** Joining a session, how a session even begins, and understanding where I was based on the university clock tower rally interface.

**What would stop you using this at a real landmark.** Would not be comfortable either sharing my location or turning on my microphone and sharing it to strangers.

### PQ-7

**Most confusing moment.** Nothing really confused me.

**What would stop you using this at a real landmark.** Did not find anything that would stop me using this.

### Themes

**Confusion is about context, not controls.** Nobody said a button was hard to press. They
said they did not know what the app was for, where they were in the session, or what the radar
meant. Three of the six name the opening or the rally screens specifically.

**What would stop them is exposure.** Location sharing, the microphone, and being among
strangers. One respondent would use it if identities were genuinely protected rather than
nominally so, which is a design requirement, not a reassurance problem.

---

## Two caveats that must travel with these numbers

**PQ-1 and PQ-2 are not independent questionnaire responses.** The quoted phrases in their
open answers are PT-1's and PT-2's words from the committed transcripts (PQ-1 from PT-1's task
run and debrief, PQ-2 from PT-2's debrief; the one exception is PQ-1's "I do not understand
this instruction for the context", where PT-1 said "I do not understand this instruction",
task run 1:56). The surrounding wording, including the inferred screen numbers, follows
`pt1-pt2-questionnaire-reading.md` nearly word for word. That file is an analyst's reading of
the two transcripts and says it is not participant data and must not be entered in the form.
Neither recorded debrief asks any SUS or C1-C6 question, so no recording supports the ratings.
Of the 20 SUS ratings in the two rows, 16 fall inside that reading's estimated ranges; of the 10
C ratings it estimated, 9 do. C5, which it left blank because neither recording mentions
privacy, is rated 3 (PQ-1) and 1 (PQ-2). The two rows were submitted 2 minutes 24 seconds apart
(11:00:43 and 11:03:07 on 31 Oct). Who entered them, and from what, is not recorded anywhere in
this repository; only the team can say. If they stay in the count, the report has to say this,
and PT-1 and PT-2 then sit in both technique groups.

**PQ-7 straight-lined.** Read down its column: 4 or 5 on every item, agreeing that the system
is both easy to use (5) and cumbersome (5), and that they felt confident (5) while needing to
learn a lot (5). Every reverse-scored item agrees with its opposite, which is an answering
pattern rather than a judgement. Without PQ-7 the other five (n = 5) average 58.5.

Both have to be disclosed in the report rather than resolved, because resolving either needs
information only the team has.

