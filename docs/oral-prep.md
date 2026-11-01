# Oral assessment prep - Thu 5 Nov

Individual, in person, Melbourne Connect. Two to three minutes per person by the lecturer's
account, five by our run sheet, so prepare for five. It moderates the 50% project mark as a
**multiplier**: the report sets the ceiling, Thursday decides what fraction of it you keep.

> ## Read this part first
>
> **The oral is a multiplier on the whole 50% project mark, not a few marks on the side.**
> If I told you earlier it was worth a fraction of a percent, I was wrong, and this is the
> correction.
>
> It works like this: your oral percentage multiplies the project mark the four of us earn
> together. A 70% oral turns a 40 out of 50 into a 28. The scale starts at zero, so there is no
> floor that protects you, and **it is assessed individually**. One person's answers cannot be
> carried by the other three.
>
> The lecturer's own words, from the week 8 lecture: if you cannot explain it in the oral
> assessment, your score will suffer. He also said the aim is for everyone to get full marks and
> not to stress **if you did the work**. Both halves of that are true. The second half is only
> reassuring if the first one is covered.
>
> **Contribution is checked twice, by two separate mechanisms, and both act on you
> individually.** The oral is one. FeedbackFruits is the other, and the lecturer has said plainly
> that it exists to catch groups where someone did not contribute, and that marks within a group
> can be adjusted after talking to everyone involved. A group mark is not a shield. If someone
> cannot show they did the work and cannot speak to it on Thursday, the floor on what they keep
> is zero, and nothing the other three say changes that.
>
> **"I did not write that part" is not an answer.** You will be asked about sections you did not
> personally write. That is the design of the thing, not bad luck. Contributing on the evaluation
> rather than the writing is completely fine and the report credits it, but it does not exempt
> anyone from having read the rest. Four hours with the report this week is cheap insurance on a
> mark we have all spent a semester earning.
>
> What he actually asks about is two things: **what you contributed**, and **whether you can
> explain the report in your own words**. Not recite it. Explain it. Assume you will be handed a
> paragraph you did not write.
>
> So the preparation that matters is smaller than it looks. Pick three sections you did not
> personally write and be able to say what each one argues in a sentence. Know the numbers in
> section 4 below. Know the weaknesses in section 6 before someone else finds them for you.
>
> Thursday 5 November, Melbourne Connect. Bring student ID.
>
> **Last thing, and the one worth sitting with: four people walk into that room with the same
> report and they do not all walk out with the same multiplier.** Some get a 1.0. Some get a 0.
> Same project, same four names on the title page, and it still comes down to what each person
> can say when they are asked about a section they did not write. A zero multiplier on a 50 mark
> assessment is the whole assessment. Please do not let that be any of us.

The examiner is checking two things: that you contributed, and that you can explain what is in the
report. Not that you can recite it.

The questions are invented. The answers are not: every number and quote below comes from
`evaluation/findings-log.md`, `evaluation/participants.md` or the report, and the source is named
wherever it matters.

**Seven questions have no answer here, because only you can answer them.** They are marked
`YOU FILL THIS IN`. Do not walk in with those blank.

---

## How to use this

Answers are written at spoken length, roughly twenty to forty seconds each. Do not memorise them.
Learn the **one fact each answer hangs on**, and let the sentence build itself on the day.

Three habits worth more than memorising:

- **Name the specific thing.** "PT-5 abandoned task 2 because station collided with Flinders
  Street Station" beats "a participant was confused by terminology".
- **Say the number.** Mean SUS 57.1, range 35 to 92.5. Six responses. Nine findings.
- **Volunteer the weakness first.** Everything in section 6 is already disclosed in the report.
  Raising it yourself reads as rigour. Being caught by it reads as not knowing your own work.

---

## 1. Contribution

The stated purpose of the oral. The standard is that you can justify decisions **you did not
personally make**, so never answer by naming a teammate and stopping.

**1. What did you personally do on this project?**

`YOU FILL THIS IN.` What the repository shows is the high-fidelity Figma prototype and its
restructure into host and participant paths, the task-completability audit, the version 2 screen
changes, and the accessibility pass. Check this against what you actually did before you say it,
and have one concrete artefact in mind you can describe end to end.

**2. Which part of the report did you write?**

`YOU FILL THIS IN.` Be honest and specific. "I wrote the prototype section and the design
decision log, and I edited the results after Dhiraj compiled the questionnaire data" is a good
shape. Vagueness here is what the question is designed to detect.

**3. Your teammate designed the coverage radar. Why does it work the way it does?**

It gives everyone in a session the same picture of which sides of the landmark are covered and
which still need photographs, so the host can direct people without describing geometry out loud.
It is the coordination half of the 3C model. We also know it did not work at first: finding F6
records PQ-2 describing it accurately, "several dots", "the yellow thing", and still not
understanding it, so we added a legend and changed the user's own marker to the blue dot that
every map app uses for "you are here".

**4. Who decided to split the prototype into host and participant entry points, and why was that
necessary?**

It was Dhiraj's fix, agreed by Yong and Ashlesha, after Yong demonstrated that you could join a
session as a participant and the very next screen told you you were the host. The important part
is that this was a **wiring error, not a design flaw**, so we could not honestly report it as an
evaluation finding. We fixed it before the sessions ran and the report says so.

**5. If a teammate had dropped out in week 10, which part would you have struggled to pick up?**

`YOU FILL THIS IN.` A real answer is better than a brave one. Saying "the questionnaire data
handling, because Dhiraj built the form and did the SUS scoring" is fine and shows you know where
the boundaries were.

**6. How did you divide the evaluation sessions, and why two people?**

Two people per think-aloud session, one moderating and one taking notes, because one person does
both badly and loses the verbatim quotes. That rule is written into the assessor pack. The
questionnaire ran asynchronously so it needed no moderator, which is why we sent it first and let
responses arrive while the in-person sessions were still running.

---

## 2. Design decisions

**7. Why is the capture screen dark when the rest of the app is light?**

Darkness is a signal that you are looking at the thing itself rather than at chrome. On the
filming screen the viewfinder is the subject, so the screen goes dark and full bleed. Everywhere
else sits on the warm paper ground. It is a rule applied consistently, not a per-screen
decoration, and we extended the same rule to the model viewer rather than inventing a second one.

**8. You reserve amber for capture conditions and the host. Why constrain a colour that way?**

Because an accent used for two things stops being a signal. Amber means "this is the host speaking
or a condition of the capture", live red means live, and the archival blue is the primary action.
If amber appeared on an unrelated button, a participant glancing at the screen mid-capture could
no longer tell at a glance that the host wanted something.

**9. Why a radar rather than a list of positions, or a map?**

A list tells you your own position but not whether the group is covering the building. A map is
the wrong level of zoom: this is one object seen from several angles, not a journey across space.
The radar shows coverage of the landmark's sides, which is the thing the group is collectively
trying to complete, and it updates as people shoot.

**10. Why does the host assign positions instead of letting people choose?**

Because photogrammetry needs the sides covered, not the popular angles. Left to themselves people
cluster at the attractive face. A host assigning positions is the simplest mechanism that
guarantees coverage, and it also gives the session a social structure so strangers know what is
expected of them.

**11. Why a quorum before capture can start?**

Because a reconstruction from two phones is not worth the trip. The quorum stops a session
starting until enough viewpoints are present for the output to be usable, and it gives people
arriving a visible reason to wait rather than an unexplained delay. The specific number shown on
screen 09 is a design placeholder rather than a figure we derived, and I would say so rather than
invent a justification.

**12. Why does sharing hide exact coordinates by default?**

Because the capture is co-located and synchronous, so the share reveals not just a place but that
a group of identifiable people were standing there at a known time. Defaulting to off makes the
safe choice the lazy one. Finding F7 showed privacy was a real barrier for participants, with the
privacy-trust item scoring 2.67, tied lowest of the six custom items.

**13. Which screen are you least happy with?**

Screen 18, the artifact. The whole app exists to produce a 3D model of a place and that screen
shows a placeholder where the model belongs, so the emotional peak of the product looks
unfinished. No participant raised it, which is exactly why it survived: the evaluation drove our
priorities and this was a design-review problem rather than a usability one.

**14. Why did you rename "station" to "position"?**

Finding F8. PT-5 was asked which station they had been assigned and named a landmark instead:
"Flinders Street Station is where I am", then "I can't continue, what is this anyway". **Task 2
was not completed.** The word named both the assigned shooting spot and a kind of Melbourne
landmark on adjacent screens. We renamed it throughout the prototype and all three study packs.

*Follow up you will get: has the new wording been tested?* **No.** It was fixed on 29 October,
before the later sessions ran, so no participant has seen the replacement. That is in our
limitations and it is the first thing we would retest.

**15. You use voice and one-tap replies for the same job. Why both?**

Because they fail in different conditions. Voice is faster when it works, but the capture happens
outdoors in public and the voice-comfort item scored 2.67, tied lowest, with PQ-5 saying they
would not turn on a microphone to strangers. The one-tap replies let someone answer the host
without speaking, which is also what PT-2 and PT-5 asked for unprompted: "there's a button that I
can press that will be better".

---

## 3. Evaluation methods

The lecturer said there is no right answer here and the **argument** is what is marked.

**16. Why think-aloud and a questionnaire?**

The handout requires one observation method and one querying method, but the real reason is that
they fail differently. Think-aloud catches what people cannot articulate afterwards, like PT-5
abandoning a task over a word. The questionnaire catches what people will not say to your face and
gives a comparable number across participants. Neither alone would have produced both F8 and the
privacy pattern in F7.

**17. What does each get you that the other cannot?**

Think-aloud gives causes: you see the moment someone stops and you hear why. It cannot give you
magnitude, because five sessions are five stories. The questionnaire gives magnitude and lets us
say the privacy item sits at 2.67 across six people, but it cannot tell you *why* anyone scored
it that way. We used the open questions to bridge that, and those answers are where most of our
quotes come from.

**18. Why the System Usability Scale rather than your own items?**

Because it is validated, it is short enough that people finish it, and it has a published
benchmark around 68 that lets us say where we sit rather than just reporting a number with no
reference. Writing our own ten items would have produced a score that means nothing outside this
report.

*Useful to know:* SUS was shown in the week 9 evaluation lecture as an example of a standardised
questionnaire, and the lecturer said explicitly **"I'm not telling you to use this one
specifically"**. So this was a choice we made from an option offered, not compliance. He also
said there is "a very specific way of calculating the score" without walking through it, so being
able to actually do the arithmetic is above the baseline expectation. It is: odd items score minus
one, even items five minus the score, add the ten, multiply by 2.5.

**19. Why add six custom items?**

Because SUS measures usability and says nothing about the two things this concept actually
depends on: whether people will gather with strangers and whether they trust us with location and
faces. Those six items are where the concept risk showed up. Voice comfort and privacy trust both
came out at 2.67, the lowest of the set, while the reward items scored 3.50. The reward is
attractive and the social exposure is not, which is finding F7 in one line.

**20. How did you decide severity 3 rather than 2?**

We used Nielsen's scale: 0 not a problem, 1 cosmetic, 2 minor, 3 major, 4 catastrophic. The
practical test we applied was whether it stopped someone completing a task or was raised by
several participants across both methods. F1 is a 3 because six participants hit it. F3 is a 3
from one participant because they raised it four separate times unprompted and it was their
answer when asked what they would change. F6 is a 2 because people were confused but still
finished.

**21. You could not test with real co-located strangers. What did you do instead?**

The other participants were staged: the rally filled, the host's callouts arrived and the radar
updated on a script. So what we tested is whether one person can understand and act on
coordination, not whether strangers will actually coordinate. Since that willingness is the
premise the whole concept rests on, it remains unevaluated, and the report says exactly that.

**22. What would you do with twenty participants?**

Look for saturation. With six questionnaire responses and a standard deviation of 23.4 we can
name problems but not say how often they occur. Twenty would let us separate the people who found
it straightforward, two of our six did, from the people who did not, and test whether that splits
on prior 3D-scanning experience, which we could not do with one such person.

**23. Did any feedback contradict other feedback?**

Yes, sharply. PQ-4 scored it 92.5 and PQ-1 scored 35 on the same build. They also disagree most on
the purpose item, 5 against 1. We kept a contrary-evidence section rather than only collecting
support, and the disagreement itself was informative: it told us purpose was the highest-leverage
change, because the two extremes of the sample differed most on exactly that item.

---

## 4. The data

**24. What was your SUS score?**

57.1 mean across six responses, range 35 to 92.5, standard deviation 23.4.

**25. Is 57.1 good?**

No. The published average is around 68, so we are below it. But with six responses and a spread
that wide the mean is close to meaningless on its own, which is why we report the range beside it.
I would also say what moves it: without the straight-lining respondent the other five average
58.5, and without the two moderator-entered responses the remaining four average 66.3. A
below-average score on a first prototype that produced nine actionable findings is a working
evaluation, not a failure.

**26. How do you explain the 35 to 92.5 spread?**

Mostly purpose. The two extremes differ most on the item asking whether it was clear what
ChronoMap is for, 1 against 5. PQ-1 wrote "no context for any background, I was asked to do
something". People who understood the premise rated everything downstream higher. That is why
finding F1, stating the purpose before the first task, was our highest-priority change.

**27. Which finding surprised you?**

F3. One participant said "too many buttons" four separate times without being asked, and it was
their answer when asked what single thing they would change. We had been treating the coordination
screens as information-dense by necessity. One person repeating something unprompted four times
turned out to carry more weight than a mild complaint from three.

**28. Which feedback did you decide not to act on?**

Two. First, F7, the reluctance to gather with strangers, which is a concept risk rather than an
interface problem: no screen change removes it, so we report it against the concept instead of
pretending a design fix exists. Second, scroll affordances. We measured six screens, found only
one hides anything at all, 63 pixels on screen 10 whose fold already falls mid-card, and decided
scroll hints would be invented clutter on screens participants had already called too busy.

**29. How do you know your version 2 changes actually fixed anything?**

**We do not.** Nothing in version 2 has been retested. We ran one round, made the changes the
findings pointed to, and the evidence that they work is design reasoning, not data. Retesting
would need a second round with new participants, and the first thing I would put in front of them
is the station-to-position rename, because that is the change with the strongest evidence behind
it and the least evidence that the replacement works.

---

## 5. Concept and design space

The lecturer said he will re-check the design space using your A2 feedback, so this is live.

**30. What is ChronoMap 3D for, in one sentence?**

Anyone can ask for a place to be photographed in a particular condition, and a group of people who
happen to be there photograph it together inside one short window so the shots combine into a 3D
model of that place as it was at that moment.

**31. Who is the user?**

`YOU FILL THIS IN` with a real person if you have one. Otherwise: the two halves are a requester,
someone who wants the bluestone arch recorded before it is renovated, and a contributor, a student
already walking past the clock tower who has five minutes. Our questionnaire respondents were
mostly 18 to 34 and mostly students, which is the contributor half, and that skew is in our
limitations.

**32. Why does this need to be social? Why not one person walking around the building?**

One person walking around produces shots taken minutes apart in changing light with people moving
through frame, and they cannot cover a large structure quickly. Several phones at once get
different viewpoints at the same instant, which is what reconstruction actually wants. The social
layer adds something on top: people can point out a blocked view in person, and the shared radar
gives that conversation a common picture.

**33. What stops this from being Google Street View?**

Street View is operator-led and captured by one vehicle or one person per sequence, and the public
cannot ask for a place to be recorded. Google accepts reports about outdated imagery without
committing to act on them. We invert that: the public nominates the place and the condition, and
capture is a coordinated group event rather than a pass by a car.

**34. Nocerino and colleagues already had multiple phones capture a scene together. What is new?**

Nothing about the capture or the reconstruction, and our report says so. Nocerino did concurrent
multi-phone acquisition with server-side merging, Bortolon synchronised six devices, and PanoSwarm
coordinated co-located phones with a host directing them. The reconstruction is standard structure
from motion. **What we add is the combination of three things those systems hold separately:** a
public request board, a co-located session of non-experts who are organised and positioned while
capturing, and a record of one landmark across conditions over time. The contribution is social
organisation around an existing technical capability.

**35. Would you use it?**

`YOU FILL THIS IN.` Be honest. If the answer is "with friends, not strangers", say that, because
it is also what PT-5 told us and it supports F7 rather than undermining your project.

**36. What is the single biggest reason this would fail?**

Willingness. The concept needs strangers to actually turn up and take direction from one of their
number, and every signal we have says that is the weak point: the join-strangers item averaged
3.17, voice comfort 2.67, and PQ-2 said plainly "I do not like people". Because our peers were
staged, that premise is the one thing our evaluation could not test.

---

## 6. The weak spots

Every item here is already disclosed in the report. Raise them before you are asked.

**37. How many distinct people did you have?**

Nine, or eleven depending on how two responses are counted, and the report states the ambiguity
rather than picking the flattering number. PQ-1 and PQ-2 were entered by a team member from spoken
debriefs and are very likely the same people as PT-1 and PT-2. If they are, the questionnaire half
is one short of the five the handout requires. We disclose it and we report what changes if you
count them.

**38. Two responses were entered from a spoken debrief. Is that a questionnaire?**

Not the same instrument, no. A questionnaire mediated by a moderator is different from one filled
in alone, because the moderator's phrasing shapes the answers. We count them, we flag them, and we
report the effect: without those two the remaining four average 66.3 rather than 57.1. Giving the
examiner both numbers is the point.

**39. One respondent answered 4 or 5 to everything. Why is it still in your data?**

PQ-7 agreed that the system is both easy to use and cumbersome, and that they felt confident and
also needed to learn a great deal. That is a straight-line response pattern rather than a
judgement. We kept it because excluding responses you dislike is worse practice than disclosing
them, and we report that the other five average 58.5 without it.

**The strongest version of this answer uses the arithmetic.** In the week 9 lecture the reason
given for the reversed items was to stop people "just putting 10 to everything" when they are not
paying attention. That is exactly what the scoring does here. Answer 5 to all ten items and the
odd ones contribute 4 each and the even ones 0 each, totalling 20, which scales to **exactly 50**.
Answer 3 to everything and you get 10 and 10, also 20, also **exactly 50**. **PQ-7 scored exactly
50.** Any uniform response lands there regardless of what it was, so that score carries no
usability information at all. The instrument detected the problem it was designed to detect, and
we reported it rather than quietly dropping the response.

**40. One session ran three minutes forty against a twenty-five minute protocol. Does it count?**

It was a partial run that reached tasks 1 and 2 only, and we count it as a participant while
saying exactly that. It is also our single most productive session: F3 and F8 both come from it,
and F8 stopped a task outright. A short session that produced two major findings is worth
reporting, as long as you do not imply it was a full one.

**41. Two sessions ran on a laptop. What does that cost you?**

The design assumes one-handed outdoor phone use, so at least two sessions could not exercise the
thing we actually built for. Anything about reach, thumb targets or glare is untested for those
two. It is in the limitations, and it is one of the method changes I would make next time: every
session on a phone.

**42. Your report claims recognition rather than recall. Show me.**

This one we got wrong and then fixed. We audited our own framework claims and found the filming
screen expected you to remember the position the host gave you two screens earlier, with nothing
on screen to remind you. That is recall, and we were claiming the opposite. We added a position
line to the top of the capture screens. I would rather report that we checked a claim and it did
not hold than leave an examiner to find it.

**43. You claim WCAG AA. Did everything pass?**

No, and one exception is deliberate. Our brand amber sits at 2.47:1 on the paper ground, which
fails as text by a wide margin. It is a fill sitting behind dark text, and WCAG does not govern
fills, so darkening it would change the identity of the whole prototype to fix a problem it does
not have. We added a separate darker amber for the cases where amber itself has to be read. Every
other failing pair was corrected.

**44. Are your tap targets large enough?**

No. 114 of 161 controls measure under 44 points, so we can claim neither Apple's 44 nor Material's
48. We measured it rather than asserting it, and it is a fix for the next version. I would not try
to argue this one.

---

## 7. AI use

The highest-risk section. The lecturer's words: *"Don't use AI to write for you, use AI to improve
your writing"*, and **if you cannot explain it in the oral, your score will suffer.**

**45. Which parts of this did AI write?**

`YOU FILL THIS IN`, and match it exactly to what the AI statement says. The statement must name
the tool, say how it was used, and include chat logs, so any mismatch between what you say and
what is written is the worst outcome available here.

**46. Explain this paragraph in your own words.**

`YOU FILL THIS IN.` Assume they pick a paragraph you did not write. **The actual preparation for
the oral is this: choose three paragraphs you did not personally write and practise paraphrasing
each in one sentence.** Do that and most of this section takes care of itself.

**47. How did you check the AI did not make something up?**

Against the sources. Every number in the findings table traces to the questionnaire response sheet
or a session recording, the SUS scores were recomputed by hand, and the participant records were
checked row by row against the form data. Where something could not be verified, it is marked
provisional in `participants.md` rather than stated as fact.

**48. This sentence reads as AI-written. Did you write it?**

`YOU FILL THIS IN`, honestly. If you did not, say who did or that it was polished from your draft,
and then explain the content. The question tests whether you can explain it, not who typed it.
Getting defensive is worse than the original sentence.

**49. What did the AI get wrong?**

Have a real example. Two true ones: a colour contrast value was recorded as passing after being
measured against only one background, and it failed on the surface it was actually used on, which
we only caught by rendering the screen and checking again. And an automated audit of the prototype
reported success while having silently found nothing, because it searched the wrong level of the
file structure. Both were caught by looking at the output rather than trusting the report of it,
which is the actual lesson.

---

## 8. Closers

**50. What would you do with another month?**

Retest version 2, which is the gap that matters most, and specifically the renamed briefing. Then
build the model viewer properly, because the artifact is the point of the product and it is
currently a placeholder. Then recruit outside our own networks, since the sample skewed to
students and to people willing to help.

**51. What did you learn about designing for groups rather than individuals?**

That coordination has to be visible to everyone at once or it does not happen. Most of our
findings are about shared state rather than individual controls: the radar meaning nothing without
a legend, the reply chips giving no way to answer the host, not knowing which position was yours.
A single-user app would have had none of those.

**52. If you ran the evaluation again, what would you change about the method?**

Four things. Keep the two participant groups strictly separate, which is the requirement we came
closest to missing. Run every session on a phone. Recruit outside our own networks. And build in a
second round, because we can currently show that we changed things in response to feedback but not
that the changes worked.

---

## The three sentences to have cold

1. **What it is.** "A public request board for places, a co-located session where strangers are
   organised and positioned while they photograph one landmark together inside a short window, and
   a record of that landmark across conditions over time."
2. **What we found.** "Mean SUS 57.1 across six responses, range 35 to 92.5, and nine usability
   problems. The largest was that nobody knew what the app was for before the first task."
3. **What we do not know.** "Our peers were staged, so we tested whether a person can understand
   coordination, not whether strangers will actually coordinate. That is the premise the whole
   concept rests on and it remains unevaluated."
