# Part II — Communicating well with Claude: prompting

## 5. Prompting basics

**Level:** Beginner

**In short:** you will learn what a prompt is, why the way you write changes the result and what the four pillars of an effective request are.

### 5.1 What a prompt is

A **prompt** is simply the request you write to Claude. It can be one word, a question or a text several pages long with instructions, examples and attached documents.

Claude cannot read minds: it works with what you give it. A vague prompt leads to a generic answer; a clear prompt leads to a tailored answer. It is like giving a task to a very capable new colleague who does not know you, your company or your goal.

### 5.2 The four pillars

A good prompt answers four questions:

![Figure 7. The four pillars of an effective prompt](img/f07_pilastri.png){width=16cm}

1. **Goal:** what do you want to achieve? *("I want to convince my boss to approve two days of remote work a week.")*
2. **Context:** what information is needed to do it well? *("I work in an accounting office, there are 12 of us, my boss cares about results and costs.")*
3. **Instructions:** what should Claude do, and with which constraints? *("Write an email of at most 200 words, respectful but firm, with 3 concrete arguments.")*
4. **Format:** what should the answer look like? *("Give me the subject line and the text, then two alternative openings.")*

### 5.3 Weak prompt versus effective prompt

**Example 1: writing**

Weak prompt:

```
Write a LinkedIn post about my new job.
```

Effective prompt:

```
I have just started working as a project manager at a renewable
energy startup in Turin, after 6 years at a bank.
Write a LinkedIn post that:
- announces the new role with enthusiasm but without overdoing it;
- thanks my colleagues at the bank;
- explains in one sentence why I chose renewables
  (I want to work on something with a concrete impact);
- is at most 120 words long and has at most 2 emoji.
Give me 2 versions: one more formal and one more personal.
```

**Example 2: studying**

Weak prompt:

```
Explain photosynthesis to me.
```

Effective prompt:

```
I am a 12-year-old student and tomorrow I have an oral test on
photosynthesis. Explain it simply, with an everyday example.
Then ask me 5 questions the way my teacher would, one at a time,
and correct me after each answer.
```

**Example 3: work**

Weak prompt:

```
Analyse this data.
```

Effective prompt:

```
I am attaching the 2026 monthly sales of our online shop
(Excel file). I want to understand:
1) which 3 products are growing the most and which 3 are declining;
2) whether there is seasonality;
3) what we should do in the next 3 months.
Answer with a 5-line summary, then a table, then a chart of
total monthly sales.
```

### 5.4 Common beginner mistakes

- **Being too vague:** "Make me a plan" (of what? for whom? by when?).
- **Taking context for granted:** Claude does not know who you are unless you tell it or memory is turned on.
- **Asking for everything at once:** for complex work it is better to go step by step (chapter 6).
- **Accepting the first answer:** the conversation is there to improve things. Ask for changes!
- **Not specifying the format:** if you want a table, a list or a short text, say so.
- **Not asking Claude to ask questions:** if you are not sure what you need, ask it to ask you questions before answering.

### 5.5 The simplest trick: "Ask me questions"

When you do not know how to set up a request, add at the end:

```
Before answering, ask me all the questions you need to do
a perfect job.
```

Claude will ask you for the missing information and the result will improve enormously.

### 5.6 Complete case with the result: from a vague request to an effective one

Let's see the difference in practice. Marta runs a small B&B in Matera and wants to reply to a negative review.

**First attempt (weak prompt):**

```
Reply to this review: "Nice room but poor breakfast
and nobody at reception in the evening. 3 stars."
```

**Claude's answer (excerpt):**

> Dear guest, thank you for your review. We are sorry that your experience did not live up to your expectations. We will take your suggestions into account to improve our services...

It is correct but generic: anyone could have written it, for any property.

**Second attempt (prompt with the four pillars):**

```
I run "Casa nei Sassi", a 4-room B&B in Matera. Reply publicly
on Booking to this review: [text].
Goal: show future guests that we listen to our customers.
Context: since January breakfast includes products from a local
bakery and homemade cakes; reception closes at 8 pm but there is
a WhatsApp number active until midnight, written in the room.
Tone: warm, professional, no excessive apologies. At most 90 words.
Signature: Marta.
```

**Claude's answer:**

> Thank you for choosing us and for your honest feedback! We are glad you liked the room. You are right about breakfast: that is why since January we have been enriching it with bread from the Paoicelli bakery and cakes we bake ourselves every morning. In the evening reception closes at 8 pm, but you can reach us on WhatsApp until midnight at the number shown in the room: we are sorry we did not make it more visible, and we will point it out better. We hope to welcome you back to Matera soon!
> Marta

**Refinement:** *"Remove the bakery's name and make the WhatsApp sentence shorter."*

The final result is specific, credible and useful to future guests, and writing the prompt took less than a minute longer.

> **Note on the example answers.** In this manual Claude's answers are realistic examples, sometimes shortened. Your answers will be different: models never give exactly the same text twice.

#### Chapter review

**Remember**

- A good prompt has a goal, context, instructions and format.
- The first answer is a draft: ask for precise changes.
- If you do not know where to start, ask Claude to ask you questions.

**Test yourself**

1. Rewrite a recent prompt of yours using the four pillars and compare the results.
2. Try the "Ask me all the questions you need" trick on a real task.

## 6. Advanced prompting techniques

**Level:** Intermediate

**In short:** you will learn the techniques professionals use to get precise and reliable results even on complex tasks.

### 6.1 Assigning a role

Telling Claude "who it should be" shapes the tone, the vocabulary and the level of detail.

```
You are an accountant who specialises in freelancers and small
businesses. Explain to me, as you would to a client who has never
registered as self-employed, what the costs and obligations of the
first year are.
```

> **Warning.** A role does not turn Claude into a licensed professional. For legal, tax or medical decisions, use the answers as a starting point and check with an expert.

### 6.2 Giving examples (few-shot)

Showing one or more examples of the result you want is the fastest way to get the right style.

```
Write the product descriptions for my online shop,
following the style of these examples:

Example 1: "Handmade ceramic mug from Umbria. Blue like
Lake Trasimeno, sturdy like the hills. 350 ml of good mood."

Example 2: "Olive wood chopping board, seasoned for two years. Every
grain tells a season. Made to be used, not looked at."

Now write the descriptions for: terracotta serving dish,
set of 4 hand-blown glasses, linen apron.
```

### 6.3 Structuring the prompt with sections and tags

In long prompts, separate the parts with headings or with **tags** in angle brackets. Claude is trained to recognise them and understands better what is an instruction and what is material.

```
<context>
We are a volunteer association running free after-school
programmes in Naples. We are looking for new university volunteers.
</context>

<task>
Write a flyer to pin on university notice boards.
</task>

<constraints>
- at most 80 words
- warm and direct tone, informal "you"
- include: 2 hours a week, venue in Via Toledo,
  Instagram contact @doposcuolanapoli
</constraints>
```

### 6.4 Making Claude reason step by step

For logic problems, calculations or decisions, ask it to reason in steps and show them:

```
I have to choose between two job offers (details below).
Reason step by step: first list the criteria that matter to me,
then score each offer on each criterion from 1 to 5,
and finally give me a reasoned recommendation.
```

Current models already reason on their own when needed, but asking them to show the steps lets you **check** the reasoning and spot any mistakes.

### 6.5 Chaining prompts

Complex work turns out better when split into phases, each in its own message:

![Figure 8. Splitting a complex job into successive prompts](img/f08_catena.png){width=16cm}

1. *"Help me define the outline of a guide for new employees."*
2. *"Now write chapter 1, following this outline."*
3. *"Reread chapter 1 as if you were a new hire and tell me what is unclear."*
4. *"Fix the points you found."*

This method gives you control at every step and saves you from redoing everything from scratch.

### 6.6 Iterating: the conversation as a tool

The first answer is a draft. To improve it:

- **be specific about the changes:** not "make it better", but "shorten the second paragraph and make the ending more decisive";
- **say what you like:** "the tone of the first version was perfect, keep it";
- **ask for alternatives:** "give me 3 different titles";
- **ask for a critical review:** "find the weak points of this text".

### 6.7 Asking Claude to improve your prompt

```
I want to ask you to [goal]. Before you do, write the best
possible prompt to get this result yourself, then ask me whether
I should add anything, and finally run it.
```

> **For experts.** The same principles apply to application system prompts (chapter 25): clear instructions, reasons for the rules ("do not use lists because the text will be read aloud"), examples wrapped in tags, structured output. Current models follow instructions very literally: if you want Claude to go beyond the request, tell it explicitly. Anthropic publishes an up-to-date guide to prompting best practices in the platform documentation.

#### Chapter review

**Remember**

- Roles, examples and XML tags make requests more precise.
- For complex work go step by step (chaining prompts).
- You can ask Claude to write the best prompt for you.

**Test yourself**

1. Write a prompt with a role, two examples and the <context> and <constraints> tags.

## 7. Library of ready-made prompts

**Level:** All

**In short:** a collection of prompts to copy, paste and adapt. Replace the parts in square brackets with your own details.

### 7.1 Writing and editing

**Proofreading a text**

```
Fix grammar, spelling and punctuation mistakes in this text,
without changing its style. Then list the main corrections
you made, so I can learn.
[text]
```

**Rewriting in a different tone**

```
Rewrite this message in a [more formal / friendlier /
more assertive] tone, keeping all the information.
[text]
```

**Shortening**

```
Cut this text down to [number] words while keeping the key ideas.
[text]
```

**Difficult email**

```
I need to write an email to [recipient] about [delicate situation].
My goal is [goal] without damaging the relationship.
Give me 2 versions: a diplomatic one and a more direct one.
```

### 7.2 Studying and learning

**Explanation in levels**

```
Explain [topic] to me at three levels: as to a 10-year-old child,
as to a secondary school student, as to a university student.
```

**Interactive tutor**

```
Be my tutor on [topic]. Ask me one question at a time,
starting from the basics. If I get it wrong, do not give me the
answer straight away: give me a hint. At the end, summarise what
I need to revise.
```

**Concept map**

```
Create a concept map of [topic] as a hierarchical list,
then turn it into an interactive diagram.
```

### 7.3 Work and productivity

**Meeting minutes**

```
Here are the messy notes from a meeting. Turn them into
minutes with: attendees, decisions taken, tasks with owner
and deadline, open points.
[notes]
```

**Planning the week**

```
These are my tasks for the week with their deadlines:
[list]. Prioritise them using the urgent/important
matrix and suggest a day-by-day schedule.
```

**Preparing a negotiation**

```
I need to negotiate [what] with [whom]. Help me prepare: minimum
and ideal goals, arguments in my favour, likely objections with
answers, and then let's simulate the negotiation: you play the
other side.
```

### 7.4 Creativity

**Brainstorming**

```
Give me 20 ideas for [goal]. The first 10 realistic, the other 10
bold and unconventional. Then pick the best 3 and explain why.
```

**Tailor-made story**

```
Write a 5-minute bedtime story for [name], [age] years old,
who loves [interests]. The moral should be [value].
```

### 7.5 Everyday life

**Travel**

```
Plan a [days]-day trip to [destination] in [month],
for [people], budget [amount]. We like [interests]. Give me a
day-by-day itinerary with cost estimates.
```

**Recipes with what you have**

```
In my fridge I have: [ingredients]. Suggest 3 quick recipes (at most
30 minutes) and tell me what I am missing for each one.
```

### 7.6 Universal templates to adapt

**The complete template**

```
Role: you are [role].
Context: [who I am, situation, useful information].
Goal: I want [result].
Task: [what Claude should do, step by step].
Constraints: [length, tone, things to avoid].
Format: [table / list / document / presentation...].
Before starting, ask me the questions you need.
```

**The critical reviewer**

```
Act as a strict but constructive reviewer. Analyse [text / plan
/ code] and tell me: 3 strengths, 5 problems in order of severity
and, for each one, how to fix it.
```

The chapters of Part VII contain prompt libraries specific to each field: projects, coding, apps, websites, analysis, video, writing, studying and productivity.

#### Chapter review

**Remember**

- The library contains ready-made prompts to adapt by replacing the parts in square brackets.
- The universal template: role, context, goal, task, constraints, format.

**Test yourself**

1. Create your own collection of the 5 prompts you use most and save it in a Project.
