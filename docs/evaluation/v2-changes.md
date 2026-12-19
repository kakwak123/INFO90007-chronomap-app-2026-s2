# Version 2 change specification

Everything participants said, in full, from both halves of the evaluation, grouped by the screen
it applies to, with the item scores behind each point and a detailed specification of what to
change in Figma.

Nothing here is paraphrased. Quotes are verbatim. Spelling and grammar are left exactly as
written, including in the machine transcription, which is marked where it is unreliable.

- Participant codes: [`participants.md`](participants.md)
- Every item score and both open answers per person: [`participant-results.md`](participant-results.md)
- Which tasks could actually be completed in v1: [`task-completability.md`](task-completability.md)
- Finding IDs F1 to F9: the consolidated table in report Section 3.4. F14 and F15 come from the
  1 Nov session and are in [`findings-log.md`](findings-log.md)

Sources: six questionnaire responses (31 Oct to 1 Nov), and six think-aloud sessions (29 Oct to
1 Nov), of which four are transcribed in full in `sessions/`: PT-1 and PT-2 (30 Oct), the 29 Oct
session and the 1 Nov session. Part 1 quotes the 29 Oct and 1 Nov sessions at length and PT-1
and PT-2 more briefly.

**Means.** Every mean below is computed from `data/questionnaire-responses-anonymised.csv` and
states its n: all six rows (n = 6) or the four rows other than PQ-1 and PQ-2 (PQ-3, PQ-4, PQ-5,
PQ-7, n = 4). An earlier version mixed the two bases under tables of all six ratings.

**Code clash.** In this file PT-5 is the 29 Oct session. The 1 Nov session (a recruiter's WhatsApp
voice recording, transcript `sessions/PT-5-2026-11-01-transcript.md`) is called the **1 Nov
session** below. The clash is logged in [`participants.md`](participants.md).

---

# Part 0. What evidence actually exists

Read this before relying on anything below.

| Participant | Method | Evidence available |
| --- | --- | --- |
| PT-1 | Think-aloud, 4:51 (3:42 task run, 1:09 debrief) | **Full transcript**, `sessions/PT-1-2026-10-30-transcript.md`. Findings F1, F2, F4, F5, F6, F7. Audio gitignored. |
| PT-2 | Think-aloud, 3:55 (2:25 task run, 1:30 debrief) | **Full transcript**, `sessions/PT-2-2026-10-30-transcript.md`. Findings F1, F4, F5, F6, F7. Audio gitignored. |
| PT-3 | Think-aloud | No demographics, no date. Dhiraj's write-up (his label PT3) is in `think-aloud-notes.md`: observations and the four debrief answers. |
| PT-4 | Think-aloud | No demographics, no date. Dhiraj's write-up (his label PT4) is in `think-aloud-notes.md`: observations and the four debrief answers. |
| PT-5 | Think-aloud, 3:40 | **Full transcript and audio.** Four findings plus two design-validating results. |
| 1 Nov session | Think-aloud, 2:15 | **Full transcript and audio.** New task wording, current prototype. Two findings (F14, F15). No four-question debrief. |
| PQ-1 to PQ-7 | Questionnaire | Complete item scores and both open answers for all six. PQ-1 and PQ-2's open answers quote PT-1's and PT-2's transcripts and follow the analyst reading in `pt1-pt2-questionnaire-reading.md`; see `participants.md`. |

Durations are the recording lengths in the transcript headers. An earlier version of this table
gave PT-1 as 8:06 and PT-2 as 12:02 and said neither had a transcript; both transcripts are
committed and neither figure is supported by anything in the repository.

Two consequences:

1. **The think-aloud detail below is mostly PT-5.** That is one participant, a partial run on an
   earlier prototype, on a laptop. Weight it accordingly, and do not present PT-5's wording as
   though five people said it.
2. **The per-task completion table in the report (T1 to T5) is entirely empty.** No participant's
   task success, assists, errors or time has been recorded against the five tasks. That is the
   single largest hole in the evaluation data, and it is not something version 2 can fix.

---

# Part 1. The think-aloud sessions, in full

## PT-5, 29 October, 3:40, laptop, engineering student

Transcribed locally with faster-whisper. **The transcript is machine-generated and garbles
interface words**, so it is quoted here with the garbling intact and should be checked against
the audio before any of it reaches the report. `sessions/PT-8-2026-10-29-transcript.md`.

### Task 1: join the session at the clock tower

> **[0:12]** So the first task is to capture sessions is happening right now at the clock tower.
> Join it

> **[0:20]** I am very busy with a lot of things three people are now

> **[0:31]** Okay, I clicked a community because nearby there wasn't anything

> **[0:37]** Clicking the university clock tower for contributors to

They could not find the live session where the design assumes they would look, and reached it
through Community instead. This is finding **F-c**, severity 2, and it is the problem Yong later
demonstrated independently: the clock tower was not in the Live near you list at all.

### The capture-versus-share confusion

> **[0:44]** Request and they share this model. No, that's because it's been done already

> **[0:50]** Share but that doesn't make sense because

> **[0:54]** Because I need to capture it right capture again

Finding **F-d**, severity 2, later recorded as **F9**. On an already-captured landmark, sharing
the existing model and requesting a new capture look alike. They reasoned their way out of it,
but out loud and slowly.

### Through the capture flow

> **[1:06]** I stuck up to any four people clicking on that was created out but it works to send
> assignments

> **[1:16]** Captures I think it's happening now. I think the voice call is happening that folks

> **[1:20]** We'll hold steady and then let's see what it says on the position button

> **[1:27]** And I think I probably hold it in the steady

> **[1:31]** We'll capture a stop capture

> **[1:35]** It looks like everyone this worked upload my videos and then

> **[1:42]** Yeah, people are doing not if I am ready. **There's too many buttons**

### Task 2: the station collision

This is the clearest finding in the session, **F-a**, severity 3, later **F8**.

> **[1:58]** For task two you're in a session and I was as briefed everyone

> **[2:03]** Find out which station you begin and tell me what station

> **[2:08]** So there are for this street station

> **[2:14]** Clean the street station is where I am

> **[2:26]** **I can't continue what I've been to really what is this anyway**

Asked which **station** they had been assigned, they named a **landmark**: Flinders Street
Station, which was in the mock session list. One word, two meanings, on adjacent screens. **Task 2
was not completed.** The word was renamed to "position" before any later session.

### The closing debrief

> **[2:47]** The confusing moments were because there was **so many buttons** and I couldn't find
> out what's happening

> **[2:53]** In this stage, so

> **[2:58]** Even there's **so many buttons** that go moves on to the next button. I think it'd be
> better

> **[3:03]** Screenshot a little bit more simplified

> **[3:28]** Yeah, if there's anything to change I think

> **[3:32]** Yeah, **the screen overall is too busy** and I will go me so I would make it more
> simplified

"Too many buttons" was said **four separate times, unprompted**, and was their answer when asked
what they would change. Finding **F-b**, severity 3, later **F3**.

### Two results that support existing design decisions

**The one-tap callout design was validated, unprompted.** Asked about the voice channel:

> **[3:11]** capturing photos with back friends. Sorry. I would if you use voice channel

> **[3:17]** All you want to use I think **voice channel makes it a lot easier**

> **[3:21]** But in public I think maybe **there's a button that I can press that will be better**

A participant independently asking for a tap instead of speaking aloud in public is direct
evidence for the one-tap callouts, rather than an assertion that strangers find speaking awkward.

**But the stranger premise got a soft answer.**

> **[3:06]** I would join a session if I was interested in

> **[3:11]** capturing photos with back friends.

Friends, not strangers. One data point, and possibly a transcription slip for "with my friends",
but the entire concept rests on strangers cooperating. The questionnaire later said the same
thing in different words (C2 scored 2 by three of six respondents), so it is probably real. *(Note added 10 Dec 2026,
AGY audit: two of those three are PQ-1 and PQ-2, whose ratings have no basis in either recording,
see `participants.md`. On the four independent rows only PQ-5 scored C2 at 2, one of four.)*

## The 1 Nov session, 2:15, student (accounting), aged 22

Recorded by the recruiter as a WhatsApp voice message and transcribed locally. Machine
transcription, not yet checked against the audio. It is the only session on the **new** task
wording (position, and task 3 as the @mapfox scene) and the current prototype, so it is the best
evidence on whether the pre-test fixes worked. Device and the Figma link used are `[confirm]`.

- **T1:** joined without difficulty.
- **T2:** "so i'm 15 meters away from where i'm supposed to be which is the northeast ... i'm gonna
  assume i'm gonna walk there and i'm gonna click i'm in position" **[0:22]**. The position wording
  worked, with no confusion.
- **T3:** understood the scene: "move two meters left aim at the clock face and i'll click ready"
  **[0:45]**. The rewrite worked.
- **T4: failed.** "i'm gonna try to stop capture first **[1:07]** see if that goes anywhere um
  doesn't seem like i can see any 3d model maybe if i go back **[1:16]** ... yeah i cannot see the
  3d model **[1:28]**". Confirmed afterwards: "the only part you couldn't figure out was the fourth
  one" - "yes i could not" **[2:01-2:08]**. This is **F14**.
- **T5:** "i can click his profile i can flag this person and yeah i flagged him not quite sure what
  it does though but i did my part" **[1:47-1:54]**. Completed, but with no sense of what the flag
  did. This is **F15**.

Two results that support existing decisions: the T2 and T3 rewrites need no further change, and
the profile route to flagging is findable.

Caveat: one short session, and the participant was not asked the four debrief questions.

## PT-2, 30 October, 3:55

Transcript `sessions/PT-2-2026-10-30-transcript.md`, machine-made with faster-whisper and not yet
checked against the audio. Timestamps restart at 0:00 for the debrief. PT-2 contributed to F1, F4,
F5, F6 and F7.

On voice versus quick replies, asked directly in the debrief:

> **[debrief 1:07]** quick replies because um for the voice ones um there could be some misunderstandings

> **[debrief 1:15]** and since we're in a diverse culture it could be hard to communicate as well

On the radar and position screens (F6):

> **[debrief 0:13]** were several dots and it said that i was in like the yellow thing or something

> **[debrief 0:21]** you're like the northeast or something but i had no context ...

On joining strangers (F7):

> **[debrief 0:38]** people because first of all i do not like people

> **[debrief 0:56]** some safety hazards in this ...

An earlier version of this section gave PT-2's only surviving line as "something that I can press
that will be better". That line is not in PT-2's transcript. The nearest words in any transcript
are the 29 Oct session's "maybe there's a button that I can press that will be better" (PT-5 in
this file, `sessions/PT-8-2026-10-29-transcript.md`, 3:21), quoted above. If the report attributes
a "press" quote to PT-2, it should be corrected to PT-2's own words.

## PT-1, 30 October, 4:51, laptop

Transcript `sessions/PT-1-2026-10-30-transcript.md`, machine-made and not yet checked against the
audio. Timestamps restart at 0:00 for the debrief. PT-1 contributed to **six of the nine findings**
(F1, F2, F4, F5, F6, F7), more than any other participant, and is the only source for **F2**, the
one-tap replies doing nothing when tapped:

> **[task 2:21]** need a hand

> **[task 2:24]** it doesn't do anything

> **[task 2:26]** even if I click need a hand

> **[task 2:28]** and where the hell am I

On task 3 (F4) and task 4 (F5):

> **[task 1:56]** I do not understand this instruction

> **[task 3:00]** share the model to who, when and how

On purpose and joining (F1, F7):

> **[debrief 0:17]** There was generally no context for any background. I was asked to do something.

> **[debrief 0:35]** Because why would I join it when it's not even paid?

## PT-3 and PT-4

No age, background, device, duration or date. Dhiraj's write-ups of his two sessions (labelled
PT3 and PT4 in his notes, recode pending) are copied into `think-aloud-notes.md` from the team
Google Doc. They are second-hand summaries, not transcripts. On voice, as written there: PT3
"Would use quick replies with strangers and voice only with familiar people"; PT4 "Voice channel
with people I know, hesitant with strangers but depends on safety features".

---

# Part 2. The questionnaire open answers, in full

Both questions were free text. Reproduced complete.

## PQ-1 (SUS 35, phone, 5 minutes, failed task 3)

**Most confusing moment, and on which screen?**

> The whole start: "no context for any background. I was asked to do something." Sharpest points:
> task 3, "I do not understand this instruction for the context" and task 4, "share the model to
> who, when and how?" (screens 18 and 20).

**What would stop you using this at a real landmark?**

> No reason to be there: "why would I join it when it's not even paid?" and "I don't know what is
> the benefit for me".

*PQ-1 and PQ-2's open answers are not independent. The quoted speech is PT-1's and PT-2's, from
their committed transcripts, and the wording around it follows the analyst reading in
`pt1-pt2-questionnaire-reading.md` nearly word for word. How the two rows got into the sheet is
not recorded; see `participants.md`. An earlier version of this note said they were entered from
a spoken debrief, which no record here supports.*

## PQ-2 (SUS 42.5, phone, 6 minutes)

**Most confusing moment, and on which screen?**

> the position and radar screens: "several dots", "the yellow thing", "you're like the northeast",
> but "I had no context" (screens 11 and 14).

**What would stop you using this at a real landmark?**

> Safety and strangers: "I do not like people", "some safety hazards", and voice could cause
> "misunderstandings"

## PQ-3 (SUS 80, laptop, 3 minutes)

**Most confusing moment, and on which screen?**

> I found it confusing when clicking next immediately went from the tutorial screen to the main
> app. I did not get the time to process whether there were more pages to the tutorial screen or
> not.

**What would stop you using this at a real landmark?**

> Nothing. The app seems fun to use.

## PQ-4 (SUS 92.5, phone, 7 minutes)

**Most confusing moment, and on which screen?**

> I found the procedure of reporting the security risk the most confusing because I assumed that
> the flag icon was meant either for bookmarking my progress or simplifying retracing steps for
> editing/retracting. But I think this might be mostly because I'm not very tech-savvy (even in
> comparison to people of my age, so it's not a generational knowledge gap). The other confusions
> were results of me forgetting the starting instructions to (1) move on when stuck and (2) the
> current interface needs scrolling.

**What would stop you using this at a real landmark?**

> If I'm reasonably reassured that any security risks are minimal (eg: that people's
> identities/whereabouts are completely secure and not just nominally "unidentifiable" with only
> their eyes covered; that people can't be tracked when on voice call), I would probably be a
> regular user. The interface being slightly unintuitive at first will most probably not be a
> deal-breaker for me, as long as this program continues development in its current niche (which
> in my understanding, is a platform for people to collectively record locations).

## PQ-5 (SUS 42.5, phone, 16 minutes)

**Most confusing moment, and on which screen?**

> Joining a session, how a session even begins, or even understanding where I was based on the
> university clock tower rally interface?

**What would stop you using this at a real landmark?**

> I would not be comfortable either sharing my location or turning on my microphone and sharing it
> to strangers.

## PQ-7 (SUS 50, phone, 10 minutes)

**Most confusing moment, and on which screen?**

> Nothing really confused me

**What would stop you using this at a real landmark?**

> i did't found anything that that will stop me using this at any point

*PQ-7 answered 4 or 5 to every scale item, agreeing both that the system is easy to use and that
it is cumbersome. Read these answers in that light.*

---

# Part 3. Screen by screen

Each section gives the evidence from both methods, then the specification.

---

## 01 Onboarding: how it works

### Evidence, questionnaire

Three of six named the opening as their most confusing moment.

PQ-1:

> The whole start: "no context for any background. I was asked to do something."

PQ-3, who otherwise scored 80 and said nothing would stop them using it:

> I found it confusing when clicking next immediately went from the tutorial screen to the main
> app. I did not get the time to process whether there were more pages to the tutorial screen or
> not.

PQ-5:

> Joining a session, how a session even begins...

### Evidence, think-aloud

Finding **F1**, severity 3, from PT-1 and PT-2: no plain-language explanation of what the app is
for or why to take part, before the first task.

PT-5, two seconds into task 1, before touching anything:

> **[0:20]** I am very busy with a lot of things three people are now

### Supporting scores

C1 is "I understood what ChronoMap 3D is for before I had to do anything."

| | PQ-1 | PQ-2 | PQ-3 | PQ-4 | PQ-5 | PQ-7 |
| --- | --- | --- | --- | --- | --- | --- |
| C1 | **1** | **2** | 3 | 5 | **2** | 5 |

Three of six scored 2 or below. PQ-1 scored the minimum possible. *(Note added 7 Dec 2026, AGY audit: PQ-1
and PQ-2's ratings have no basis in either recording, see `participants.md`; on the four
independent rows one of four scored 2 or below.)* SUS item 10, "I needed to learn
a lot of things before I could get going", is one of the three weakest items in the set.

### Specification

1. Add a **purpose line** as the first thing on 01, before any instruction or control. One
   sentence in plain language: what the app is for and what the person ends up with. Not a feature
   list.
2. Add a **progress indicator** to onboarding: dots, or "1 of 3". PQ-3's complaint is that Next
   gave no sense of how much remained, so arriving in the app felt like an error.
3. Make the final onboarding step say explicitly that it is the last one.
4. Repeat the purpose in one short line on **02 Home**, since somebody who skips onboarding
   currently gets no second chance at it.

---

## 02 Home and discovery

### Evidence, questionnaire

PQ-1, in full, on what would stop them:

> No reason to be there: "why would I join it when it's not even paid?" and "I don't know what is
> the benefit for me".

### Evidence, think-aloud

PT-5 could not find the live session at all:

> **[0:31]** Okay, I clicked a community because nearby there wasn't anything

Finding **F-c**, severity 2. The task asks them to join a session happening now at the clock
tower; it was not in Live near you, so they reached it through Community. Yong independently
confirmed this by clicking through: "That's not apparent on our join screens at all."

On willingness, PT-5:

> **[3:06]** I would join a session if I was interested in
> **[3:11]** capturing photos with back friends.

Friends, not strangers.

Finding **F7**, severity 2, reluctance to join strangers, raised by PT-1, PT-2 and PT-5. Deferred
in the report as a concept risk rather than a screen fix.

### Supporting scores

C2 is "I would be willing to join a capture session with people I do not know."

| | PQ-1 | PQ-2 | PQ-3 | PQ-4 | PQ-5 | PQ-7 |
| --- | --- | --- | --- | --- | --- | --- |
| C2 | **2** | **2** | 3 | 5 | **2** | 5 |

C6, "receiving the 3D model and a badge would make me want to take part again", ties with C4 for
the **highest** custom item at 3.50 across all six (n = 6), and is the highest alone at 4.25 on the
four rows other than PQ-1 and PQ-2 (n = 4). The reward is among the best-received parts; it is not
visible early enough to answer "why would I join".

### Specification

1. Keep the University Clock Tower in **Live near you** and make the card clickable. This was
   fixed after the 29 October call but is the reason PT-5's task 1 went the wrong way.
2. On the session card, state **what the participant gets**: the finished 3D model, a contribution
   score, a badge. At present this appears only after capture, by which point the question has
   been answered badly.
3. Do not try to solve all of F7 here. Safety belongs in the privacy section; this is the benefit
   half only.

---

## 22 Landmark page: capture versus share

### Evidence, think-aloud

PT-5, working through an already-captured landmark:

> **[0:44]** Request and they share this model. No, that's because it's been done already
> **[0:50]** Share but that doesn't make sense because
> **[0:54]** Because I need to capture it right capture again

Finding **F-d**, severity 2, recorded as **F9**. Deferred in the report as "not on a task path,
seen once".

### Specification

1. Distinguish **share this model** from **request a new capture** by placement and weight, not
   only wording. They currently read as alternatives of the same kind.
2. Say what a new capture is for on an already-captured landmark: a different condition, a later
   date, a changed building.
3. Low priority: one participant, off the task path. Worth doing only after items 1 to 5 in the
   work order.

---

## 09P Rally, participant view

### Evidence

PQ-5:

> Joining a session, how a session even begins, or even understanding where I was based on the
> university clock tower rally interface?

"Where I was" is about session state, not geography: they could not tell what stage of the process
the screen represented.

PT-5, on the rally:

> **[1:06]** I stuck up to any four people clicking on that was created out but it works to send
> assignments

### Specification

1. Add a line stating **what is happening and what happens next**: who is here, what the session
   is waiting for, what to do meanwhile.
2. 09P has no sensible onward control. The only route forward is **Share rally link**, which no
   participant would tap to proceed. Either make the waiting status an active **Continue** once
   quorum is met, or have the screen advance when the host starts.

Point 2 is a **wiring correction, not an evaluation finding**. It was introduced while making task
2 reachable at all. Keep it out of Section 3.5.

---

## 11 Your position, and 14 Filming: the coverage radar

### Evidence, questionnaire

PQ-2, in full:

> the position and radar screens: "several dots", "the yellow thing", "you're like the northeast",
> but "I had no context" (screens 11 and 14).

### Evidence, think-aloud

Finding **F6**, severity 2, from PT-1 and PT-2: radar dots, colours and the position wording make
no sense without context. **Still marked open** in the report, with a team decision pending on
whether to add a legend or defer.

PT-5 never reached a working reading of the radar; task 2 ended in the station collision first.

### Supporting scores

C4 is "the coverage radar made it clear where I should stand and what was still missing."

| | PQ-1 | PQ-2 | PQ-3 | PQ-4 | PQ-5 | PQ-7 |
| --- | --- | --- | --- | --- | --- | --- |
| C4 | **2** | 3 | 4 | 3 | 4 | 5 |

C4 averages 3.50 across all six (n = 6), tied with C6 for the highest custom item, and 4.00 on
the four rows other than PQ-1 and PQ-2 (n = 4), so it is not the worst item. PQ-2's answer shows what that number hides: they
described the radar's components accurately and still did not know what it meant.

### Specification

1. Add a **legend**: what a green dot means, what the amber dot means, what the rings represent.
2. **Name the amber dot in words** next to the radar, not only in the heading.
3. Keep the written position line ("You: the north-east arch"); it is what made task 2 completable.
4. For the report: because the position is printed as text, task 2 tests whether somebody can read
   **a label**, not the radar. The success criterion should say so rather than implying more.

The radar is the main visual evidence for the coordination claim, so leaving it unreadable weakens
the design argument and not only the usability score.

---

## 10 and 11 Briefing: the word "station"

### Evidence, think-aloud

PT-5, the clearest finding in the whole evaluation, **F-a** then **F8**, severity 3:

> **[2:03]** Find out which station you begin and tell me what station
> **[2:08]** So there are for this street station
> **[2:14]** Clean the street station is where I am
> **[2:26]** I can't continue what I've been to really what is this anyway

The prototype used *station* for an assigned position; the mock session list contained Flinders
Street Station as a place. **Task 2 was not completed.**

### Specification

Already fixed: renamed to "position" across the prototype, task sheets and report, and the
landmark ending in "Station" was removed from the discovery list.

**Tested since the rename:** PT-1 and PT-2 (30 Oct) and the 1 Nov session all worked from the
"position" wording ("find your position and tell the host you are ready" in both 30 Oct
transcripts), and the 1 Nov session read it with no confusion (see above). What has not been
retested is the version 2 briefing screen. *(Corrected 2 Dec 2026 (AGY audit): this said the replacement word had never
been tested with anyone, which the committed transcripts contradict.)*

---

## 14 and 15: capture and host callouts

### Evidence, think-aloud

PT-5, unprompted, during capture:

> **[1:42]** Yeah, people are doing not if I am ready. **There's too many buttons**

And in the debrief:

> **[2:47]** The confusing moments were because there was so many buttons and I couldn't find out
> what's happening
> **[2:58]** Even there's so many buttons that go moves on to the next button
> **[3:32]** the screen overall is too busy and I will go me so I would make it more simplified

Four separate unprompted mentions, and their closing answer. Finding **F-b**, then **F3**,
severity 3.

On voice, PT-5:

> **[3:17]** I think voice channel makes it a lot easier
> **[3:21]** But in public I think maybe there's a button that I can press that will be better

That is one participant. PT-2, asked directly, chose quick replies over voice (debrief 1:07):

> quick replies because um for the voice ones um there could be some misunderstandings

PT3 and PT4 in Dhiraj's notes would use voice only with people they know. An earlier version of
this section quoted "something that I can press that will be better" as PT-2's line, directly
under PT-5's, as if two people had said it. It is not in PT-2's transcript; it is a misquote of
PT-5's line above.

Finding **F2**, severity 3, from PT-1: the one-tap replies did nothing when tapped.

### Supporting scores

C3 is "I would be comfortable joining the voice channel during a capture." Tied with C5 for the
**lowest** custom item: 2.67 across all six (n = 6), 3.00 on the four rows other than PQ-1 and
PQ-2 (n = 4).

| | PQ-1 | PQ-2 | PQ-3 | PQ-4 | PQ-5 | PQ-7 |
| --- | --- | --- | --- | --- | --- | --- |
| C3 | **2** | **2** | **2** | 3 | **2** | 5 |

Four of six scored 2. Only PQ-7, the straight-line respondent, scored above 3. *(Note added 10 Dec
2026, AGY audit: two of the four are PQ-1 and PQ-2, see `participants.md`; on the four independent
rows two of four, PQ-3 and PQ-5, scored 2.)*

PQ-2 on voice:

> voice could cause "misunderstandings"

### Specification

1. **Wire the one-tap replies.** Of the five think-aloud participants, three preferred a tap to
   speaking (PT-5 unprompted; PT-2 when asked; PT3 in Dhiraj's notes, with strangers), PT4 would
   use voice only with people they know, and PT-1 did not answer the question. Four of six
   questionnaire respondents scored voice comfort (C3) at 2 (two of four on the independent rows;
   note added 10 Dec 2026, AGY audit, PQ-1 and PQ-2 are not independent, see `participants.md`).
2. Make the replies **visible during capture**, not behind a menu. The point is that somebody
   holding a camera can answer without stopping.
3. **Reduce the capture and briefing screens to one primary action each** and demote the rest.
   This is Nielsen's aesthetic and minimalist design, and it is the change PT-5 asked for four
   times. "Hold steady" has already been removed and photo upload made automatic; continue.
4. Make the voice channel visibly **optional**. At present joining reads as the expected path.
5. The host callout only appears after the participant taps "Hold steady", so a participant has to
   summon the message they are meant to be responding to. Either have the callout arrive on a
   timer, or reword task 3 to match what the prototype does.

---

## 18 Artifact and 20 Share

### Evidence, questionnaire

PQ-1, naming the screens:

> task 4, "share the model to who, when and how?" (screens 18 and 20)

### Evidence, think-aloud

Finding **F5**, severity 3, from PT-1 and PT-2: sharing was unclear, both who receives it and
where the exact-location control is.

PT-5 reached the artifact screen but the session ended at task 2:

> **[1:46]** View souvenirs in school

(garbled; the control is "View souvenir and score")

In version 1 **task 4 could not be completed at all**: screen 20's only wired control returned to
18, so the flow looped, and no location toggle was reachable.

### Supporting scores

C5 is "I trusted that faces and exact locations would be protected when sharing." Tied with C3
for the **lowest** custom item: 2.67 across all six (n = 6), 3.00 on the four rows other than PQ-1
and PQ-2 (n = 4). PQ-1 and PQ-2's C5 ratings have no basis in either recording (see
`participants.md`).

| | PQ-1 | PQ-2 | PQ-3 | PQ-4 | PQ-5 | PQ-7 |
| --- | --- | --- | --- | --- | --- | --- |
| C5 | 3 | **1** | **2** | 3 | **2** | 5 |

PQ-2 scored the minimum possible.

### Specification

1. Add a **working location toggle** on 20, with the two states visibly different.
2. Add a **completion state**: a posted or shared confirmation, so the task ends somewhere.
3. State **who receives** the shared model before it is shared. PQ-1 asked "to who, when and how",
   and the screen answers none of the three.
4. Show **what is hidden** when location is off, rather than asserting it is protected.
5. On 18, "View souvenir and score" currently jumps to Home. Point it at the souvenir screen.

Items 1, 2 and 5 are **corrections**. Items 3 and 4 come from the evaluation and belong in
Section 3.5.

### Added 1 Nov: F14, the finished model cannot be found after capture

The 1 Nov session reached task 4 on the current prototype, after the share states were wired
(Corrected 2 Dec 2026 (AGY audit): this said "share screens (20b to 20d)"; `figma-state-of-record.md` says no screens
exist under those names), and still failed: "i cannot see the 3d model" **[1:28]**. After tapping Stop capture
the participant went back and searched, and gave up. So the loop in version 1 is fixed, but the
route from the end of capture to the finished model is not findable. Severity 3, one participant,
and it ended the task.

Specification:

6. After Stop capture, go **directly to the finished model** (or show a clear "View your 3D model"
   button on the finish screen), so no search is needed.
7. Name the model the same way in the task, on the finish screen and on 18, so the participant's
   search words match the label.
8. **Check first** whether the model appears only after a timer that runs in Present mode. If the
   participant used the design view, the timers never ran and this may be a test-setup fault,
   not a design fault. Record which link was used before counting it as a design finding.

---

## 26 and 14a: flagging a participant

### Evidence

PQ-4, in full:

> I found the procedure of reporting the security risk the most confusing because I assumed that
> the flag icon was meant either for bookmarking my progress or simplifying retracing steps for
> editing/retracting. But I think this might be mostly because I'm not very tech-savvy (even in
> comparison to people of my age, so it's not a generational knowledge gap).

PQ-4 scored **92.5**, the highest of the six, and still misread the control. That makes it an icon
problem rather than a comprehension problem. Their own explanation blames their tech-savviness,
but flag-means-bookmark is a widely held convention, not a personal quirk.

### Specification

1. Change the **flag icon** or label it. A flag commonly means "save for later". Alternatives: a
   shield, a person-with-exclamation, or a plain text label "Report".
2. Keep the three stated reasons on 14a; nobody complained about them.
3. Resolve the inconsistency: two flagging routes exist, 14 to 14a to 14b, and 13 to 26.
   Participants who find the second take a different path from everyone else. Decide which is
   canonical.

### Added 1 Nov: F15, no sign of what a flag did

The 1 Nov session found the profile route and flagged the other participant, then said: "not quite
sure what it does though but i did my part" **[1:54]**. The task was completed, but the screen did
not tell them what the flag did. Severity 2, one participant.

Specification:

4. After flagging, show a **confirmation** that says what happens next (for example "Reported. The
   host and moderators will review this person.") and a way to undo.
5. Label the control **Report** so the action and the result use the same word.

---

## Privacy, safety and voice, across screens

The largest single theme, crossing several screens.

### Evidence, in full

PQ-5:

> I would not be comfortable either sharing my location or turning on my microphone and sharing it
> to strangers.

PQ-2:

> Safety and strangers: "I do not like people", "some safety hazards", and voice could cause
> "misunderstandings"

PQ-4, who names a testable bar rather than a feeling:

> If I'm reasonably reassured that any security risks are minimal (eg: that people's
> identities/whereabouts are completely secure and not just nominally "unidentifiable" with only
> their eyes covered; that people can't be tracked when on voice call), I would probably be a
> regular user.

PT-5, choosing friends over strangers:

> I would join a session if I was interested in capturing photos with back friends.

### Supporting scores

The two lowest custom items are both in this theme:

| Item | Mean, all six (n = 6) | Mean without PQ-1 and PQ-2 (n = 4) |
| --- | --- | --- |
| C3, comfortable joining the voice channel | **2.67** | **3.00** |
| C5, trusted faces and exact locations would be protected | **2.67** | **3.00** |
| C6, model and badge would bring me back | 3.50 (highest, tied with C4) | 4.25 (highest) |

The pattern is consistent across both methods: **the reward is attractive, the social and privacy
exposure is not.** That is the central tension in the concept, and the design has to answer it
visibly.

### Specification

1. On the rules or safety screen, state the **anonymisation standard** concretely: faces and
   licence plates removed from the source photographs before reconstruction, not blurred eyes on
   the finished model. This is exactly the distinction PQ-4 drew.
2. State that **voice does not expose location or identity**, and that it can be left off.
3. Make voice **opt-in** in appearance as well as in fact.
4. Before any share, show a **preview of what others will see**, including whether exact
   coordinates are attached.
5. These are design answers to a concept-level objection. F7 was deferred for good reason: no
   screen makes a stranger want to meet strangers. But the privacy half is answerable and is
   currently not answered.

---

## Interface mechanics

### Evidence

PQ-4:

> The other confusions were results of me forgetting the starting instructions to (1) move on when
> stuck and (2) the current interface needs scrolling.

### Specification

1. Audit every frame for content below the fold. Where scrolling is needed, signal it: a cut-off
   element at the bottom edge, or a scroll indicator.
2. The briefing and moderator screens are the tallest in the file and the most likely to hide
   content.

---

# Part 4. The contrary evidence

Worth holding in view so version 2 does not overcorrect.

PQ-3, who scored 80:

> Nothing. The app seems fun to use.

PQ-7, who scored 50 but answered every item at 4 or 5:

> Nothing really confused me

> i did't found anything that that will stop me using this at any point

Scores ran **35, 42.5, 42.5, 50, 80, 92.5**. Two respondents found the prototype genuinely
straightforward. The problems above are real and repeated but not universal, and the spread itself
(35 to 92.5 on the same build, standard deviation 23.4) is the most interesting single result of
the evaluation.

A plausible reading, which the report should offer cautiously rather than assert: the people who
scored low are the ones who could not work out **why** the app existed, and the people who scored
high got past that quickly. PQ-1 scored C1 at 1 and SUS at 35; PQ-4 scored C1 at 5 and SUS at
92.5. *(Note added 7 Dec 2026, AGY audit: PQ-1's ratings are not independent evidence; no recording
asks a SUS or C1 question and the row tracks `pt1-pt2-questionnaire-reading.md`, see
`participants.md`. Without them the pattern is weaker: PQ-7 also scored C1 at 5 but SUS at 50.)* If that holds, the purpose line on screen 01 is the highest-leverage change in this
document, not the most obvious one.

---

# Part 5. Work order

Ordered by weight of evidence, not by effort.

| | Screens | Change | Evidence | Type |
| --- | --- | --- | --- | --- |
| 1 | 18, 20 | Location toggle, completion state, say who receives it | F5 sev 3; task 4 impossible in v1; C5 lowest | Correction + improvement |
| 2 | 01, 02 | Purpose line, onboarding progress, state the payoff | F1 sev 3; 4 participants; C1 scored 1 and 2 (the 1 is PQ-1, not independent; on the four independent rows only PQ-5 scored C1 below 3; note added 10 Dec 2026, AGY audit) | Improvement |
| 3 | 14, 15 | Wire one-tap replies; one primary action per screen | F2 and F3 sev 3; 3 of 5 think-aloud preferred a tap; C3 lowest | Correction + improvement |
| 4 | Rules, 20 | State the anonymisation standard concretely | PQ-4's named bar; C5 lowest | Improvement |
| 5 | 11, 14 | Radar legend, amber dot named in words | F6, still open; PQ-2 | Improvement |
| 6 | 09P | A real onward control | Wiring defect | Correction |
| 7 | 26, 14a | Flag icon or label; one canonical flagging route | PQ-4, the highest scorer | Improvement |
| 8 | 10, 11 | Retest the version 2 briefing with a participant | "Position" was met by PT-1, PT-2 and the 1 Nov session (corrected 2 Dec 2026; this said never tested) | Verification |
| 9 | All | Scroll affordance audit | PQ-4 | Improvement |
| 10 | 22 | Separate share from request-a-capture | F9, one participant, off task path | Improvement |
| 11 | 14 end, 18 | Direct route from Stop capture to the finished model; check Present mode first | F14 sev 3, 1 Nov session, ended task 4 | Correction + improvement |
| 12 | 26, 14a | Confirmation after a flag, saying what happens next | F15 sev 2, 1 Nov session | Improvement |

**Keep corrections and improvements separate when writing Section 3.5.** The rubric credits
changes the evaluation produced. A link wired wrongly, or a task that was impossible to complete,
teaches nothing about the design and belongs in the limitations as an instrument fault. Yong made
this point in the 29 October call and it still applies: "content errors can't be a design fix."

---

# Part 6. What to retrieve before the report is finished

1. **A check of the PT-1 and PT-2 transcripts against the audio.** Both transcripts are committed
   (`sessions/PT-1-2026-10-30-transcript.md`, `sessions/PT-2-2026-10-30-transcript.md`) but are
   machine-made and unchecked. PT-1 is the sole source for F2.
2. **How PQ-1 and PQ-2 got into the sheet.** Their open answers quote the PT-1 and PT-2
   transcripts; see `participants.md`.
3. **PT-3 and PT-4's dates and devices.** Dhiraj's notes for both are in `think-aloud-notes.md`.
4. **The per-task completion data for T1 to T5**, for every participant. The table in the report
   is entirely empty, and without it there is no task success rate to report at all.

Item 4 is the most serious. It is the core quantitative output of an observation study, and the
rubric asks for findings the evaluation produced.

---

# Part 7. Accessibility remediation, 1 November

Added after the main compilation above. This part is not participant feedback: it came from an
audit of the prototype against the four design frameworks Section 2.3 of the report claims to
have used. Two of the four held up. Two did not, and both are fixed here. *(Corrected 7 Dec 2026, AGY audit:
only the recognition-rather-than-recall gap (7.1) is fixed. WCAG 2.1 AA (7.2) still has failing pairs,
see the 2 Dec note there, and 7.4 states that tap targets (114 of 161 under 44pt) were not fixed.)*

## 7.1 The false claim: recognition rather than recall

Section 2.3 cites Nielsen's sixth heuristic, **recognition rather than recall**, as a framework
the design follows. On the filming screens it did not. A participant arriving at `14 Filming` was
expected to remember which position the host had given them on screen `11`, two screens earlier,
with nothing on the capture screen to remind them. That is recall, and the report was claiming the
opposite.

**Fixed.** `14 Filming` and `14 v2 Filming` now carry a position line as the first element of the
body, above everything else:

> Your position: the north east arch

On `accent/amberSoft` at 8px radius, 12px horizontal padding, inserted at index 0 of the body
stack. Amber is correct here under the existing rule, because the position is an instruction from
the host and the host is what amber means. Verified on both screens: present, `clipped: false`,
frame height unchanged at 844.

**For the report.** This is the one place where the audit found Section 2.3 asserting something
the artefact did not do. It is worth saying in 3.5 that the claim was checked rather than assumed,
and that checking it produced a change. That is a stronger sentence than listing four frameworks
and leaving a reader to verify them.

## 7.2 WCAG 2.1 AA contrast

Eleven foreground and ground pairs were measured against the thresholds that actually apply:
**4.5:1 for normal text**, and **3:1 for non-text that carries meaning** (UI components, state
indicators). Decorative colour has no threshold. Ten of the eleven now pass. The eleventh is a
deliberate exception, recorded below with its reasoning.

*Corrected 2 Dec 2026 (AGY audit):* recomputed with the WCAG 2.1 relative-luminance formula, `text/dim` `#676B75` on
`bg/surfaceAlt` `#EDEBE6` is **4.48:1**, so it still fails 4.5:1 and "ten of the eleven" is not
supported as written. `state/live` `#C34437` is 4.58 on `bg/base` but **4.20** on `liveSoft`,
which is where the app's live tone puts it. In `src/`, `amber` is still used as text and icon
colour on `amberSoft` (2.36:1) and behind white text (2.70:1), and none of `thin`, `amberInk`,
`location` or `locationSoft` is used yet; the token values were added, not applied.
*Updated 9 Dec 2026 (AGY audit, rechecked against `main` at `bb787b5`, after PR #7):* the `src/`
sentences of the 2 Dec note no longer hold in full. `amberInk` is now used (the `accent` tone, the
amber `Thumb`, the amber `Btn` pressed state, and icons on `briefing.tsx`, `home.tsx`,
`landmark.tsx`, `notifications.tsx` and `station.tsx`), `location` draws the focus ring in
`kit.tsx`, and the amber pairs are fixed: `amberInk` on `amberSoft` is **4.84** and the amber `Btn`,
amber `Avatar`, `capture.tsx` and `coverage-host.tsx` put `text` `#15171C` on `amber` (**6.65**)
instead of white. `Note` and `Tabs` no longer sit on `surfaceAlt`. Only `thin` and `locationSoft`
remain unused. The text pairs in `src/` that still fail 4.5:1 are: `success` `#2E7D5B` on
`successSoft` `#E3F1EA`, **4.29** (the `good` Pill tone); `live` on `liveSoft`, **4.20** (the `live`
Pill tone); `textDim` on `liveSoft`, **4.48** (body text in the live Card on `conflict.tsx`); and
`textDim` on `surfaceAlt`, **4.48** (the disabled `Btn`, and the ghost `Btn` while pressed).
*Corrected 10 Dec 2026 (AGY audit, checked against `main` at `196dc2a`): that list was not every
failing pair. `textDim` on `surfaceAlt` (4.48) also appears on the ghost `Btn` while hovered and on
the inactive `NavBar` items while pressed or hovered. Non-text indicators that carry meaning and
fail 3:1: the amber fill of the `Bar` on `landmark.tsx` against its `placeholder` track (**2.03**),
and `borderStrong` on the "thin" `LegendDot` on `briefing.tsx` and `coverage.tsx` (1.68 on `bg`)
and on the pending-step icon on `processing.tsx` (1.83 on `surface`).*
*Corrected 19 Dec 2026 (AGY audit, checked against `main` at `a4a81e7`): the 10 Dec list still left
out the element this section started from. The radar's own "thin" dots (`Radar` in `kit.tsx`) are a
`surface` fill with a 2px `borderStrong` ring on the `surface` disc, **1.83**, so they fail 3:1 in
the app as well. `thin` `#908D87` would clear it (3.31 on `surface`) but is not applied.
Separately, the text above says eleven pairs were measured while the report's section 2.3 says 16
failing pairs were fixed and the table below has six rows; no record in this repository reconciles
those counts (see 7.4).*
`textDim` on `placeholder` `#E2DFD8` (4.01) now appears only as icon colour, where the 3:1 non-text
threshold applies.

Each failing colour was walked toward black until it cleared its ratio, which keeps the hue and
so keeps the design recognisable. No hue was changed and no new colour family was introduced.

| Token | Before | After | Ground | Threshold | Ratio |
| --- | --- | --- | --- | --- | --- |
| `text/dim` | `#6B6F7A` | `#676B75` | `bg/surfaceAlt` | 4.5 text | 4.22 to **4.48**, still fails (corrected 2 Dec 2026; this said 4.50) |
| `state/live` | `#D94C3D` | `#C34437` | `bg/base` | 4.5 text | 3.81 to **4.58** (corrected 2 Dec 2026; this said 4.56. On `liveSoft` it is 4.20, see the note above) |
| `accent/location` | `#007AFF` | `#0071ED` | `bg/surface` | 4.5 text | 4.02 to **4.58** (corrected 2 Dec 2026; this said 4.56) |
| `accent/amberInk` | *(new)* | `#955B1E` | every ground | 4.5 text | **4.65** (corrected 19 Dec 2026: 4.65 is the lowest across the system grounds other than `placeholder`, reached on `surfaceAlt` and `liveSoft`; on `placeholder` `#E2DFD8` it is 4.16. In `src/` it is drawn as a foreground only on `amberSoft` (4.84) and `surface` (5.54), never on `surfaceAlt`, `liveSoft` or `placeholder`. Added 20 Dec 2026: "system grounds" here means the opaque ones; the translucent `locationSoft` is 4.3 at best, blended over `surface`, and is not used in `src/`) |
| `state/thin` | *(new)* | `#908D87` | `bg/base` | 3.0 non-text | **3.02** |
| `line/strong` | `#C3BFB6` | *unchanged* | `bg/base` | none | 1.68 |

Two of those rows are the interesting ones, because in both cases the obvious fix was wrong.

**`line/strong` was nearly broken by fixing it.** The failing element was the "needs photos" dot
on the coverage radar, which was bound to `line/strong`. Darkening the token would have cleared
3:1, and it would also have darkened **25 borders** across the file, because the same token draws
every hairline. The borders are decoration and WCAG sets no threshold for them; the dot carries
meaning and does need 3:1. So the token was left alone and a second token, **`state/thin`**, was
created for the meaning. The ten fills that were using `line/strong` to say something were
rebound to it. Counted before the change: 25 stroke bindings, 10 fill bindings.

**`accent/amber` was not darkened.** At 2.47:1 on the paper ground it fails as text by a wide
margin. It is also the brand colour, it appears on every screen, and in every current use it is a
*fill* sitting behind dark text, which WCAG does not govern. Darkening it would change the
identity of the whole prototype to fix a problem it does not have. Instead **`accent/amberInk`**
was added for the cases where amber itself has to be read: an icon, a word, a number.
The token's description in Figma says so, so the next person does not have to rediscover it.
*Note added 6 Dec 2026 (AGY audit): this paragraph describes the Figma file, which the repository
cannot show. It is not true of the Expo app: in `src/`, `amber` sits behind white text (2.70:1,
the amber `Btn`, `Avatar`, `capture.tsx` and `coverage-host.tsx`) and is used as text and icon
colour on `amberSoft` (2.36:1) and on light grounds, and `amberInk` is not used. See the 2 Dec
note above.* *Updated 9 Dec 2026: on `main` at `bb787b5` this is out of date. The app now follows
the paragraph for text: `amber` sits behind dark `text` (6.65:1) and `amberInk` is used where
amber has to be read. `amber` is still a meaningful non-text fill in three places (the Radar "me"
dot, the `Bar` on `landmark.tsx` and the Host `LegendDot` on `briefing.tsx`), where it is 2.70:1
on `surface` and 2.47:1 on `bg`, below 3:1. See the 9 Dec note in 7.2.* *Corrected 10 Dec 2026:
the `Bar` fill sits on the `Bar`'s own `placeholder` track, where it is **2.03:1**; see the 10 Dec
note in 7.2.*

## 7.3 Both sides of the mirror

`CLAUDE.md` requires `src/ui/theme.ts` and the Figma `ChronoMap Tokens` collection to change
together. Both were changed. In code: `textDim`, `live`, `location` and `locationSoft` took the
new values, and `amberInk` and `thin` were added with the reasoning above as comments.
`borderStrong` is untouched. The collection is now 36 variables.

## 7.4 What this does not fix

Stated plainly so it is not mistaken for a complete pass.

- **Tap targets.** 114 of 161 controls measure under 44pt. Section 2.3 carries a
  `[DECIDE: Apple HIG or Material 3]` marker on this, and neither standard can be claimed: 44pt
  is Apple's floor and 48dp is Material's, and the prototype clears neither for most of its
  controls. This is a wording problem in the report, not something to be fixed by resizing 114
  controls. **The sentence should say what the measurement found.**
- **The WCAG sentence in Section 2.3** currently says 16 failing pairs were corrected by
  darkening the foreground only. That is not what happened: one pair was corrected by splitting a
  token in two, one was deliberately left failing, and the audit that produced this part found
  five more pairs after that sentence was written. It needs rewriting against the table above.
- **`line/strong` still measures 1.68:1** and that is the intended end state, not an outstanding
  item. If a future screen uses it to carry meaning, that use needs `state/thin`.

## 7.5 A correction to 7.2, found by building something with it

`accent/amberInk` was first set to `#9F6121` and recorded above as clearing 4.5:1. That
measurement was taken against `bg/base` alone, which is the mistake: a token is only safe if it
clears its threshold on **every** ground it can land on.

The first element built with it, the reply confirmation on `14c v2`, sits on `bg/surfaceAlt`,
where `#9F6121` measures **4.19:1** and fails. The pack cards rendered for the appendix put the
same colour on `accent/amberSoft`, where it measures **4.37:1** and also fails. Both were shipped
believing the token had passed.

*Note added 6 Dec 2026 (AGY audit): `figma-state-of-record.md` (1 Nov, checked in the live file)
counts three version 2 screens, `01 v2`, `02 v2` and `14 v2`, and no `14c v2`. The 4.19:1 figure
is correct for `#9F6121` on `#EDEBE6` (recomputed: 4.191), but the screen named here as the first
use is not in the file as recorded. Reconcile against the live file before citing it.*

The token is now `#955B1E`, measured against four grounds:

| Ground | Ratio |
| --- | --- |
| `bg/surface` | 5.54 |
| `bg/base` | 5.08 |
| `accent/amberSoft` | 4.84 |
| `bg/surfaceAlt` | **4.65** |

*Corrected 20 Dec 2026 (AGY audit): the sentence above the table used to read "measured against
all four grounds it can appear on". Four grounds were measured, but the system has more.
Recomputed with the WCAG 2.1 formula, `#955B1E` is also 4.76 on `successSoft`, 4.71 on `inkSoft`
and 4.65 on `liveSoft`, and it is **4.16 on `placeholder` `#E2DFD8`, which fails**. The last soft
tint, `locationSoft`, is `rgba(0,113,237,0.18)` and has no ratio of its own. Blended over each
opaque ground it gives 4.3 over `surface`, 4.0 over `bg`, 3.7 to 3.8 over `surfaceAlt` and the
four opaque soft tints, and 3.3 over `placeholder` (one decimal: the second moves with whether
the blend is rounded to 8 bits first), so **it fails over every one**. Nothing in `src/` draws `#955B1E` on `placeholder`
or uses `locationSoft` at all, so nothing fails today, but the token does not clear on every
ground it could land on.*

Worth carrying into the report's limitations rather than hiding: the audit in 7.2 was run
pair by pair against the ground each colour happened to be on at the time, which is why this
survived it. A token-level audit asks a different question, which is the one that matters: what
is the worst ground this can land on.
