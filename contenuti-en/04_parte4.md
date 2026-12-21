# Part IV — The Claude suite

In 2026 Claude also became a suite of tools for creating documents, presentations, graphic designs, spreadsheets, dashboards, whiteboards and animations. They all work inside the conversation: you ask for what you need, Claude creates it, and you edit it together with Claude or by hand.

![Figure 11. The products of the Claude suite and their availability](img/f11_suite.png){width=16cm}

| Product | What it creates | Availability (December 2026) |
|---|---|---|
| Claude Docs | Documents | All plans, including Free (beta) |
| Claude Slides | Presentations | All plans, including Free (beta) |
| Claude Design | Graphic designs, prototypes, marketing material | All plans, including Free |
| Claude Data | Dashboards and data analysis | Pro and above |
| Claude Sheets | Spreadsheets | All plans, including Free |
| Claude Whiteboards | Brainstorming whiteboards | All plans, including Free (on Free, boards cannot be shared) |
| Claude Motion | Animations and explainer videos | Team and Enterprise only |

> **Note.** Docs and Slides are still in **beta**: they work, but they may change. Sheets, Whiteboards and Motion left beta on 17 December 2026. On Enterprise plans the administrator decides when to turn them on; if no choice has been made, Sheets, Whiteboards and Motion turn on by themselves on 6 January 2027 in eligible organisations.

## 13. Claude Docs

**Level:** Beginner

**In short:** you will learn to write documents together with Claude and to share, comment on and export them.

### 13.1 What they are

**Claude Docs** are "living" documents that you create and edit with Claude: reports, proposals, plans, minutes, guides, CVs, letters. Compared with a Word file:

- they stay **editable together with Claude**, in later conversations too;
- they are **shared with a link** and people can **comment** on them;
- they can be **exported** to Word, PDF, Markdown or Google Docs when you need a file.

### 13.2 How to use them

1. Ask for a document: *"Write a sales proposal for an office cleaning service, with prices and terms."*
2. Claude creates the document and opens it next to the chat.
3. Edit it by asking ("turn the prices section into a table") or directly in the text.
4. Share or export it when it is ready.

### 13.3 Examples

```
Create a document "Onboarding procedure for new employees" for
a 30-person company: first week day by day, documents to sign,
useful contacts, final checklist.
```

```
Turn these notes into formal minutes of the residents' association
meeting, with numbered resolutions and votes.
[notes]
```

> **For experts.** When a colleague leaves a comment on a document, you can ask Claude to reply to the comment or apply the requested change. A document can be split into tabs and contain charts linked to data.

### 13.4 From request to finished document, step by step

An important document is not produced with a single request: you build it in four phases, as you would with a colleague.

1. **Structure first.** Ask only for the outline: *"Suggest the structure of a company remote-work policy: section titles and one line on what each contains. Do not write the text yet."* Fix the structure until you are happy with it: this is when a change costs least.
2. **Then the text, one section at a time** for long documents: *"Write sections 1–3. Formal but clear tone, short sentences, no needless legal jargon."*
3. **Targeted revision.** Instead of "improve it", ask for precise changes: *"In section 4 turn the rules into a Who/What/When table"*, *"Shorten the introduction to 80 words"*, *"Check that the terms 'employee' and 'contractor' are always used consistently"*.
4. **Final check and delivery.** Ask Claude to reread the document as the recipient would (*"Reread it as a new employee: what is unclear?"*), then share the link or export.

### 13.5 Collaborating: comments, tabs and versions

- **Comments.** Whoever receives the link can comment on a passage. You can ask Claude to reply to the comment or apply the requested change, without rewriting everything.
- **Tabs.** A long document can be split into tabs: for example "Policy", "Forms", "FAQ". Each tab is edited independently.
- **Charts linked to data.** In a report you can insert charts built on the data you provided; if the data changes, ask Claude to update them.
- **Export.** Word (.docx) for anyone who needs to edit it in Office, PDF for the final version to sign or print, Markdown for websites and wikis, Google Docs for people who work in Google.

> **Tip.** Keep the document "alive" in Claude Docs while you work on it, and export only the final version. That way you avoid ending up with ten files with names like *policy_v3_final_REALLY.docx*.

### 13.6 Complete case with the result: the remote-work policy

**Request:**

```
Create a "Remote work policy" document for an accounting firm with
12 people. Rules: at most 2 days a week from home, to be agreed by
the previous Friday; availability 9-13 and 14-17; client data may
only be opened through the firm's VPN; no public Wi-Fi networks.
Add a request form and 5 frequently asked questions. Clear and
friendly tone.
```

**Claude's result (excerpt of the document):**

> **Remote work policy — [Name] firm**
>
> **1. Who it applies to.** All employees and contractors of the firm.
>
> **2. How many days.** You can work from home up to **2 days a week**. Tell your manager which days **by Friday** of the previous week.
>
> **3. When to be reachable.**
>
> | Slot | Hours |
> |---|---|
> | Morning | 9:00–13:00 |
> | Afternoon | 14:00–17:00 |
>
> **4. Data security.** Client data may be opened **only through the firm's VPN**. Do not use public Wi-Fi networks (cafés, stations, hotels)...
>
> *Tab 2 – Request form · Tab 3 – FAQ*

The finishing work was then: *"Add a section on what to do if a laptop is lost"* and *"Export to PDF with the firm's logo at the top"*.

### 13.7 Limits to know

- Claude Docs is designed for text documents, including long ones; for complex graphic layouts (brochures, magazines) Claude Design is a better fit (chapter 15).
- Exporting to Word keeps text, headings, tables and images; very elaborate layouts may need a final touch in Word.
- Documents with personal or confidential data follow the rules of your plan and your organisation: check who you share the link with.

### 13.8 More ready-made prompts

```
Reread this document as a strict reviewer: list the ambiguous
sentences, the repetitions and the places where information is
missing. Do not rewrite it: just give me the list, then I will decide.
```

```
Create a one-page "at a glance" version of this document,
to put as the first tab, with the 7 points everyone must know.
```

```
Compare these two versions of the contract and give me a table with
every difference: section, old text, new text, practical effect.
```

#### Chapter review

**Remember**

- Claude Docs are documents you edit with Claude, that others can comment on and that you can export.

**Test yourself**

1. Create a procedure document for a task you do often and share it with a colleague.

## 14. Claude Slides

**Level:** Beginner

**In short:** you will see how to create complete presentations with Claude, edit them, present them and download them as PowerPoint or PDF.

### 14.1 What they are

**Claude Slides** creates editable presentations: Claude writes the content, chooses the layout, adds charts and images. You can then:

- edit each slide by hand or by asking Claude;
- **present** directly from Claude;
- **download** the presentation as **PowerPoint** or **PDF**.

### 14.2 How to get a good presentation

An effective presentation starts with a good brief. Always state:

- **audience** (who is listening, what they already know);
- **goal** (inform, persuade, train);
- **duration** or number of slides;
- **source material** (documents, data, notes);
- **style** (sober, colourful, corporate with your colours).

### 14.3 Complete example

```
Create a 12-slide presentation to present our company's 2026
results to the board of directors (data in the attached file).
Audience: board members, little time, they want clear numbers.
Structure: summary on one slide, revenue and margins with charts,
comparison with 2025, 3 risks, 3 priorities for 2027.
Sober style, blue and grey, at most 30 words per slide,
speaker notes for every slide.
```

Then refine: *"Slide 4 is too crowded, split it in two"*, *"Add a final slide with frequently asked questions"*.

> **Alternative.** If you already work in PowerPoint, you can use **Claude for PowerPoint** directly inside the program (chapter 22).

### 14.4 From document to presentation

The fastest way to get quality slides is to start from material that already exists: a report, a Claude Doc, a data sheet, meeting notes.

1. Attach or refer to the material: *"Use the '2027 Marketing plan' document from this conversation."*
2. Ask for the **outline** first: the title of each slide and its main message in one sentence. A presentation works if reading the titles alone already tells the story.
3. Approve the outline, then ask for the complete slides, with charts and speaker notes.
4. Refine slide by slide and ask for a **dress rehearsal**: *"Ask me the 5 hardest questions the audience might ask, with a short answer for each."*

### 14.5 The rules of a good slide

You can ask Claude to apply them, but it helps to know them to judge the result:

- **one message per slide**, written in the title as a full sentence ("Revenue grows 12% thanks to online sales", not "Revenue");
- few words: the talk is yours, the slide supports it;
- a chart should say one thing only: highlight the important figure with colour;
- rounded numbers with their unit;
- a final slide with the request or the next action, not just "Thank you".

### 14.6 Complete case with the result: training for new hires

**Request:**

```
Create a 10-slide presentation for the first day of new hires at
a logistics company (80 employees). Content: who we are, the 4
departments, warehouse safety (mandatory PPE, restricted areas,
what to do in case of an accident), IT tools, who to ask.
Length of the talk: 20 minutes. Clean style, orange and grey.
Speaker notes for every slide.
```

**Outline proposed by Claude (excerpt):**

> 1. **Welcome to [Company]: from today you are part of a team of 80 people**
> 2. **Four departments, one goal: on-time deliveries** — diagram of the departments
> 3. **In the warehouse, safety comes before speed** — the 3 mandatory items of PPE with icons
> 4. **Areas with a yellow border are off-limits without authorisation** — simplified floor plan
> 5. **In case of an accident: stop, alert, do not move the injured person** — 3 numbered steps
> ...
> 10. **Your first week** — calendar and contacts
>
> *Speaker notes, slide 3:* "Physically show the shoes, vest and gloves. Ask who has worked in a warehouse before: this is the right moment to get participants talking."

### 14.7 Exporting and presenting

- **Presenting from Claude:** useful for online meetings, sharing your screen.
- **PowerPoint:** choose this export if someone needs to edit it or the company has a mandatory template. Text, shapes and charts stay editable.
- **PDF:** for sending after the meeting or for printing.

> **Limits.** Elaborate animations and special PowerPoint transitions need to be added in the program. If you must use a very rigid company template, work directly in PowerPoint with Claude for PowerPoint (chapter 22).

```
Turn this presentation into a version that can be read without
a speaker: add 2-3 lines of explanation to each slide and an
opening slide with the summary. I will send it by email.
```

#### Chapter review

**Remember**

- A good presentation starts with a brief covering audience, goal, duration and style.
- Slides can be presented from Claude or downloaded as PowerPoint and PDF.

**Test yourself**

1. Turn one of your documents into an 8-slide presentation with speaker notes.

## 15. Claude Design

**Level:** Beginner, with Intermediate deep dives

**In short:** you will discover how to create graphic designs, app and website prototypes, marketing material and visual presentations with Claude Design.

### 15.1 What it creates

**Claude Design** launched in April 2026 as a separate product and since December 2026 it has been **built into Claude** on all plans. It creates:

- **interface designs** for apps and websites (screens, wireframes);
- **interactive**, clickable **prototypes**;
- **marketing material:** landing pages, social media graphics, flyers, one-pagers;
- visually striking presentations.

### 15.2 The design system

Claude Design's strength is the **design system**: Claude reads your material (website, graphic files, code) and extracts your brand's colours, fonts and components. From then on new designs automatically respect your visual identity. A team can have several design systems, for example one for each brand.

### 15.3 Exporting and moving to development

A Claude Design project can be:

- shared with a link;
- exported to **Canva**, **PDF**, **PowerPoint** or **HTML**;
- handed to **Claude Code** with a handoff package, so Claude Code actually builds the app or website (chapter 24). Claude Code also has a `/design` command that brings Claude Design boards into the terminal.

### 15.4 Examples

```
Design the home page of a farm stay in Tuscany: large photo
at the top, sections for rooms, restaurant, experiences, booking.
Warm and rustic but modern style. Give me 3 variants.
```

```
Create 5 square Instagram graphics to promote the winter sale
at my clothing shop, consistent with our logo (attached)
and with our burgundy and cream colours.
```

> **Note.** If you used the old separate Claude Design website, projects had to be moved into Claude or downloaded by 14 December 2026.

### 15.5 Creating your design system, step by step

1. **Gather the material:** logo, website address, some graphics you have already used (flyers, posts), any brand guidelines.
2. **Ask Claude to extract the system:** *"Create my brand's design system from these materials."*
3. **Check the result.** Claude shows colours (with codes), fonts, button styles, spacing, image tone. Correct anything that is not accurate: *"The main green is #2E7D4F, not the one you found on the website"*.
4. **Use it.** From then on every new design starts with your visual identity. If you have several brands, create a system for each and say which one to use.

### 15.6 Complete case with the result: a gym's campaign

**Request:**

```
Use the "Forma Gym" design system. Create the January campaign
"Start again with you": a landing page with a sign-up form for
the free trial, 3 square Instagram posts, 1 vertical story
and an A5 flyer to print. Message: first week free,
classes for all levels, certified instructors.
```

**Result (description of the boards produced):**

> - **Landing page:** at the top a full-width photo with the title "Start again with you" and the button "Book your free trial"; below, three boxes (For all levels · Certified instructors · First week free), class timetable, member reviews, form with name, phone and preferred class.
> - **Instagram posts:** three variants with the same layout: one with the title, one with the offer, one with a member's review.
> - **9:16 story:** large text at the top, a "First week free" sticker, an invitation to swipe.
> - **A5 flyer:** front with title and offer, back with timetable, address and a QR code to the landing page.

The finishing touches: *"In the posts use photos of people of different ages"*, *"In the flyer increase the contrast: it will be printed in black and white"*.

### 15.7 From board to real product

- To **print**, export to PDF and ask Claude to check the format, margins and bleed required by the printer.
- For **social media**, export the images or move to **Canva** if the team works there.
- For a **website or app**, send the design to Claude Code with the handoff package: Claude Code receives the screens, the components and the design system and writes the code (chapters 24 and 29).

> **Limits.** Claude Design creates graphic compositions and interfaces, but it does not replace a photographer: for photos use your own or licensed images (chapter 35). Before printing large quantities, always check a printed proof.

```
Take this board and create the variants for all the campaign
formats: 1080x1080, 1080x1920, 1200x628 banner and A3 poster.
Keep hierarchy and colours, adapt only the layout.
```

#### Chapter review

**Remember**

- Claude Design creates interfaces, prototypes and graphics that respect the brand's design system.
- Designs can be exported to Canva, PDF, PowerPoint, HTML or handed to Claude Code.

**Test yourself**

1. Design 3 variants of a flyer for an event and choose the best one.

## 16. Claude Data, Sheets and Whiteboards

**Level:** Intermediate

**In short:** you will get to know three tools for working with numbers and ideas: dashboards, spreadsheets and shared whiteboards.

### 16.1 Claude Data

**Claude Data** (formerly called Claude Dashboards) creates **dashboards** and **data stories** from your data: files, spreadsheets or sources linked through connectors. Main features:

- charts and indicators that can be refreshed;
- **data stories**, that is analyses told step by step;
- **certified metric definitions**, so everyone in the company calculates "revenue" or "active customers" in the same way;
- live sharing and automatic refresh at a frequency you set;
- respect for company colours and styles.

On the **Team** and **Enterprise** plans two features left beta on 17 December 2026: **certified queries** (the data team approves a query and new dashboards reuse it; charts built on it show a badge) and **live sharing** (colleagues who open a shared dashboard see the results from your connections even without access to the data source, limited to that dashboard's queries). Both need a data connector, for example a data warehouse or a CRM. The administrator manages them in Organization settings → Artifacts.

```
Using the attached sales data, create a dashboard with: monthly
revenue, top 10 products, sales by region on a map, comparison
with the previous year. Add a short data story explaining
the 3 most important trends.
```

### 16.2 Claude Sheets

**Claude Sheets** is a spreadsheet that Claude builds and edits together with you: it creates tables, formulas and charts, checks for errors and explains the calculations. Since 17 December 2026 it is out of beta and available on all plans, including Free.

```
Create a sheet to manage registrations for a course: name, email,
date, fee paid yes/no, total collected, a list of who still has
to pay that updates itself.
```

### 16.3 Claude Whiteboards

**Claude Whiteboards** is a shared whiteboard where the team brainstorms with Claude: ideas, diagrams, maps, groups of sticky notes. Claude can suggest ideas, group them by theme and turn them into a plan. Since 17 December 2026 it is out of beta and available on all plans; on the Free plan, however, boards cannot be shared by link or invitation. On the Team plan it is on by default.

```
Open a whiteboard to brainstorm the name of our new product:
suggest 30 names grouped by style, then help us vote and
pick the 3 finalists.
```

### 16.4 Claude Data step by step

1. **Upload the data** (Excel, CSV) or link the source with a connector.
2. **Have the data described first:** *"Describe these columns, flag missing values, duplicates and anomalies."* A dashboard built on dirty data looks good but is wrong.
3. **Define the metrics** in words: *"By 'active customer' we mean someone who has bought in the last 90 days."* On business plans these definitions can be **certified**, so everyone uses them the same way.
4. **Ask for the dashboard**, saying who will look at it and what decision they need to make.
5. **Set up automatic refresh** if the data comes from a linked source, and share the link.

### 16.5 Complete case with the result: an online shop's dashboard

**Request (with the 2026 orders file attached):**

```
Create a dashboard for the owner of an online shop selling local
food specialities. They need to understand in 30 seconds how the
month is going. Indicators: revenue for the month against the same
month in 2025, number of orders, average order value, percentage
of returning customers. Charts: revenue by month, top 10 products,
orders by region. Add a data story with the 3 most important facts.
```

**Claude's result (excerpt of the data story):**

> **1. December carries the year.** December revenue is 31% of the annual total, almost all of it from gift boxes.
>
> **2. A few products make the difference.** The top 5 products account for 58% of revenue; 3 of them were out of stock for 9 days in November.
>
> **3. Customers in the North come back more.** 34% of customers in Lombardy and Piedmont buy again within 6 months, against an average of 19%.
>
> *Suggestion:* increase stock of the 5 main products before November and try a repeat-purchase promotion for the regions with the lowest rate.

> **Warning.** The figures in a data story should be spot-checked against the original data, especially before making important decisions (chapter 30).

### 16.6 Claude Sheets in practice

The strength of Sheets is that **you can ask why**: every formula can be explained, fixed or redone in words.

```
In the registrations sheet add:
- a "Days overdue" column for those who have not paid, calculated
  from the registration date;
- red formatting for anyone more than 15 days overdue;
- a summary at the top with collected, still to collect and number
  of registrations per course.
Explain each formula in one line.
```

An example of the explanation Claude provides:

> `=IF(E2="No", TODAY()-C2, "")` — if the fee has not been paid (column E), calculate the days since the registration date (column C); otherwise leave it blank.

Other typical uses: family and business budgets, loan repayment plans, shift scheduling, inventories, comparing quotes, "what if" simulations.

> **Tip.** If the sheet will later be used in Excel, ask Claude to avoid functions that exist only in some programs and to download it in the format you need. To work directly in existing Excel files there is also Claude for Excel (chapter 22).

### 16.7 Claude Whiteboards in practice

A whiteboard works well at three moments in a meeting:

1. **Diverge:** everyone adds ideas, Claude suggests more and asks questions to widen the field.
2. **Group:** Claude gathers the ideas into themes and names each group.
3. **Converge:** you vote, Claude summarises the choices and turns the winning groups into a plan with owners and deadlines, ready to take into Claude Docs.

```
The whiteboard holds the team's ideas for reducing customer
returns. Group them by cause, remove duplicates, rate each
group for impact and ease (high/medium/low) and propose a
30-day plan with the 3 best actions.
```

#### Chapter review

**Remember**

- Claude Data creates dashboards and data stories; Sheets creates spreadsheets; Whiteboards creates team whiteboards.

**Test yourself**

1. Upload a data file and ask for a dashboard with 4 indicators.

## 17. Claude Motion

**Level:** Intermediate

**In short:** you will discover how to create animations and explainer videos with Claude Motion and how to bring them into editing programs.

### 17.1 What it does (and does not do)

**Claude Motion**, in beta from October 2026 and generally available since 17 December 2026, creates **animations by writing code**: it animates your text, charts, shapes and images. It is designed to explain your work:

- explainer videos;
- animated charts and data;
- animated product presentations;
- titles, intros and motion infographics.

It does **not** generate realistic footage or people: it is not a video generator. For real footage or scene generation you need other tools, which Motion integrates with.

### 17.2 How to use it

1. Describe the animation: content, duration, style, format (landscape or vertical).
2. Claude creates the animation as an **artifact**: you see it right away and can ask for changes or step in yourself.
3. Export to **MP4**, or send it directly to editing and video programs: **Adobe, Descript, HeyGen, Higgsfield, invideo, Luma AI, Runway** (Canva and Captions announced as coming next).

![Figure 12. The Claude Motion workflow](img/f12_motion.png){width=16cm}

> **Warning.** The MP4 file arrives in editing programs as a single clip: text and shapes can no longer be edited there. To change them, edit the animation in Claude and send it again.

### 17.3 Availability

As of December 2026 Claude Motion is available only on the **Team** and **Enterprise** plans, at no extra cost beyond the plan's limits. On Enterprise plans, if the administrator has made no choice, it turns on by itself on 6 January 2027. If you use Free, Pro, Max or Ultra, chapter 31 offers alternatives that work with every plan (for example animations from code with Claude Code).

### 17.4 Examples

```
Create a 30-second animation, vertical 9:16 format, showing the
growth of our customers from 2022 to 2026 (data below) with a
growing bar chart, the logo at the start and a final call
to visit the website. Our brand colours: green and white.
```

```
Create a 60-second explainer video on how our app works in
3 steps, with animated icons and short captions, to use as the
opening scene of a longer video in Runway.
```

### 17.5 Writing a good brief: the scene-by-scene storyboard

A successful animation starts with a **storyboard**: the sequence of scenes with duration, text and movement. You can write it yourself or ask Claude for it, but approve it before having the animation created.

| Scene | Duration | What you see | Text |
|---|---|---|---|
| 1 | 0–4 s | The logo appears from the centre | — |
| 2 | 4–12 s | Three icons come in one at a time | "Order · Collect · Pay" |
| 3 | 12–22 s | A chart growing from 0 to 12,000 | "12,000 customers in one year" |
| 4 | 22–30 s | Coloured background, website address | "Try it today" |

In the brief always state: **format** (16:9 for YouTube and presentations, 9:16 for stories and reels, 1:1 for posts), **duration**, brand **colours and fonts**, **pace** (calm, energetic), and whether there will be a **voice-over** or music, so Claude leaves the right amount of time.

### 17.6 Complete case with the result: the video for a booking app

**Request:**

```
Create a 30-second 16:9 animation to present our booking app
for hairdressers. First propose the storyboard as a table, then,
once I approve it, create the animation. Purple and white,
rounded font, lively pace. Leave room for a voice-over
that we will record ourselves.
```

**Claude's answer (first step):**

> Here is the storyboard in 5 scenes. I have planned about 70 words of voice-over, which can be read comfortably in 30 seconds.
>
> | Scene | Duration | What you see | Voice-over |
> |---|---|---|---|
> | 1 | 0–5 s | A phone with a calendar full of appointments written in pen | "Still booking appointments on paper?" |
> | 2 | 5–12 s | The calendar turns into the app | "With [App] customers book on their own, 24 hours a day." |
> | ... | | | |
>
> Would you like me to change anything before creating the animation?

After approval, Claude creates the animation as an artifact; follow-up requests are along the lines of *"Slow down scene 3"*, *"The final logo should stay still for 3 seconds"*. Finally it is exported to MP4 and sent to the editing program where the voice is added.

### 17.7 Tips and limits

- Always ask for the storyboard first: editing a table is faster than redoing an animation.
- Provide the exact figures for animated charts: Claude animates them, but must not invent them.
- For versions in several formats (16:9 and 9:16), ask for the variants in Claude rather than cropping the video afterwards: the layout adapts better.
- Remember that after export the MP4 is a single clip (17.2): every correction is made in Claude.
- Music and images must be your own or licensed for commercial use.

#### Chapter review

**Remember**

- Claude Motion animates text, charts and images and exports to MP4.
- It does not generate realistic footage and is available only on Team and Enterprise.

**Test yourself**

1. Write the brief for a 30-second animation presenting your business.
