# Part VII — Claude in practice, field by field

This part brings together everything you have learned. Each chapter shows which Claude tools to use in a field, a complete example from start to finish and a library of ready-made prompts.

## 26. Creating and managing projects

**Level:** Beginner and Intermediate

**In short:** you will use Claude to turn an idea into a concrete project: goals, plan, tasks, documentation and progress tracking.

### 26.1 The right tools

| Phase | Claude tool |
|---|---|
| Gathering everything in one place | **Project** with knowledge and instructions (ch. 8) |
| Brainstorming | Conversation or **Whiteboards** (ch. 16) |
| Plan and documents | **Claude Docs** (ch. 13) |
| Task table, budget | **Claude Sheets** or Excel (ch. 16, 22) |
| Presenting the project | **Claude Slides** (ch. 14) |
| Tracking progress | Connectors to Asana, Notion, Jira; scheduled tasks (ch. 18, 21) |

### 26.2 The 6-step method

1. **Define the goal:** what you want to achieve, for whom, by when, with what resources.
2. **Clarify the requirements:** have Claude ask you questions until the picture is complete.
3. **Split into phases and tasks:** each task with duration, owner and dependencies.
4. **Assess risks and costs.**
5. **Prepare the documentation:** project document, timeline, presentation.
6. **Track progress:** regular updates, problems, decisions.

![Figure 19. The 6-step method for managing a project with Claude](img/f19_progetti.png){width=16cm}

### 26.3 Complete example: opening a small café

**Step 1 – The project in Claude.** Create a project "Café opening" with these instructions:

```
I am opening a 40 m² coffee bar in Bologna, near the
university. Total budget 80,000 euros, planned opening
September 2027. I am on my own, with a financial partner.
Answer practically, always flag bureaucratic deadlines
and costs, and tell me when information needs to be checked
with an accountant or the town council.
```

**Step 2 – Requirements.**

```
Help me define the project. Ask me all the necessary questions,
one section at a time: premises, permits, equipment, staff,
suppliers, marketing, finances.
```

**Step 3 – Plan.**

```
Now create the project plan as a document: phases, tasks,
durations, dependencies and a timeline from today to September 2027.
Highlight the critical path.
```

**Step 4 – Budget and risks.**

```
Create a sheet with the detailed budget by item and a table
of the 10 main risks with probability, impact and countermeasures.
```

**Step 5 – Presentation for the bank.**

```
Prepare a 10-slide presentation to ask the bank for a loan:
idea, market, plan, numbers, guarantees.
```

**Step 6 – Progress.**

```
Every Monday morning remind me of the week's tasks according to the
plan and ask me what I have completed, then update the timeline.
```

### 26.4 Ready-made prompts

**From idea to project**

```
I have this idea: [idea]. Help me turn it into a project.
First let's assess whether it makes sense (strengths, weaknesses,
risks), then define measurable goals, then a phased plan.
```

**Work breakdown structure (WBS)**

```
Break the project [name] down into a hierarchical structure of tasks
(WBS) down to work packages of at most 5 days. Present it
as a numbered list and then as a table with duration and dependencies.
```

**Risk analysis**

```
List the risks of the project [description] in a probability/impact
matrix, with a mitigation plan and an owner.
```

**Status report for the boss**

```
Using these notes [notes] write a one-page progress report:
overall status (green/amber/red), what has been done, next
steps, problems and decisions needed.
```

**Retrospective**

```
The project is over. Help me run a retrospective: what
worked, what did not, what we will do differently. Ask me the
right questions and then write a lessons-learned document.
```

### 26.5 Complete case with the result: planning an event

**Request:**

```
I am organising my sister's 50th birthday party: 60 guests, Saturday
6 June 2027, budget 3,000 euros, near Verona. I want a dinner at a
farm stay with live music. Create the project plan with tasks,
deadlines counting back from the date and a budget by item.
```

**Claude's answer (excerpt):**

| When | Task | Owner | Estimated cost |
|---|---|---|---|
| By 15 January | Final guest list; shortlist of 3 farm stays to visit | You | — |
| By 31 January | Book the venue and pay the deposit | You | €1,800 (€30 per person) |
| By 28 February | Book the musicians (acoustic duo, 3 hours) | You and a friend | €600 |
| By 31 March | Digital invitations with RSVP | You | €0 |
| By 30 April | Cake and flowers | Cousin | €350 |
| By 20 May | Confirm final numbers with the venue | You | — |
| 6 June | Party | Everyone | Contingency: €250 |

> **Main risks:** bad weather (ask for a backup indoor room); fewer confirmations (venue penalties: check the contract); musicians cancelling (have a backup name).

**Refinement:** *"Add a 'done yes/no' column and turn it into a spreadsheet that warns me of approaching deadlines."* Claude creates the sheet with dates highlighted in red when fewer than 7 days are left.

**Result:** a clear plan, a budget that adds up to exactly 3,000 euros with a contingency margin, and a tool to track progress.

#### Chapter review

**Remember**

- 6-step method: goal, requirements, plan, risks and costs, documents, progress.
- A Claude Project is the ideal container for a real project.

**Test yourself**

1. Apply the 6-step method to a personal project and create the timeline.

## 27. Coding

**Level:** From Beginner to Advanced

**In short:** you will use Claude to learn to program, write and fix code, write tests, do reviews and improve software quality.

### 27.1 The right tools

- **Claude chat:** to learn, ask for explanations, write small programs, analyse a pasted piece of code.
- **Artifacts:** to see web code (HTML, JavaScript, React) working straight away.
- **Claude Code:** to work on real projects, with many files, tests and Git (ch. 23–24).
- **API and Agent SDK:** to put Claude inside your applications (ch. 25).

### 27.2 Learning to program with Claude

Claude is a patient teacher, available at any hour. The secret is to ask it to **make you think** instead of giving you the solution straight away.

```
I want to learn Python from scratch. I have 30 minutes a day. Prepare
an 8-week course with weekly goals. Every day explain one concept
with an example, then give me an exercise. When I send you my
solution, correct it without rewriting it all: tell me where I am
going wrong and give me a hint.
```

### 27.3 Writing code

A good programming prompt specifies: language and version, what the program must do, input and output, constraints (libraries, performance, style), special cases.

```
Write a Python 3.12 script that reads all the CSV files in a
folder, merges the rows, removes duplicates on the "email" column
and saves the result to an Excel file. Handle empty files and missing
columns with a clear message. Add comments.
```

### 27.4 Understanding code

```
Explain this code to me line by line, as you would to someone who
knows the basics of programming. Then tell me if there are problems.
[code]
```

### 27.5 Debugging: finding and fixing errors

Always give Claude: the code, the **complete error message**, what you expected and what happens instead.

```
This code should [expected behaviour], but instead
[actual behaviour]. Here is the complete error: [error].
Find the cause, explain it and suggest the smallest fix.
[code]
```

In Claude Code it is enough to say: *"The login tests are failing, find the problem and fix it"*.

### 27.6 Tests, refactoring and review

```
Write unit tests for this function, covering normal cases,
edge cases and errors. Use pytest.
```

```
Refactor this code to make it more readable, without
changing its behaviour. Explain each change.
```

```
Review this code as a senior developer would:
bugs, security problems, performance, readability. In order of
severity, with the proposed fix.
```

### 27.7 Code security

- Always ask Claude to check for: unvalidated input, passwords in the code, vulnerable dependencies, data access.
- In Claude Code use `/code-review` and the security plugins (ch. 24).
- Never paste real secret keys or passwords into conversations.

### 27.8 Languages and fields

Claude knows practically every widely used language: Python, JavaScript and TypeScript, Java, C#, C and C++, Go, Rust, PHP, Ruby, Swift, Kotlin, SQL, Bash, R and many more, together with the most used frameworks (React, Next.js, Vue, Django, FastAPI, Spring, .NET, Flutter...). It also works well for:

- **SQL and databases:** queries, optimisation, table design;
- **automations:** scripts for files, emails, spreadsheets;
- **Excel macros** (VBA) and Google Apps Script;
- **DevOps:** Docker, configurations, continuous integration pipelines.

### 27.9 Ready-made coding prompts

**Translating between languages**

```
Convert this code from [language A] to [language B], using
the typical conventions of [language B]. Flag any differences
in behaviour.
```

**SQL query**

```
I have these tables: [schema]. Write a query that [goal].
Explain it and say which indexes would make it faster.
```

**Regular expression**

```
Write a regular expression that matches [pattern], with 5
examples that must match and 5 that must not.
```

**Documentation**

```
Write the README for this project: what it is for, installation,
usage with examples, configuration, how to contribute.
```

**Architecture**

```
I need to build [system]. Suggest 2 possible architectures with
pros and cons, recommended technologies and a component diagram.
```

### 27.10 Complete case with the result: finding a bug

**Request:**

```
This function should calculate the discount: 10% above 100 euros,
20% above 500. But with exactly 500 euros it gives me 10%. Why?

def discount(total):
    if total > 500:
        return total * 0.8
    elif total > 100:
        return total * 0.9
    return total
```

**Claude's answer:**

> The problem is in the comparison: `total > 500` is true only for values **greater** than 500, so exactly 500 euros falls into the next branch (10%). If the 20% discount should apply **from** 500 euros upwards, use `>=`:
>
> ```python
> def discount(total):
>     if total >= 500:
>         return total * 0.8
>     elif total >= 100:
>         return total * 0.9
>     return total
> ```
>
> I also changed the second threshold for consistency: check that this is what you want. I also recommend using the `Decimal` type instead of ordinary floating-point numbers for amounts in euros, to avoid rounding errors (for example 0.1 + 0.2 giving 0.30000000000000004).

**Refinement:** *"Write the tests for the edge cases."* Claude produces tests for 99.99, 100, 499.99, 500 and 0 euros.

**Result:** the bug is fixed, the business rule is clarified (the question about the second threshold matters) and the tests will stop the error from coming back.

#### Chapter review

**Remember**

- For code, state language, version, input, output and constraints.
- When debugging, always give the complete error message.
- Ask for tests, review and security checks.

**Test yourself**

1. Take one of your scripts and ask Claude for a senior developer review and tests.

## 28. App development

**Level:** From Beginner to Advanced

**In short:** you will see how to create apps, from no-code mini-apps to complete, published web and mobile applications.

### 28.1 Three levels of app

| Level | Tool | Examples |
|---|---|---|
| **No code** | Artifacts (ch. 9) | Calculators, quizzes, expense trackers, mini-games, team tools |
| **Prototype** | Claude Design (ch. 15) | Screens and clickable prototypes to show or test |
| **Complete app** | Claude Code (ch. 23–24) | Web apps with a database and user accounts, mobile apps, desktop apps |

### 28.2 No-code apps with Artifacts

For a personal app or a small group, an artifact is often enough: it is created in a few minutes, used in the browser, saves data, can use AI and connectors, and is shared with a link. It can also become a widget on your phone or an app installed on your computer.

```
Create an app to manage our association's volunteer shifts:
weekly calendar, everyone can sign up for free shifts,
at most 3 people per shift, summary of hours per person.
The data must stay saved.
```

### 28.3 From idea to online app with Claude Code: complete example

**Goal:** a web app for booking classes at a gym.

**1. Define the requirements** (in a chat or a Project):

```
I want a web app for my gym: customers register,
see the class calendar, book (at most 15 places),
receive a confirmation email, can cancel up to 2 hours before.
The administrator creates the classes and sees attendance.
Help me write the complete requirements and choose the technologies
that are simplest to maintain for someone who is not an experienced programmer.
```

**2. Design the interface** with Claude Design and hand the package over to Claude Code.

**3. Build** with Claude Code, starting in plan mode:

```
Read requirements.md. Propose a phased development plan, with
the project structure, the database and the screens. Do not write
code until I approve the plan.
```

Then, phase by phase: *"Go ahead with phase 1 and write the tests"*.

**4. Test:** ask Claude to start the app locally and check it in the built-in browser.

**5. Publish:**

```
I want to publish the app online at a low monthly cost.
Guide me step by step through publishing, setting up the
database and domain, and sending emails.
```

### 28.4 Mobile apps

Claude Code can create iPhone and Android apps with native technologies (Swift, Kotlin) or cross-platform ones (React Native, Flutter). In the Claude Code desktop app the **iOS simulator** (beta) lets Claude start the app and try it by tapping the virtual screen.

> **Note.** To publish in the stores you need Apple and Google developer accounts, with their review rules.

### 28.5 Ready-made prompts

**Assessing an app idea**

```
I have an app idea: [description]. Analyse it: problem solved,
users, similar existing apps, minimum features for a first
version (MVP), estimated costs and timescales.
```

**Technical specifications**

```
Write the technical specifications for the app [name]: features,
user roles, screens, data model, integrations, security
and privacy requirements (GDPR).
```

**Usability testing**

```
Try the app in the browser as a beginner would:
complete [task], note every point where you get stuck or something
is unclear, and suggest improvements.
```

### 28.6 More typical cases, from the simplest to the most complex

**An internal app for a small office (artifact):**

```
Create an app to book our office's 2 meeting rooms:
weekly calendar, booking with name and reason, no
overlaps, a list of my bookings with the option to
cancel them. The data must stay saved and visible to everyone.
```

**A management system for a small business (Claude Code):**

```
I want a web management system for my music school: students,
teachers, courses, lesson calendar, monthly payments with
email reminders, separate access for the office and the teachers.
First write the specifications and the data model and wait for my
OK; then develop in phases, with tests, starting with students and courses.
```

**A browser extension:**

```
Create a Chrome extension that, on an online shop's pages,
shows in a box the history of the prices I have seen
in the last 30 days, saved locally. Explain how
to install it in developer mode.
```

**An app with AI inside (API):**

```
Create a web app in which my travel agency's customers
describe their ideal holiday and receive 3 proposals from our
catalogue (attached JSON file), generated with the Claude API.
The API key must stay on the server, never in the browser.
```

### 28.7 From the first version to an app people actually use

An app is not finished when it works on your computer. Ask Claude to help you with the next phases too:

- **Publishing:** *"Publish the app on a suitable hosting service, with a custom domain and HTTPS, and write down the steps I need to do myself."*
- **Security:** *"Do a security review: sign-in, permissions, sensitive data, vulnerable dependencies."* (chapter 27)
- **Privacy:** privacy notice, cookie consent, where the data is stored (GDPR).
- **Maintenance:** database backups, library updates, error logging.
- **User manual:** *"Write the user guide with the main screens explained step by step."*

> **Tip.** For an app that handles payments, health data or data about many people, always have a professional check the work before putting it into production.

#### Chapter review

**Remember**

- Three levels: no-code Artifacts, prototypes with Claude Design, complete apps with Claude Code.
- For real apps: requirements, plan, phased development with tests, publishing.

**Test yourself**

1. Create an artifact app for your family or team and share it.

## 29. Websites

**Level:** From Beginner to Advanced

**In short:** you will learn to create websites with Claude, from a single page in a few minutes to a professional site, taking care of design, content, SEO and publishing.

### 29.1 The possible routes

- **Artifact:** a web page ready in a few minutes, shareable with a link.
- **Claude Design:** graphic design of the home page and other pages, exportable to HTML.
- **Claude Code:** a complete site, with several pages, blog, contact form, publishing.
- **Existing platforms** (WordPress, Shopify, Wix): Claude writes text, custom code, themes and plugins, and guides you through the setup.

### 29.2 Complete example: a professional's website

**1. Content.**

![Figure 20. The phases of creating a website with Claude](img/f20_sito.png){width=16cm}

```
I am an architect in Lecce specialising in renovating
masserie (traditional farmhouses). Write the text for my website:
home, about me, services, projects (3 sample cards), contact.
Professional and warm tone. Each text optimised for Google search
with local keywords.
```

**2. Design** with Claude Design: *"Design the site with these texts, minimalist style, Lecce stone and olive green colours"*.

**3. Build** with Claude Code:

```
Build the site with these texts and this design. Requirements:
fast, mobile-friendly, accessible, contact form,
photo gallery, privacy and cookie notice, Google Maps.
```

**4. Quality check:**

```
Check the site: speed, accessibility, technical SEO (titles,
descriptions, structured data), broken links, display on
phones. Fix the problems.
```

**5. Publishing:** ask Claude to guide you in choosing a domain and hosting and in putting the site online.

### 29.3 SEO and content

```
Analyse the page [text or address]: main keywords,
title and description for Google, heading structure, suggestions
for improving ranking for the search "[keyword]".
```

### 29.4 Accessibility and regulations

A professional website in Italy (and in the EU) must comply with privacy law (GDPR, privacy and cookie notices) and, for many businesses, with accessibility requirements. Ask Claude to check them, but have a professional review the final legal texts.

### 29.5 Ready-made prompts

**Landing page**

```
Create a landing page for [product/service] with: strong headline,
subtitle, 3 benefits, testimonials, price, FAQ,
call-to-action button. Audience: [audience].
```

**Redesign**

```
Here is my current website [address or code]. Propose a redesign:
what does not work, new structure, new style. Then build it.
```

**WordPress**

```
Write a WordPress plugin that adds [feature]. Explain how
to install it and how to test it safely before putting it online.
```

### 29.6 Complete case with the result: a restaurant's page

**Request (in chat, with an artifact):**

```
Create the web page for "Trattoria da Nino" in Trastevere: large
photo at the top (use a colour instead of the photo), editable menu
of the day, opening hours, map, button to call. Warm style,
mobile-friendly.
```

**Claude's result:** an artifact with a complete page. At the top the trattoria's name on a terracotta background with the "Call to book" button; below, the menu of the day divided into first courses, main courses and desserts with prices; the opening hours in a table; a box for the map; cream and terracotta colours and fonts that are readable on phones too.

**Refinement:**

```
I must be able to edit the menu without touching the code:
add a "Manage" area protected by a 4-digit code where
I can write the dishes of the day, which stay saved.
```

Claude adds a discreet button at the bottom of the page; entering the code opens a form for updating the menu, and the data stays saved.

**Next step:** to have your own domain (trattoriadanino.it) you take the project into Claude Code and publish it on a hosting service, as described in 29.2.

#### Chapter review

**Remember**

- A website comes from content, design, build, checks and publishing.
- Check speed, SEO, accessibility and privacy.

**Test yourself**

1. Create the landing page for one of your projects and ask Claude for an SEO check.
