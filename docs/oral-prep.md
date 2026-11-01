# Oral assessment prep - Thu 5 Nov

Individual, in person, Melbourne Connect. Two to three minutes per person by the lecturer's
account, five by our run sheet, so prepare for five. It moderates the 50% project mark as a
**multiplier**: the report sets the ceiling, Thursday decides what fraction of it you keep.

The examiner is checking two things: that you contributed, and that you can explain what is in
the report. Not that you can recite it.

These questions are invented, not leaked. They are built backwards from what our report actually
claims, which is where a real examiner would go looking.

---

## How to use this

For each question the useful thing is not a script. It is knowing **which fact anchors the
answer**. Most answers are one claim plus one piece of evidence plus one consequence.

Three habits that help more than memorising:

- **Name the specific thing.** "PT-5 abandoned task 2 because the word station collided with
  landmark names" beats "a participant got confused by terminology".
- **Say the number.** Mean SUS 57.1, range 35 to 92.5. Six questionnaire responses. Thirty-seven
  frames. Numbers signal you handled the data rather than read about it.
- **Volunteer the weakness before you are asked.** Every item in section 6 below is something we
  already disclose in the report. Being the one who raises it reads as rigour. Being caught by it
  reads as not knowing your own work.

---

## 1. Contribution, which is the stated purpose of the oral

The standard is that you can justify decisions **you did not personally make**. Do not answer
these by naming a teammate and stopping.

1. What did you personally do on this project?
2. Which part of the report did you write?
3. Your teammate designed the coverage radar. Why does it work the way it does?
4. Who decided to split the prototype into host and participant entry points, and why was that
   necessary?
5. If one of your teammates had to drop out in week 10, which part of this would you have
   struggled to pick up?
6. How did you divide the evaluation sessions? Who moderated, who took notes, and why two people?

**Anchor for 4:** it was Dhiraj's fix, agreed by Yong and Ashlesha, after Yong demonstrated that
you join a session as a participant and the next screen tells you you are the host. The point to
make is that this was a **wiring error, not a design flaw**, so it could not honestly be reported
as an evaluation finding. That distinction is the kind of thing that earns marks.

---

## 2. Design decisions

7. Why is the capture screen dark when the rest of the app is on a light ground?
8. You reserve amber for capture conditions and the host. Why constrain a colour that way?
9. Why a coverage radar rather than a list of positions, or a map?
10. Why does the host assign positions instead of letting people choose?
11. Why is there a quorum before capture can start, and why four people?
12. Why does sharing hide exact coordinates by default?
13. What is the one screen you are least happy with, and what would you do to it?
14. Why did you rename "station" to "position"?
15. You use voice and one-tap replies for the same job. Why both?

**Anchor for 7:** darkness is a signal that you are looking at the thing itself, not decoration.
The viewfinder is the subject on the filming screen. The rule is applied consistently rather than
invented per screen.

**Anchor for 14:** PT-5 abandoned a task over it. Melbourne landmark names end in "Station", so
"go to your station" read as a place name rather than an assigned spot. It is our cleanest
example of a real finding producing a concrete change. **Be ready for the follow up: has the new
wording been tested?** It has not. Say so. It is in the report as a limitation.

**Anchor for 13:** screen 18, the artifact. The app exists to produce a 3D model and that screen
shows a placeholder where the model belongs, which makes the emotional peak of the product look
unfinished. Naming this yourself is better than being shown it.

---

## 3. Evaluation methods

The lecturer said explicitly there is no right answer here and the **argument** is what is marked.

16. Why think-aloud and a questionnaire, rather than two other methods?
17. What does think-aloud get you that the questionnaire cannot, and the reverse?
18. Why the System Usability Scale rather than writing your own items?
19. You added six custom items on top of SUS. Why, and what did they tell you that SUS did not?
20. How did you decide a problem was severity 3 rather than severity 2?
21. You could not test with real co-located strangers. What did you do instead, and what does that
    cost you?
22. What would you have done with twenty participants instead of ten?
23. Did any feedback contradict other feedback? What did you do about it?

**Anchor for 16:** the handout requires one querying method and one observation method. Beyond
compliance, the honest argument is that they fail differently: users are good at spotting problems
and poor at proposing solutions, so observation catches what they cannot articulate and the
questionnaire catches what they will not say to your face.

**Anchor for 23:** yes. Part 4 of `docs/evaluation/v2-changes.md` is the contrary evidence
section. PQ-4 scored the system 92.5 while PQ-1 scored 35. Having an answer here is strong,
because it shows you looked for disconfirmation rather than only collecting support.

---

## 4. The data

24. What was your SUS score and what does it mean?
25. Is 57.1 good?
26. Your scores range from 35 to 92.5. How do you explain that spread?
27. Which finding surprised you?
28. Which piece of feedback did you decide **not** to act on, and why?
29. How do you know the changes you made actually fixed anything?

**Anchor for 25:** around 68 is the published average, so 57.1 is below it. Do not dress this up.
The useful answer is that with six responses and a standard deviation of 23.4 the mean is close to
meaningless on its own, which is why we report the range beside it. A below-average score on an
early prototype that produced nine actionable findings is a working evaluation, not a failure.

**Anchor for 29:** this is the sharpest question on the list and the honest answer is **we do
not**. The version 2 changes have not been retested. Say that plainly and say what retesting would
need, because the lecturer's own framing is that users find problems and designers decide fixes.
Pretending the fixes are validated is the worst available answer.

**Anchor for 28:** scroll affordances. We measured six screens, found only one hides anything
(63px on screen 10, and its fold already falls mid-card), and decided adding scroll hints would be
invented clutter on screens participants had already criticised as busy. That is a deliberate
non-change with a measurement behind it, which is exactly what question 28 is fishing for.

---

## 5. Concept and design space

The lecturer said he will **re-check the design space using your A2 feedback**, so this is live.

30. What is ChronoMap 3D for, in one sentence?
31. Who is the user? Give me a real person, not a persona.
32. Why does this need to be social? Why not one person walking around the building?
33. What stops this from being Google Street View?
34. Nocerino and colleagues already had multiple phones capture a scene together. What is new here?
35. Would you use this?
36. What is the single biggest reason this would fail in the real world?

**Anchor for 34:** this is the research-literacy probe and our report answers it directly. The
contribution is **not** simultaneous capture, which has been demonstrated, and **not** the
reconstruction, which is standard structure from motion. It is the combination of three things
those systems hold separately: a public request board, a co-located session of non-experts who
are organised and positioned while capturing, and a record of one landmark across conditions over
time. The contribution is **social organisation around an existing technical capability**. Being
able to say that sentence is worth a lot.

**Anchor for 36:** willingness. The whole concept rests on strangers actually turning up and
co-ordinating, and because our peers were staged, that is the one premise the evaluation did not
test. Our own limitations section says so.

---

## 6. The weak spots, which you should raise before they do

Every one of these is already disclosed in the report. That is your defence: we found it, we wrote
it down, we did not hide it.

37. Your handout requires ten participants, five per method, with no overlap. How many distinct
    people did you have?
38. Two of your questionnaire responses were entered by a team member from a spoken debrief. Is
    that a questionnaire?
39. One respondent answered 4 or 5 to every item, including items that contradict each other. Why
    is that response still in your data?
40. One of your think-aloud sessions ran three minutes forty against a twenty-five minute
    protocol. Does that count as a session?
41. Two sessions ran on a laptop. Your design assumes one-handed outdoor phone use. What does that
    do to your findings?
42. Your report claims the design follows recognition rather than recall. Show me where.
43. You claim WCAG AA. Did everything pass?
44. Are your tap targets large enough?

**Anchor for 37:** nine, or eleven depending on how PQ-1 and PQ-2 are counted, and the report
states the ambiguity rather than picking the flattering number. The honest framing: if PQ-1 and
PQ-2 are the same people as PT-1 and PT-2, the questionnaire half is one short of the requirement.
We disclose it and we explain the effect of counting them.

**Anchor for 42:** this one has a good answer **because we checked and found it was false**. The
filming screen expected you to remember the position you were given two screens earlier, which is
recall, not recognition. We added a position line to the top of the capture screens. Saying "we
audited our own framework claims and one of them did not hold, so we fixed it" is a much stronger
answer than defending the original claim.

**Anchor for 43:** no, and deliberately. `accent/amber` sits at 2.47:1. It is the brand colour, it
appears on every screen, and in every use it is a **fill behind dark text**, which WCAG does not
govern. We added a separate darker token for the cases where amber itself has to be read. Knowing
why a standard does not apply is better evidence of understanding it than a blanket claim that
everything passed.

**Anchor for 44:** no. 114 of 161 controls are under 44pt, so neither Apple's 44 nor Material's
48 can be claimed. Do not bluff this one. "We measured it, most controls are under the threshold,
and that is a fix for the next version" is a complete answer.

---

## 7. AI use, the highest-risk section

The lecturer's words: *"Don't use AI to write for you, use AI to improve your writing"*, and **if
you cannot explain it in the oral, your score will suffer.** The AI statement must name the tool,
say how it was used, and include chat logs.

45. Which parts of this did AI write?
46. Explain this paragraph to me in your own words. (They will pick one. Assume it is one you
    did not personally write.)
47. How did you check the AI did not make something up?
48. This sentence reads as AI-written. Did you write it?
49. What did the AI get wrong?

**Anchor for 49:** have a real example ready, because "nothing" is not believable and the question
is designed to find out whether you were supervising or accepting. There are true ones to choose
from: a contrast value recorded as passing after being measured against only one background, when
it failed on the surface it was actually used on. Or the dead-link audit that reported success
while silently finding nothing because it searched the wrong level of the file. Describing a
specific thing you caught and corrected is the single strongest possible answer in this section.

**Preparation that actually matters here:** pick three paragraphs of the report you did not write
and be able to paraphrase each in one sentence. That is the test question 46 really is.

---

## 8. Closers

50. What would you do with another month?
51. What did you learn about designing for groups rather than individuals?
52. If you ran this evaluation again, what would you change about the method, not the design?

**Anchor for 52:** retest the renamed briefing, which has never been tested. Recruit outside the
team's own networks, because the sample skewed towards students and towards people willing to
help. Run every session on a phone. And separate the people who did the think-aloud from the
people who filled the questionnaire, properly, which is the one requirement we came closest to
missing.

---

## The three sentences to have ready cold

If nothing else survives the walk in, these three cover most of the ground:

1. **What it is.** "A public request board for places, a co-located session where strangers are
   organised and positioned while they photograph one landmark together inside a short window,
   and a record of that landmark across conditions over time."
2. **What we found.** "Mean SUS 57.1 across six responses, range 35 to 92.5, and nine usability
   problems. The largest was that the coordination screens carry too many controls, raised four
   separate times unprompted by one participant."
3. **What we do not know.** "Our peers were staged, so we tested whether a person can understand
   coordination, not whether strangers will actually co-ordinate. That is the premise the whole
   concept rests on and it remains unevaluated."
