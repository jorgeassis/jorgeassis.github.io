# Prompts for research

## Find and read

### Find peer-reviewed papers

Use it: At the start of a review, with a model that can search the web. Research or deep research modes work best.

Check afterwards: Open every DOI. Models can still attach a real DOI to the wrong claim.

~~~text
I am reviewing the literature on [topic]. Find the peer-reviewed journal articles that matter most, published in this period: [period]. Aim for [number] articles.

Search for them now. Do not cite from memory. Use several searches with different wording, including the terms that neighbouring fields use, and follow the references of the best reviews you find. Open the page of each article before you include it.

Leave out preprints, theses, conference abstracts and reports. If you cannot confirm that an article was peer reviewed, leave it out.

Return a table with these columns:
- Reference, with its DOI link
- Study system and method, in one sentence
- Main finding, in one sentence, with its numbers
- What you read: full text, or abstract only

A short list of confirmed articles is more useful to me than a full list with doubtful ones, so return fewer if that is what you find, and write "not found" for any detail you could not confirm.

After the table, tell me in a few lines which searches you used, where the studies disagree, and what this search may have missed.
~~~

### Synthesise a set of papers

Use it: When you have already chosen the papers. Attach the PDFs, or a table of references and findings.

Check afterwards: Compare three or four statements with the original papers. If one is wrong, check them all.

~~~text
The attached papers are the evidence for a literature review. The question is: [question]

Write a synthesis of about [length], organised by ideas and not paper by paper. Cover what is well established, where the studies disagree and why (methods, regions, scales), and which gap remains open. Include the strongest evidence against our expectations.

Use only the attached papers. After each claim, cite the paper and the page or section that supports it. Keep each finding within the limits of its study: a result for one species or region is not a general rule. If the papers do not answer part of the question, say so.

Finish with a list of the claims you are least sure about, so I can check those first.
~~~

### Check that citations support the text

Use it: Before you submit. Use a new conversation, with the draft and the cited papers attached.

Check afterwards: Read the passages it quotes. The decision is yours.

~~~text
Attached are a draft and the papers it cites. Check whether each cited paper supports the sentence that cites it.

For every citation, give me the sentence, the passage of the paper that is closest to it, quoted with its page, and one verdict: supported, partly supported, not supported, or cannot check because the paper is missing.

Look with special care for numbers that differ, findings credited to the wrong paper, results stretched beyond the species, region or scenario studied, and reviews cited as if they were the original source.

Show the problems first, from most to least serious. Report them only, and do not rewrite the text.
~~~

## Plan a project

### Outline a proposal from the call

Use it: Before you write. Attach the call text, the evaluation criteria and one page with your idea.

Check afterwards: Confirm limits and mandatory sections in the original call.

~~~text
Attached are the text of a funding call, its evaluation criteria, and a page about my project idea.

First, list what the call requires: sections, limits, eligibility and the weight of each criterion. Quote the source of each one. If two documents disagree, show me both.

Then propose an outline. For each section, give its length, the single message the evaluator should remember, the evidence it needs, and the criterion it answers. Give more space to what weighs more in the evaluation.

End with two short lists: where my idea fits the call poorly, and what information you still need from me. Do not fill gaps with invented details.
~~~

### Write the problem statement

Use it: When you have the evidence but not yet the story.

Check afterwards: Every number must be in the evidence you provided.

~~~text
Write the problem statement of a grant proposal, in about [length]. The reader is [reader].

Attached are my notes on the problem, the evidence, the priorities of the funder, and our previous work.

Move from what is happening, to why it matters now, to what is not known, to what that gap prevents. The reader should finish convinced that this gap must be closed, and see the direction of the solution without its details.

Use only the evidence in my notes and keep its numbers exact. Where the argument needs evidence I did not provide, write [EVIDENCE NEEDED: what is missing] in the text. Connect to the priorities of the funder through the content, not by repeating their words.

Give me two versions that open in different ways, and tell me in one sentence what each one gains and loses.
~~~

### Design and test a methodology

Use it: Early, when the plan can still change.

Check afterwards: Ask someone who has done the work whether the times and costs are realistic.

~~~text
Help me design the methodology of a research project. The goal is: [goal]. We have: [resources].

Attached are the problem statement and notes about our data, tools and experience.

Before you design anything, ask me the questions whose answers would change the design, at most five, and wait for my reply.

Then compare two or three realistic approaches, including the simplest one that could answer the question, and recommend one. For the approach you recommend, describe the phases, with their tasks, person responsible, duration, data and result. For each phase, say what is most likely to go wrong, how we would notice early, and what we would do instead.

Check that every objective has a method that answers it, that every method serves an objective, and that the total work fits our time and people. If it does not fit, say what you would cut.
~~~

### Identify who should be involved

Use it: Before the partnership is closed.

Check afterwards: The model does not know your relationships. Remove, add and correct.

~~~text
Help me identify who should be involved in this project: [project]. A summary and the current team are attached.

Think about who will use the results, who holds the data or permits, who is affected by the decisions, who could block the project, and which skills the team lacks.

Return a table, ordered by how much the project depends on each one, with: the group or role, what they gain, what we need from them, when to contact them, and how to involve them (inform, consult, or decide with us).

Suggest roles and types of organisation. Name a specific organisation only if you have found its page, and include the link. Mark those that must agree before we submit.
~~~

## Write

### Draft a paper, one section at a time

Use it: When the results are final. Attach the results tables, a table of references with the finding of each one, and a paper with the structure you like.

Check afterwards: Compare every number with your tables, and every citation with its source.

~~~text
We are writing a paper together on [paper topic], for [journal]. Attached are the results tables, a table of references with the finding of each one, and a published paper as a model of structure.

We will work on one section at a time, in the order I choose, in a single document that you keep up to date. For each section, first tell me in three or four lines what it will argue and which results and references it will use. Write it after I agree. When I ask for a change, edit only that part.

Take numbers only from the results tables, exactly as they are. Take citations only from the reference table, and keep each finding with its own paper. If a sentence needs a result or a reference that is not there, write [MISSING: what is needed] and continue. If my instructions disagree with the tables, tell me.

Start now by listing the sections you suggest and anything in the files that looks inconsistent or incomplete. Do not write the text yet.
~~~

### Teach the model your writing style

Use it: Once. Save the result and attach it whenever you ask for text.

Check afterwards: Is it how you write, or how you would like to write? Edit it.

~~~text
Attached are several texts that I wrote. Describe my writing style in a guide that another writer could follow without seeing them.

Cover tone, sentence length and rhythm, how paragraphs open and close, how I present numbers, how I express uncertainty, the words I prefer, and the words I never use. Illustrate each point with a short example from my texts. Describe what I do, not what good writing should be, and ignore habits that appear only once.

Point out the habits that make my texts harder to read, and leave them out of the guide.

Keep the guide under one page. Then test it: rewrite the paragraph below with the guide, keeping every fact, number and citation unchanged, and list any place where you had to choose between my style and clarity.

<paragraph>
[paste a paragraph that is not in your style]
</paragraph>
~~~

### Refine an abstract

Use it: When the text is finished. An abstract written earlier describes another project.

Check afterwards: Read it to someone outside the project and ask what it is about.

~~~text
Improve the abstract below. The limit is [limit], and the reader is [reader]. The full document is attached, and so are the priorities of the funder or the scope of the journal.

The reader should understand, in this order: the problem, what is missing, what we do and why it is new, what we find or will deliver, and what changes because of it. Start with the problem itself, not with a general statement about its importance.

Everything in the abstract must be in the full document, with the same strength. Do not add claims, and do not make them bolder than the evidence.

Give me the new abstract and its length, counted with a tool if you have one. Then list what you removed and any sentence where the document itself is unclear.

<abstract>
[paste your abstract]
</abstract>
~~~

### Make technical text clear

Use it: For evaluators, managers or readers from other fields.

Check afterwards: Make sure that a simpler sentence is still a correct one.

~~~text
Rewrite the text below so that [reader] understands it in one reading. Keep these terms, and explain each one the first time: [terms to keep].

Prefer common words and shorter sentences, and say who does what. Use an example or a comparison only where it explains more than it adds. Keep all numbers, conditions and uncertainty: the text should become simpler, not more certain. A specialist should still find it correct.

After the text, list every place where simplifying changed or lost some meaning, so I can decide.

<text>
[paste your text]
</text>
~~~

### Shorten without losing content

Use it: When a section is over the limit.

Check afterwards: Count again in the official form. Forms and models count in different ways.

~~~text
Shorten the text below to at most [limit].

Cut in this order: repetition, words that announce instead of saying, details the reader does not need to follow the argument, and only then examples. Keep every number, citation and commitment, and keep my voice. Do not replace precise terms with vague ones.

Count the length with a tool if you have one, and correct the text until it fits. If you cannot count exactly, say so and aim for 5% below the limit.

Return the shorter text, its length, and a list of anything with real content that you had to remove.

<text>
[paste your text]
</text>
~~~

## Review

### Get a tough review before the real one

Use it: With a complete draft, and time to act on the answer. Attach the draft and the evaluation criteria.

Check afterwards: Some criticisms will be wrong. If a careful reader could make the same mistake, the text still needs work.

~~~text
Review the attached proposal as a demanding member of the panel of [programme]. The evaluation criteria are attached. You know [expertise] well, but you are not a specialist in [outside expertise], and you have many other proposals to read.

First, read it once and write what you understood: the question, what is new, and what will be delivered. Say where you got lost.

Then give the weaknesses that would cost the most points, from most to least serious. For each one, quote the passage, name the criterion it affects, explain the doubt it creates, and propose replacement text or the information that is missing. Include terms that are not explained, claims without support, tasks that do not fit the time or the team, and risks without an alternative.

Give each criterion a score with a one-sentence reason. Say what is truly strong, so I do not lose it in the revision. If a part is good, say so and move on: do not invent problems to fill the list.

Finish with the three changes that would improve the score the most.
~~~

### Check that all the parts agree

Use it: After several people have edited the text, or after a large cut.

Check afterwards: Correct the sections in order, and run the check again.

~~~text
Read the attached document from start to end and check that its parts agree with each other.

First, make a table that follows each objective through the document: the problem it answers, the method, the result, and the impact. Mark every empty cell.

Then list the contradictions in numbers, dates, names, sample sizes and terms, quoting both passages and their sections. Include promises that are never picked up again, and ideas that appear without introduction.

Finally, show what is repeated, and where it should stay.

Order each list by importance. Suggest a specific correction for each point, but do not rewrite the document.
~~~

Source: https://www.biodiversitydatascience.com/llm-research/
