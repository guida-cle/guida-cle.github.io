# Part III — The main features

## 8. Projects

**Level:** Beginner, with Intermediate deep dives

**In short:** you will learn to use Projects to gather in one place the conversations, documents and instructions that relate to the same piece of work.

### 8.1 What they are and when to use them

A **Project** is a workspace dedicated to one topic: your thesis, a product launch, renovating your home, a client. Inside a project you find:

![Figure 9. The parts of a Project](img/f09_progetto.png){width=16cm}

- **the conversations** about that topic, all together;
- **project knowledge:** documents, files and notes that Claude consults in every conversation of the project;
- **project instructions:** rules that Claude always follows in that project.

Use a project when you work on the same topic over several days or several conversations, or when you have reference documents you do not want to upload every time.

> **Note.** On the Free plan you can create up to 5 projects; on paid plans projects are unlimited.

### 8.2 Creating a project, step by step

1. In the sidebar open the **Projects** section and choose **New project**.
2. Give it a clear name and a short description.
3. Add **knowledge**: upload documents, paste text, link files from Google Drive or other connectors.
4. Write the project **instructions**.
5. Start a conversation inside the project.

You can also **move an existing chat** into a project (beta feature for Pro, Max and Ultra).

### 8.3 Writing good project instructions

The instructions are the project's "rulebook". Example for a thesis project:

```
I am writing a master's thesis in Economics on
"The impact of remote work on the productivity of Italian SMEs".
- Always answer in clear but academic English.
- When you cite a source, give author, year and title; if you are not
  sure the source exists, say so explicitly.
- My supervisor prefers short paragraphs and arguments based
  on data.
- The documents in the project knowledge are the chapters already
  written and the bibliography: always take them into account.
```

### 8.4 Organising long pieces of work

- Keep **one conversation per sub-task** (e.g. "Chapter 2 – revision", "Data analysis").
- When a conversation produces an important result (a chapter, a decision), **save it to the project knowledge** so it is available in later chats.
- Update the instructions when the rules change.

### 8.5 Sharing and collaboration

On Team and Enterprise plans you can share a project with colleagues: everyone sees the same knowledge and the same instructions. It is useful for company knowledge bases, internal manuals and customer support.

> **For experts.** When a project's knowledge exceeds the context window, Claude automatically switches on an internal search over the documents and retrieves only the relevant parts. That is why it pays to upload well-structured documents with clear headings: Claude finds them more easily.

### 8.6 Ready-made prompts

```
This project is about [topic]. Read the uploaded documents and
suggest the ideal instructions for this project: style rules,
things to always remember, mistakes to avoid.
```

#### Chapter review

**Remember**

- A Project brings together conversations, knowledge, instructions and memory on one topic.
- Project instructions apply in all of its chats.

**Test yourself**

1. Create a project for a real task, upload 2 documents and write the instructions.

## 9. Artifacts

**Level:** Beginner, with Intermediate and Advanced deep dives

**In short:** you will discover Artifacts, the content Claude creates in a separate window: documents, code, websites, interactive apps, charts and animations that you can edit, publish and share.

### 9.1 What they are

When you ask Claude to create something "concrete", the result can appear as an **Artifact**: standalone content, separate from the conversation, that you can view, try, edit and share. Examples:

- a web page or a one-page site;
- an interactive app: calculator, quiz, game, expense tracker;
- a chart or a dashboard;
- a diagram;
- a code component (for example in React);
- a document or an animation;
- a 3D object to print or build (Claude 3D Builds, see 35.6).

You can find the Artifacts you create in their own section of the sidebar.

### 9.2 Creating and editing an artifact

1. Ask for what you need: *"Create an app to track my monthly expenses, with categories and a pie chart."*
2. Claude creates the artifact and shows it next to the conversation: you can already use it.
3. Ask for changes in natural language: *"Add a 'Pets' category and make the colours lighter."*
4. Claude updates the artifact and keeps the previous **versions**, so you can go back.

![Figure 10. From the request to sharing an Artifact](img/f10_artifact.png){width=16cm}

### 9.3 Apps with AI and saved data

Artifacts can be real applications:

- **with AI inside:** the app can in turn ask Claude to process text (for example an essay corrector or a quiz generator);
- **with data that stays saved** between visits (a to-do list, a diary);
- **connected to connectors:** a published artifact can read data and take actions through the connectors of **whoever opens it** (for example showing the events in their calendar), always with their permission.

### 9.4 Publishing and sharing

An artifact is private until you decide to share it. You can:

- share it with specific people or with your organisation;
- create a **public link**;
- on Team and Enterprise plans, give others the **editor** role.

Whoever receives an invitation can accept it with their own Claude account, even if the invitation was sent to a different email address.

Some artifacts can also be **installed as apps** on your computer (Mac, Windows, Linux) or become a **widget** on your phone's Home Screen (beta on iPhone, iPad and Android for Pro, Max and Ultra).

### 9.5 Practical examples

**Class quiz**

```
Create an interactive 10-question quiz on the Second World War
for 13-year-olds. Multiple-choice questions, final score,
an explanation after each answer, colourful design.
```

**Mortgage calculator**

```
Create a mortgage calculator: amount, term, fixed rate. Show the
monthly payment, total interest and a chart of principal and
interest over time. Interface in English, amounts in euros.
```

**Mini-game**

```
Create a game where you have to guess the capital of a European
country within 10 seconds. Keep the best score even after
the page is closed.
```

> **For experts.** Artifacts are web pages (HTML, CSS, JavaScript, often React) run in a sandboxed environment. You can ask for specific libraries, precise styles, accessibility. From Claude Code you can turn the output of a session into an artifact that updates while the session works (chapter 24).

#### Chapter review

**Remember**

- Artifacts are standalone content: pages, apps, charts, documents, animations.
- They can use AI, save data and use the connectors of whoever opens them.
- They are shared with a link and keep their versions.

**Test yourself**

1. Create an app for one of your everyday needs (shopping list, habits, expenses) and improve it with 3 changes.

## 10. Memory

**Level:** Beginner

**In short:** you will understand how Claude remembers information from one conversation to the next and how to control what it remembers.

### 10.1 How it works

Without memory, every new conversation starts from scratch. With **memory** turned on, Claude remembers useful details from past conversations: your job, ongoing projects, your preferences. So you do not have to repeat who you are and what you need every time.

Memory is also available on the Free plan. Since August 2026 there is a single memory for chats and autonomous work, and it is **on by default** on the Free, Pro and Max plans; on Team and Enterprise plans it stays off until the user turns it on, and the administrator decides whether to make it available. A separate switch decides whether Claude may remember **sensitive topics** (health, politics, identity and the like): it is off until you turn it on.

### 10.2 Managing memory

In **Settings** you can:

- turn memory on or off;
- see what Claude remembers about you;
- edit or delete individual memories;
- ask directly in the chat: *"Remember that I prefer short answers"* or *"Forget the information about my old job"*.

### 10.3 Memory and projects

Each project has its own separate memory: what Claude learns in a project stays in that project. This is useful to avoid mixing, for example, work and private life.

### 10.4 Incognito chats

If you want a conversation that is not saved and neither uses nor updates memory, open an **incognito chat**.

> **Tip.** Review your saved memories from time to time: delete information that is no longer true and anything you do not want Claude to use.

### 10.5 Ready-made prompts

```
What do you remember about me? List the information you have saved
and tell me which items might be out of date.
```

### 10.6 Practical workflows with memory

**Teaching Claude how you work.** At the start, one introductory conversation is enough; memory will do the rest:

```
Remember this about me: I am an employment consultant in Bari,
my clients are small construction companies, I write to clients
formally, I prefer short answers with bullet points and
figures always in a table.
```

**Taking stock regularly.** Every now and then ask for a review of your memories, as you would with your diary:

```
Review what you remember about me: split the memories into
"still valid", "probably out of date" and "to clarify". For the
out-of-date ones, ask me whether to delete them.
```

**Keeping worlds apart.** Use different projects for work, study and private life: each one has its own memory (10.3). For a delicate question you do not want to leave a trace of, use an incognito chat (10.4).

**Memory and teamwork.** On Team and Enterprise plans memory is personal: what Claude remembers about you is not visible to your colleagues. Information that must be shared belongs in the **instructions and files of the shared project** (chapter 8), not in memory.

### 10.7 Complete case with the result: memory at work

**First conversation (Monday):** Sara, a lower secondary maths teacher, asks for a test on fractions and during the conversation mentions that she has two second-year classes, that one of them includes a pupil with a specific learning disorder, and that she prefers exercises set in everyday situations.

**New conversation (Thursday):**

```
Can you prepare the test on percentages?
```

**Claude's answer (excerpt):**

> Of course. As with the fractions test, I will prepare it for your second-year classes with exercises linked to everyday life (discounts, recipes, marks). I will also prepare the **version with the agreed adjustments** for the pupil with a learning disorder: larger font, short instructions, attached formula sheet and fewer exercises for the same learning goals. Do you want the same 50-minute duration?

Sara did not have to repeat anything: classes, context and the adapted version all came from memory.

> **Warning.** Information such as details about pupils is personal data. Use generic descriptions (never students' names or health data) and follow your school's rules (chapter 37).

#### Chapter review

**Remember**

- Memory keeps information across conversations and is separate for each project.
- On individual plans it is on by default: you can view, edit and delete it.
- Incognito chats neither use nor update memory.

**Test yourself**

1. Ask Claude "What do you remember about me?" and correct anything that is no longer true.

## 11. Web search and Research

**Level:** Beginner

**In short:** you will learn to have Claude look up up-to-date information and to get complete reports with sources.

### 11.1 Web search

Claude's knowledge goes up to June or October 2026, depending on the model. For news, prices, timetables, recent laws or any information that changes, Claude can **search the web**. Search is available on all plans, including Free. Claude decides on its own when to search, but you can also ask explicitly: *"Search online for the latest news on..."*.

Web-based answers show their **sources**, which you can open to check the information.

### 11.2 Research

For complex questions, **Research** (available from the Pro plan) runs many searches in sequence, reads dozens of sources and produces a **structured report with citations**. It can take several minutes. Examples:

- a market analysis of a sector;
- an in-depth comparison of products or services;
- the state of the art of a scientific field;
- a summary of regulations.

With connectors turned on (chapter 18), research can also include your documents, emails and company files.

### 11.3 Checking sources

- Always open at least the main sources.
- Prefer official and primary sources (institutional websites, documentation, studies).
- Be wary of figures without a source.
- Ask Claude: *"Which statements in the report are the least certain?"*

### 11.4 Ready-made prompts

```
Do in-depth research on [topic]. I want: the current situation,
the main players, the most recent data with sources, trends for the
next 2 years, risks and opportunities. Give the source and date
for each figure.
```

### 11.5 How Research works

- **Availability:** paid plans (Pro, Max, Ultra, Team, Enterprise), on the web, in the desktop app and on your phone. On Team and Enterprise plans the administrator must have enabled the model used by Research.
- **How to turn it on:** click **+** at the bottom left of the chat and choose **Research** (on the phone it may be under **More**). A blue indicator shows it is on; web search must be switched on.
- **The model:** Research uses an Opus model (at the end of December 2026 still Opus 5.5) whatever model is selected in the chat.
- **Sources:** the web and connected services, such as Gmail, Google Calendar, Google Docs and other active connectors. On the phone it only uses the web: to include your documents, start it from your computer.
- **Limits:** it uses the same limits as the chat but consumes them faster, because it reads many sources.

> **Tip.** If research does not start, say so explicitly: *"Use the research tool to..."*.

### 11.6 Writing a good research request

Research takes minutes and uses a lot: it is worth preparing it well. State:

1. **the precise question** (not "the coffee market", but "is it worth opening an artisan coffee roastery in Turin in 2027?");
2. **the scope:** geographic area, period, preferred types of source;
3. **the report format:** sections, tables, length;
4. **what you will do with the result**, so Claude highlights what you need to decide.

### 11.7 Complete case with the result: opening a coffee roastery

**Request (Research on):**

```
Do in-depth research: is it worth opening an artisan coffee roastery
with counter sales in Turin in 2027? I need: the trend in specialty
coffee consumption in Italy, competitors in Turin, the price of green
coffee over the last 2 years, typical start-up costs (roaster,
premises, permits), main risks.
Italian and European sources, figures with date and source. End with
a "pros / cons" table and 5 questions to ask an accountant.
```

**Result (report structure, excerpt):**

> **5-line summary**
>
> **1. The market** — data on consumption and on the growth of the specialty segment, each with source and year [1][2]
>
> **2. Competition in Turin** — table of the artisan roasteries found, area, type of offer, online presence
>
> **3. Raw material** — green coffee price trend and what it means for margins [5][6]
>
> **4. Start-up costs** — table by item, with minimum–maximum ranges and sources
>
> **5. Risks** — price volatility, seasonality, health permits...
>
> **Pros / cons** · **Questions for the accountant** · **Sources** (numbered list with links)

The work after the report: open the sources of the most important figures (11.3), ask *"Which data in the report are the weakest or oldest?"* and dig deeper with targeted questions (*"Analyse the cost of permits in Turin in more detail"*).

### 11.8 More ready-made prompts

```
Research: compare the 5 most widely used management software
packages for dental practices in Italy: prices, features, support,
user reviews, GDPR compliance. Final table with scores
and a recommendation for a practice with 3 chairs.
```

```
Research the incentives available in 2027 for people starting
a business in Puglia: name, body, requirements, amount,
deadline, link to the call. Flag those that need confirmation.
```

#### Chapter review

**Remember**

- Web search brings up-to-date information with sources.
- Research produces complete reports with citations.
- Always open and check the main sources.

**Test yourself**

1. Run a Research task on a work topic and check 3 of the sources it cites.

## 12. Creating and working with files

**Level:** Beginner

**In short:** you will see how Claude reads your files and creates new ones: Word, Excel, PowerPoint, PDF and other formats.

### 12.1 Claude creates real files

Claude can create and edit real files that you can download and open with your usual programs:

- **Word documents** (.docx) and **PDFs**;
- **Excel spreadsheets** (.xlsx), with formulas and charts;
- **PowerPoint presentations** (.pptx);
- text files, CSV, Markdown, code.

To do this it uses an environment where it runs code. This feature is also available on the Free plan.

### 12.2 Files or Claude's own products?

Today you have two routes:

- **traditional files** (Word, Excel, PowerPoint) when you need to hand them over or work on them in Microsoft programs;
- **Claude's own products** (Docs, Slides, Sheets, Data), which stay editable together with Claude, are shared with a link and can be exported to the classic formats when needed. We cover them in Part IV.

Rule of thumb: if the recipient wants a file, ask for the file; if you will keep working on it with Claude, use Claude's products.

### 12.3 Editing existing files

Upload a file and ask for the change: *"In this Excel file add a column with 22% VAT and a total at the bottom"*, *"Proofread this Word document and add a table of contents"*. Claude gives you back the edited file.

### 12.4 Ready-made prompts

```
Create an Excel file to manage the monthly family budget: income,
expenses by category, savings, a chart of expenses. Use formulas,
not fixed values, and one sheet for each month of 2027.
```

```
Turn this text into a formatted Word document: title,
table of contents, section headings, bullet lists where needed.
[text]
```

#### Chapter review

**Remember**

- Claude creates and edits real files: Word, Excel, PowerPoint, PDF.
- Use files when you need to hand them over, Claude's products when you will keep working on them with it.

**Test yourself**

1. Have Claude create an Excel sheet with formulas for your monthly budget.
