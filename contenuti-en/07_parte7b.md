## 30. Data and document analysis

**Level:** From Beginner to Advanced

**In short:** you will use Claude to analyse spreadsheets, data, PDFs and long documents, create charts and dashboards and draw reliable conclusions.

### 30.1 The right tools

| What to analyse | Tool |
|---|---|
| Occasional Excel or CSV files | Chat with a file upload (Claude runs code for the calculations) |
| Dashboards to share and refresh | **Claude Data** (ch. 16) |
| Working inside Excel | **Claude for Excel** (ch. 22) |
| Long documents, contracts, reports | Chat or a **Project** with the documents in its knowledge |
| Market research | **Research** (ch. 11) |
| Repetitive analyses or large volumes | **Claude Code** with scripts, or the API |

### 30.2 Analysing a data file

Claude does not "estimate" numbers by eye: when you upload a file, it writes and runs code to do the calculations. You can ask it to show you the code it used, so you can check it.

![Figure 21. The 4-step method for analysing data](img/f21_analisi.png){width=16cm}

**The 4-step method:**

1. **Explore:** *"Describe this file: columns, data types, missing values, anomalies."*
2. **Clean:** *"Fix the date formats, remove duplicates, flag strange values."*
3. **Analyse:** ask precise questions.
4. **Communicate:** charts, tables, summary, dashboard or presentation.

### 30.3 Complete example: sales analysis

```
I am attaching our e-commerce sales for 2025-2026 (CSV).
1) Explore the data and flag quality problems.
2) Calculate revenue, number of orders and average order value by month.
3) Find the products with the biggest growth and those declining.
4) Analyse customers: how many come back to buy, and how soon.
5) Show the results with 4 clear charts.
6) End with 5 concrete actions for 2027, each justified by the data.
Explain each step in a way that a non-analyst can understand.
```

Then: *"Turn this analysis into a Claude Data dashboard that refreshes every week"* or *"Give me 8 slides for Monday's meeting"*.

### 30.4 Analysing long documents

Thanks to the 1-million-token context window, Claude can read documents hundreds of pages long.

```
Analyse this supply contract. Tell me: subject, duration,
prices and penalties, termination clauses, my obligations, unusual
or unfavourable clauses. For each one give the clause number.
```

```
Compare these two versions of the regulations and list all the
differences, saying which are substantial.
```

> **Warning.** For contracts, financial statements and legal documents Claude is an excellent first reader, but the final assessment belongs to a professional. Always ask for the precise reference (page, clause) so you can check.

### 30.5 Statistics and models

For advanced users Claude can run statistical analyses (regressions, hypothesis tests, time series, segmentation), explain which method is suitable and why, and write the code in Python or R. Always ask it to state the assumptions and limits of the analysis.

### 30.6 Ready-made prompts

**Questions for the data**

```
Using this data answer: [questions]. For each answer show
the calculation, the most suitable chart and how reliable the conclusion is.
```

**Automatic report**

```
Prepare a monthly report from this data, always with the same
structure: main KPIs, comparison with the previous month, anomalies,
commentary. Then turn it into a Skill for the coming months.
```

**Survey**

```
Here are the answers to a survey (file). Analyse the closed questions
with percentages and charts and the open ones by grouping the most
frequent themes, with example quotes.
```

**Excel formula**

```
In Excel I have [column description]. Write the formula for [goal]
and explain how it works.
```

### 30.7 Complete case with the result: a club's expenses

**Request (with a 1,200-row Excel file attached):**

```
I am the treasurer of a sports club. The file contains our 2026
expenses. Tell me where we spend the most, what has gone up compared
with 2025 and where we can save. Simple language: I have to
present it at the members' meeting.
```

**Claude's answer (excerpt):**

> I checked the file: 1,203 rows, 4 with a missing amount (rows 87, 412, 640, 1,101: I list them separately) and 6 expenses recorded twice, which I excluded. Total for 2026: **€48,320** (+12% on 2025).
>
> | Item | 2026 | Change on 2025 |
> |---|---|---|
> | Facility hire | €19,800 | +4% |
> | Away-game transport | €9,450 | **+38%** |
> | Equipment | €7,200 | −5% |
> | Insurance | €5,900 | +2% |
> | Other | €5,970 | +9% |
>
> **The key figure:** almost all of the increase comes from away games, up from 6,850 to 9,450 euros, because of 6 more trips by hired coach.
>
> **Where to save:** (1) an annual agreement with a single coach company instead of individual bookings; (2) car sharing for trips under 50 km; (3) renegotiate facility hire with a multi-year contract.

Claude adds a bar chart of the expense items and a month-by-month line chart.

**Refinement:** *"Give me 5 very simple slides for the meeting."*

**Result:** in a few minutes the treasurer has checked figures (with the file's problems flagged), an understandable explanation and a ready-made presentation.

#### Chapter review

**Remember**

- Claude calculates with code: ask to see the steps.
- Method: explore, clean, analyse, communicate.
- For legal and financial documents always ask for precise references.

**Test yourself**

1. Analyse one of your data files with the 4-step method and get 3 justified conclusions.

## 31. Video and animation

**Level:** From Beginner to Advanced

**In short:** you will discover what Claude can really do for video: from writing to producing animations, from automating editing to preparing subtitles and social media content.

### 31.1 What Claude can and cannot do

Claude is **not** a video generator: it does not create realistic footage or people, and it does not edit your footage in an editing program on its own the way a person would. But it can do a great deal **before, during and after** editing:

![Figure 22. The phases of video production where Claude can help](img/f22_video.png){width=16cm}

| Phase | What Claude does |
|---|---|
| Ideas | Ideas, formats, audience analysis, content calendar |
| Writing | Scripts, voice-over text, outlines, dialogue |
| Planning | Storyboards, shot lists, production plans |
| Animation | Animations from code with **Claude Motion** or Claude Code |
| Editing | Scripts that automate cuts, conversions, merges and subtitles (FFmpeg); scripts for programs such as DaVinci Resolve or Premiere |
| Post-production | Subtitles, transcripts, translations, titles, descriptions, thumbnails (graphic design) |
| Publishing | Optimised titles and descriptions, tags, social media copy, analysis of results |

### 31.2 Writing and planning

**Script**

```
Write the script for an 8-minute YouTube video on
"How to save 200 euros a month without giving things up". Audience:
25-35 years old. Structure: hook in the first 10 seconds, 5 tips with
examples, final call to action. Two-column format: video | audio.
```

**Storyboard and shot list**

```
From this script create a storyboard: for each scene
number, duration, shot (framing, angle, movement),
what you see, audio, editing notes. In a table.
```

### 31.3 Animations with Claude Motion (Team and Enterprise plans)

With **Claude Motion** (ch. 17) you create explainer animations, animated charts, titles and product presentations, which you export to MP4 or send directly to Runway, Descript, HeyGen, Adobe and others. A typical use: you create the scenes with data and graphics in Motion, then edit them in a video program together with the footage.

### 31.4 Animations from code with any plan

If you do not have Motion, Claude can still create animations by writing code:

- **Artifacts:** web animations (HTML, CSS, JavaScript) to record with a screen-capture program;
- **Claude Code with Remotion:** Remotion is a library that creates videos with React code. Claude Code writes the scenes, previews them and produces an MP4 file;
- **Manim or Python libraries:** for mathematical and educational animations.

```
(in Claude Code) Create a Remotion project for a 20-second
video in 9:16 format: the logo appearing, three sentences coming in
one after the other with a smooth animation, and an ending with
the website address. Export the video to MP4.
```

### 31.5 Automating editing with FFmpeg

**FFmpeg** is a free program, used all over the world, that works on video from the command line. Claude knows its commands extremely well and can write them for you, or run them directly with Claude Code.

Example requests:

```
Write me the FFmpeg command to: cut the video from minute 1:30
to minute 4:10, convert it to vertical 1080x1920 format with
blurred bars at the sides, and reduce the file size for Instagram.
```

```
(in Claude Code) The "footage" folder contains 40 clips. Join them
in name order, normalise the audio, add a half-second
crossfade between clips and the logo at the bottom right.
```

```
Create SRT subtitles from this transcript with
timings, then the FFmpeg command to burn them into the video.
```

### 31.6 Scripts for editing programs

Professional programs can be automated with scripts:

- **DaVinci Resolve:** scripts in Python or Lua (for example building a timeline from a list of clips, applying settings to many clips);
- **Adobe Premiere Pro and After Effects:** scripts and expressions (for example After Effects expressions to animate text and shapes).

```
Write an After Effects expression that makes a text bounce
when it enters the scene, with an adjustable elastic effect.
Tell me where to paste it.
```

### 31.7 Subtitles, transcripts and translations

Claude can turn a transcript into well-split subtitles, correct it, translate it into other languages while keeping the timings, and adapt it to reading limits (characters per line). To get the transcript from the audio you can use a transcription service or a dedicated connector, then pass the text to Claude.

### 31.8 Social media content and publishing

```
From this script extract: 5 short 30-second clips for
TikTok and Reels (give start and end minute and the on-screen
text), YouTube title, description with chapters,
15 tags, LinkedIn post text.
```

```
Design 3 thumbnail variants for this video: large text
of at most 4 words, contrasting colours, a surprised expression.
```

### 31.9 Video connectors

In the connector directory you will find video and creative services (for example HeyGen's HyperFrames). With a connector, Claude can send text, scenes or requests directly to the service.

### 31.10 Ready-made prompts

**Video content calendar**

```
Create a 3-month content calendar for a YouTube channel about
[topic]: 2 videos a week, title, idea, format, length, goal.
```

**Reviewing a script**

```
Reread this script as an experienced editor: pace,
boring parts, what to cut, where a graphic is needed, how to
improve the first 15 seconds.
```

**Production plan**

```
Prepare the production plan for shooting this video: locations,
equipment, people, shooting order to save time,
checklist for the shoot day.
```

### 31.11 FFmpeg cookbook: ready-made commands

These commands work on Windows, macOS and Linux once FFmpeg is installed (official site ffmpeg.org; on Mac `brew install ffmpeg`, on Windows `winget install ffmpeg`). Replace the file names with your own. If a command does not do exactly what you need, paste it to Claude and ask it to adapt it.

**Cutting a section without re-encoding (very fast)**

```
ffmpeg -ss 00:01:30 -to 00:04:10 -i input.mp4 -c copy cut.mp4
```

**Frame-accurate cutting (re-encodes)**

```
ffmpeg -i input.mp4 -ss 00:01:30 -to 00:04:10 -c:v libx264 -crf 20 -c:a aac cut.mp4
```

**Compressing a video while keeping good quality**

```
ffmpeg -i input.mp4 -c:v libx264 -crf 23 -preset slow -c:a aac -b:a 128k compressed.mp4
```

The `-crf` value goes from 18 (very high quality, large file) to 28 (small file): 23 is a good compromise.

**From landscape to vertical 9:16 with a blurred background (for Reels and TikTok)**

```
ffmpeg -i input.mp4 -filter_complex "[0:v]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,boxblur=20:5[bg];[0:v]scale=1080:-2[fg];[bg][fg]overlay=(W-w)/2:(H-h)/2" -c:a copy vertical.mp4
```

**Joining several clips with the same characteristics**

Create a `list.txt` file with one line per clip:

```
file 'clip1.mp4'
file 'clip2.mp4'
file 'clip3.mp4'
```

then:

```
ffmpeg -f concat -safe 0 -i list.txt -c copy joined.mp4
```

**Adding the logo at the bottom right**

```
ffmpeg -i input.mp4 -i logo.png -filter_complex "overlay=W-w-40:H-h-40" -c:a copy with_logo.mp4
```

**Burning subtitles into the video**

```
ffmpeg -i input.mp4 -vf "subtitles=subtitles.srt:force_style='FontSize=22'" -c:a copy subtitled.mp4
```

**Extracting the audio (for transcription)**

```
ffmpeg -i input.mp4 -vn -c:a libmp3lame -q:a 2 audio.mp3
```

**Normalising the volume**

```
ffmpeg -i input.mp4 -af loudnorm=I=-16:TP=-1.5:LRA=11 -c:v copy normalised.mp4
```

**Creating a GIF from part of a video**

```
ffmpeg -ss 5 -t 4 -i input.mp4 -vf "fps=12,scale=600:-1:flags=lanczos" animation.gif
```

**Extracting a frame (for the thumbnail)**

```
ffmpeg -ss 00:00:12 -i input.mp4 -frames:v 1 frame.jpg
```

> **Automation with Claude Code.** Instead of writing the commands one by one, open Claude Code in the video folder and describe the result: *"For every video in the folder create a vertical version with burned-in subtitles and the logo, and save it in the 'social' folder"*. Claude writes and runs the script, then shows you the result on a first video before processing all the others.

### 31.12 Tutorial: your first video with Remotion and Claude Code

**Remotion** is an open-source library that creates videos by writing React code: every frame is a web page. It is ideal for animated titles, animated charts, explainer videos and personalised videos in series (for example 100 videos with different names). For commercial use by companies, check Remotion's licence terms.

**What you need:** Node.js installed and Claude Code (ch. 23).

**Step 1. Create the project.** In an empty folder start Claude Code and write:

```
Create a new Remotion project in this folder with the official
create command, using the blank template. Then start
the preview and tell me how to open it in the browser.
```

Claude runs the create command (`npx create-video@latest`), installs the dependencies and starts Remotion **Studio**, a browser preview with a timeline.

**Step 2. Describe the video.**

```
Create a 20-second composition, 1080x1920, 30 frames per
second:
- 0-3 s: the logo (logo.png) fades in at the centre;
- 3-15 s: three sentences come in one after the other from the
  bottom, with a smooth movement: "Order online", "Collect in 30 minutes",
  "Pay in store";
- 15-20 s: green background, large text "rossibakery.com".
Use the Inter font and the colours green #2E7D32 and white.
```

**Step 3. Refine while watching the preview.** *"Slow down the sentences coming in"*, *"add a slight zoom on the logo"*, *"add background music from music.mp3 with a fade-out at the end"*.

**Step 4. Export.**

```
Export the video to MP4 in the "out" folder.
```

Claude runs the render command (`npx remotion render`) and tells you which file it created.

**Step 5. Videos in series (advanced).**

```
Make the final text a parameter and create 5 versions of the video,
one for each of our branches (list in branches.csv).
```

> **For experts.** Remotion lets you use external data (for example a CSV or an API) to generate personalised videos, and render in parallel or in the cloud. Claude Code can also write visual tests and a script that renders all the versions with a single command.

#### Chapter review

**Remember**

- Claude helps before, during and after shooting, but does not generate realistic footage.
- FFmpeg and Remotion let you automate editing and animation.

**Test yourself**

1. Cut one of your videos and convert it to vertical format with a command from the cookbook.

## 32. Writing, marketing and communication

**Level:** Beginner and Intermediate

**In short:** you will use Claude to write better and faster: articles, emails, ad copy, social media, newsletters and translations.

### 32.1 Your voice, not Claude's

The risk of writing with AI is generic text. To avoid it:

- **give examples of your style** (or create a custom style, ch. 4);
- **give real information:** facts, anecdotes, data, your own opinions;
- **ask for drafts, then revise:** stay in control of the message;
- create a **Skill** with your style guide (ch. 20).

### 32.2 Examples

**Blog article**

```
Write a 1,200-word article for my wine shop's blog on
"How to choose the wine for Christmas lunch". Use these
tips of mine: [list]. Knowledgeable but down-to-earth tone, subheadings,
a final box with 5 pairings. Optimised for Google.
```

**Marketing strategy**

```
Create a 6-month marketing plan for [business], budget [amount]:
audience, positioning, channels, content, calendar, metrics
to track.
```

**Newsletter**

```
Write the monthly newsletter with this news [list]: a subject
line that makes people open it (3 variants), personal opening, short
news items, call to action.
```

**Translation and adaptation**

```
Translate this page of the website into English and German, adapting
cultural references and tone for tourists from those countries.
Do not translate the slogans literally: suggest effective equivalents.
```

### 32.3 Ready-made prompts

```
Rewrite this text for three different channels: LinkedIn (professional),
Instagram (short, with emoji), customer email (friendly).
```

```
Write 10 headlines for [content] using different techniques: question,
number, benefit, curiosity, urgency. Name the technique used.
```

```
Analyse the text on my competitor's website [text] and tell me how
to differentiate our message.
```

### 32.4 Complete case with the result: the post to launch a course

**Request:**

```
I am a yoga teacher in Turin and on 12 January an evening course for
beginners starts (Mondays and Thursdays 7-8 pm, 8 weeks,
90 euros). Write an Instagram post that convinces people who have
never done yoga and are afraid of "not being flexible enough".
```

**Claude's answer:**

> You do not need to touch your toes to start yoga. 🧘
>
> All you need is the wish to take an hour for yourself after work.
>
> From **12 January** the course **for complete beginners** starts:
> Mondays and Thursdays, 7-8 pm, for 8 weeks.
>
> No impossible poses, no competition: we start with breathing, posture and simple movements, at your own pace.
>
> €90 for the whole course. Places limited to 12 people.
>
> Send me a DM saying "BEGINNER" and I will save you a spot. 💛

**Refinement:** *"Also give me 3 short versions for stories and 10 local hashtags."*

**Result:** a text that speaks directly to the audience's fear, with all the practical information and a clear call to action.

### 32.5 More writing and communication cases

**Content plan:**

```
Create a 4-week content plan for my patisserie's social media:
3 posts and 5 stories a week, rotating themes (products,
behind the scenes, customers, seasonality), recommended time,
ready-to-use text and a photo idea for each post.
```

**Article designed for search engines (SEO):**

```
I want to rank on Google for "bathroom renovation Padua".
Suggest: title, meta description (max 155 characters), subheading
structure, FAQs to include, internal links
to my site. Then write the article with my indicative prices:
[prices]. No filler sentences.
```

**Press release:**

```
Write a press release for the opening of our new
office in Cagliari: who, what, when, where, why in the first paragraph;
a quote from the owner; information for journalists at the end.
One page at most.
```

**Sales email sequence:**

```
Write a sequence of 4 emails for people who downloaded our free
guide to vegetable gardening: welcome, useful tip, a customer's story,
course offer with a deadline. Subject and preview for each,
friendly tone, no exaggerated promises.
```

**Reviewing your own text:**

```
Be the editor of my short story: do not rewrite it. Point out the
places where the pace drops, the unconvincing dialogue and the
repetitions, with the paragraph number and a suggestion.
```

**Difficult communication:**

```
I need to tell customers about an 8% price increase from February.
Write an honest email that explains the reasons (energy and
raw material costs), reminds them what stays the same and offers a
discount to those who renew by January. No corporate tone.
```

### 32.6 Rules for proper use in marketing

- **Transparency:** in reviews, testimonials and customer stories use only real facts and people, with their consent. Do not have Claude invent reviews or numbers.
- **Fair advertising:** claims about products ("the best", "reduces by 50%") must be provable.
- **Rights:** other people's images, music and trademarks require a licence (chapter 35).
- **Labelling:** in some cases European rules require AI-generated content to be flagged (chapter 37).

#### Chapter review

**Remember**

- To write in your own voice, give examples, real facts and your own opinions.
- Ask for drafts and revise them.

**Test yourself**

1. Have one of your texts rewritten for three different channels.

## 33. Study, training and research

**Level:** Beginner and Intermediate

**In short:** you will use Claude as a personal tutor, to study better, prepare for exams, do research and, if you teach, prepare lessons.

### 33.1 Studying with Claude (without having it do your homework)

Claude is most useful when it helps you **understand**, not when it does the work for you. Ask it to explain, quiz you, correct you, give you hints.

```
I have my Private Law exam in 3 weeks. Here is the syllabus
[syllabus] and my notes [file]. Prepare a daily study plan,
then every day quiz me on the topics studied
the way the professor would, and note my weak topics.
```

### 33.2 Useful study tools

- A **Project** with the course notes and books in its knowledge.
- **Artifacts** for interactive flashcards, quizzes, concept maps.
- **Voice mode** for repeating out loud.
- **Research** for essays and in-depth work with sources.

### 33.3 Academic research

- Always ask for **verifiable sources** and check them: Claude can get titles, years and authors wrong.
- Use web search or Research to find real studies.
- For theses and papers, use Claude to structure, review and clarify, not to invent content.

### 33.4 Claude Science

**Claude Science** (beta, from the Pro plan; on Team and Enterprise plans it must be turned on by the administrator) is a workspace for scientists and researchers. It brings together in one place literature search (for example PubMed), Jupyter notebooks, R and compute terminals; it runs multi-step analyses, produces charts and paper drafts, and keeps the code and environment behind every result, so it is **verifiable and reproducible**. A reviewer agent checks citations and calculations. Computations can run on your computer, in Anthropic's cloud or on the lab's servers.

### 33.5 For teachers

```
Prepare a 50-minute lesson on [topic] for [class]:
objectives, opening activity, explanation, group exercise,
final check with an assessment rubric. Include adaptations for
students with specific learning difficulties.
```

### 33.6 Ready-made prompts

```
Turn these notes into 30 question/answer flashcards and create
an app to review them that shows the ones I get wrong more often.
```

```
Explain [concept] with an everyday analogy, then
check whether I have understood with 3 questions of increasing difficulty.
```

```
Reread my essay and tell me: clarity, structure, weak
arguments, sentences to rewrite. Do not rewrite it yourself: give me pointers.
```

### 33.7 Complete case with the result: the tutor who does not give the answer

**Request:**

```
I am in my third year of secondary school. I don't understand how
to solve quadratic equations. Don't give me the solutions: guide me
with questions. Exercise: x² − 5x + 6 = 0
```

**Claude's answer:**

> Great, we will get there together. First question: a quadratic equation has the form ax² + bx + c = 0. In your equation, what are **a**, **b** and **c**? Watch the sign of b!

**Student:** *a = 1, b = 5, c = 6*

> Nearly! a = 1 and c = 6 are right. For b, look carefully at the sign in front of the 5: the equation says **−5x**. So what is b?

**Student:** *−5*

> Exactly. Now let's calculate the **discriminant**, Δ = b² − 4ac. Try substituting the values yourself: what do you get?

It continues like this until the solutions (x = 2 and x = 3), then Claude suggests two similar exercises and one with a negative Δ, to check that the method is clear.

**Result:** the student reaches the solution on their own and understands the method, instead of copying it.

#### Chapter review

**Remember**

- Use Claude to understand, not to do your homework.
- Always check sources and citations.
- Claude Science is the workspace dedicated to scientific research.

**Test yourself**

1. Ask Claude to quiz you on a topic you are studying, one question at a time.

## 34. Work and everyday productivity

**Level:** Beginner and Intermediate

**In short:** you will use Claude to lighten everyday work: email, meetings, diary, documents and automations.

### 34.1 Email

With the mail connector, Claude can read, summarise and prepare drafts.

```
Summarise today's unread emails in 3 groups: to deal with now,
to deal with this week, for information only. For the urgent ones
prepare a draft reply.
```

### 34.2 Meetings

```
Before tomorrow's meeting with [client]: search the emails and
documents for everything about this client and prepare a
page with the history of the relationship, open issues and goals.
```

```
Here is the meeting transcript. Write the minutes with decisions
and tasks, and prepare the summary email for the attendees.
```

### 34.3 Diary and priorities

```
Look at my calendar for the week and the tasks that are due.
Tell me whether the workload is realistic, what I can move and block
two hours a day for focused work.
```

### 34.4 Automations

By combining connectors, scheduled tasks and, where available, Claude Duet (ch. 18 and 21), you can automate:

- the morning summary of emails and appointments;
- the weekly report to send to your boss;
- checking deadlines (invoices, contracts, renewals);
- collecting customer requests in a table.

### 34.5 Ready-made prompts

```
Every morning at 8 prepare a summary for me: today's appointments,
important emails that arrived overnight, tasks due, weather.
```

```
Turn this procedure that I do by hand every month [description]
into an automation: tell me what Claude can do on its own and what
I need to check myself.
```

```
Write a checklist for [recurring task] to use every time,
with the points I forget most often: [list].
```

### 34.6 Complete case with the result: a freelancer's morning

**Request (with the mail and calendar connectors on):**

```
Prepare my summary for today: appointments, emails I need to
answer today, and a plan for the day with two free hours
to work on the Rossi project.
```

**Claude's answer (excerpt):**

> **Today, Tuesday 15 December**
>
> **Appointments:** 10:00 call with Studio Bianchi (30 min) · 15:30 dentist.
>
> **Emails to deal with today:**
> 1. *Rossi Ltd* is asking for the draft quote by this evening. I have prepared a reply confirming you will send it by 6 pm.
> 2. *Accountant:* needs supplier Neri's November invoice. I found it in an email from 3 December: shall I forward it?
> 3. The other 14 emails are not urgent.
>
> **Proposed plan:** 9:00–10:00 emails · 10:00–10:30 call · **10:45–12:45 Rossi project** (blocked in the calendar) · 14:00–15:15 Rossi quote · 15:30 dentist · 17:00 send the quote.
>
> Shall I block the calendar and forward the invoice?

**Result:** in a minute the day is organised. Claude prepared the actions, but **asked for confirmation** before changing the calendar and sending emails.

### 34.7 More everyday uses

**Paperwork and forms:**

```
Explain to me in simple words this letter from the tax office
(attached): what they are asking for, by when, what happens
if I do not reply and which documents I need to prepare.
```

**Business travel:**

```
I need to be in Milan on Thursday at 10 and in Bologna on Friday at 2 pm,
starting from Rome. Suggest the most convenient arrangement with trains
and hotels near the stations, with indicative costs. Search online
for up-to-date timetables and prices.
```

**Voice notes and quick ideas:** on your phone, dictate an idea in voice mode (section 4.9) and ask: *"Turn what I said into a list of tasks and put them in a document called 'Ideas to develop'."*

**Tidying up your computer's files** (desktop app, with access to the folder):

```
The Downloads folder contains hundreds of files. Suggest how
to organise them into subfolders (invoices, contracts, photos, other) and
which look like duplicates. Do not move or delete anything until
I approve the list.
```

**Reasoned decisions:**

```
I have to choose between two job offers (details below). Give me
a table with estimated net salary, commuting time,
growth, risks; then ask me 5 questions to understand what matters most
to me, and only then give me your opinion.
```

### 34.8 A typical day with Claude

| Time | What Claude does | Tool |
|---|---|---|
| 8:00 | Summary of emails, appointments and deadlines | Scheduled task + connectors |
| 9:00 | Prepares the 11 o'clock meeting with the client's emails and documents | Connectors (18.7) |
| 11:30 | Minutes and tasks from the meeting transcript | Chat or Claude Docs |
| 14:00 | Analysis of the sales file and charts for the boss | Claude for Excel or Claude Data |
| 16:00 | Presentation for tomorrow's meeting | Claude Slides |
| 17:30 | List of open items and plan for tomorrow | Chat + calendar |

> **Tip.** Do not automate everything at once. Choose **one repetitive task** that weighs on you, hand it to Claude for two weeks, check the results and only then move on to the next.

#### Chapter review

**Remember**

- Email, meetings and diary become lighter with connectors.
- Scheduled tasks automate recurring work.

**Test yourself**

1. Automate a morning summary of your emails and appointments.

## 35. Images, photos and graphics

**Level:** Beginner and Intermediate

**In short:** you will discover what Claude can do with images (read them, analyse them, turn them into data) and how to get graphics even though Claude does not generate photographs.

### 35.1 Claude "sees" images

All current models read images. You can upload photos, screenshots, scans, charts, hand drawings, technical diagrams, and ask Claude to:

- **describe** what is in the image;
- **read the text** (in many cases even handwriting) and transcribe it;
- **extract data:** from a receipt, a utility bill, a photographed table, a chart;
- **analyse:** a sales chart, an interface to improve, an error on the screen;
- **compare** two images (for example two versions of a design).

### 35.2 Practical examples

**From photo to table**

```
I am attaching photos of 6 receipts from the business trip. Create a
table with date, merchant, category (food, accommodation, transport)
and amount, then the total by category. Flag any receipts that
are hard to read.
```

**Error on the screen**

```
I am attaching a screenshot of the error I see when I open the
invoicing program. What does it mean and what can I do?
```

**Handwritten notes**

```
Transcribe these handwritten notes and reorganise them into a
tidy document with headings and lists.
```

**A chart to interpret**

```
Explain this chart to me as you would to someone who never reads charts:
what it shows, what the main message is, are there any visual tricks
(for example axes that do not start at zero)?
```

**A room to furnish**

```
Here is a photo of my living room (4x5 metres). Suggest 3 ways of
arranging the sofa, table and bookcase, with pros and cons, and a
shopping list with price ranges.
```

### 35.3 Limits in reading images

- Blurred, small or very dark images reduce accuracy: ask Claude to **flag what it cannot read well**.
- Numbers read from a photo should always be double-checked if they matter (amounts, codes, dosages).
- Claude does not recognise people by their face and does not identify who appears in a photo.

### 35.4 Creating graphics without generating photographs

Claude **does not generate photographs or realistic images** the way specialised image generators do. But it can create a lot of graphics in other ways:

| What you need | How Claude does it |
|---|---|
| Social media graphics, flyers, banners | **Claude Design** (ch. 15) |
| Icons, simple logos, vector illustrations | **SVG** drawings created with code, editable |
| Diagrams, concept maps, org charts | **Artifacts** or diagrams (for example Mermaid) |
| Charts from data | Claude Data, Artifacts, Excel (ch. 16, 30) |
| Infographics | Artifacts or Claude Design |
| Objects to 3D print or build | **Claude 3D Builds** (see 35.6) |
| Photographic images | A dedicated image generator: Claude writes you the **perfect prompt** to use with it |

```
Create a simple SVG icon for my recipe app: a stylised pot
with steam, two colours (sage green and white),
clean lines, suitable for small sizes too.
```

```
Write a detailed prompt for an image generator:
a photo of a table laid for Christmas dinner in rustic style,
warm candlelight, shot from above.
Also give me 3 style variants.
```

### 35.5 Accessibility

Claude is very useful for making images accessible: it writes **alternative text** (alt text) for websites and social media, describes images for blind people, checks the colour contrast of a design.

```
Write the alternative text for these 5 product photos from my
online shop: at most 125 characters, descriptive, without "image of".
```

### 35.6 3D objects with Claude 3D Builds (beta)

**Claude 3D Builds**, in beta since 21 December 2026 on the **Pro, Max and Ultra** plans, designs real objects: describe what you need and Claude creates a 3D model to refine, print or build.

1. In **Settings › Capabilities** check that code execution and file creation are on.
2. In a chat, ask to use 3D Builds and describe the object, its **sizes** and how you will make it. You can attach a photo, a sketch or a CAD file (STEP, STL, 3MF, OBJ). The first model takes a few minutes.
3. Ask for changes in words, or change the sizes directly on the model.
4. Try it with the simulation or with the **stress test**, which estimates where a part might bend or break.
5. Open **Build it** for the parts list and the instructions, then export to 3MF or STL for 3D printing, or to STEP for other CAD programs.

```
Use 3D Builds. Design a desk stand for my phone:
the phone is 78 mm wide and 10 mm thick with its case, tilted
at 60 degrees, with an opening for the charging cable. I will 3D
print it in PLA. Before you start, ask me the questions you need.
```

It works best on the web or in the desktop app and uses more than a normal chat. Claude refuses to design weapons (replicas included) and to recreate copyrighted characters.

> **Warning.** The tests are only estimates: they check one part at a time and do not consider joints, impacts or tipping over. Always test in the real world anything that has to bear weight or that someone's safety depends on.

#### Chapter review

**Remember**

- Claude reads photos, scans, charts and handwritten notes.
- It does not generate photographs: for graphics use Claude Design, SVG, Artifacts or a dedicated generator.
- With Claude 3D Builds (beta, Pro to Ultra) it designs objects to 3D print: the strength tests are only estimates.

**Test yourself**

1. Photograph 3 receipts and have Claude create an expense table.

## 36. Claude for your profession

**Level:** Beginner and Intermediate

**In short:** profession by profession, you will find the most useful uses, ready-made prompts and the precautions to respect.

> **Golden rule.** In every profession Claude prepares, organises, explains and proposes; the decision and the responsibility stay with the professional. Client and patient data must be handled according to the GDPR and professional ethics rules: anonymise it whenever possible and use business plans, with the contractual guarantees they offer.

### 36.1 Lawyers and law firms

**Useful uses:** first reading and summary of contracts and court documents; comparing versions; outlines of pleadings and briefs; preliminary research to be checked against official databases; explanations for clients in plain language.

```
Summarise this commercial lease in a table:
parties, term, rent and inflation indexation, termination, costs borne
by the tenant, unusual clauses. Always give the clause number.
```

```
Explain to my client, in non-technical language and in half a page,
what this clause means and what risks it carries.
```

> **Caution.** Every reference to laws and judgments must be checked against official sources: Claude can cite article or case numbers inaccurately.

### 36.2 Accountants and consultants

**Useful uses:** analysis of financial statements and bank statements; explanations of obligations for clients; information circulars; checking spreadsheets and formulas; deadline calendars.

```
From this financial statement (PDF) calculate the main ratios: liquidity,
debt, ROE, ROI, operating margin. Comment on each ratio in
one line and flag the points that need attention.
```

```
Write a circular for self-employed clients on the
tax deadlines for the first half of the year, in simple language.
Mark every date or amount with [TO BE CHECKED].
```

> **Caution.** Tax rules change often: use web search and always check official sources (the tax authority, the official gazette).

### 36.3 Doctors and healthcare professionals

**Useful uses:** information material for patients in plain language; summaries of scientific articles; organising the practice's diary and procedures; translations for foreign patients; preparing conference presentations.

```
Write a one-page information sheet for patients who
are having a colonoscopy: preparation in the 3 days before,
what to expect, when to call the practice. Simple language.
```

> **Caution.** Claude does not replace clinical judgement: diagnoses, treatments and doses are the doctor's responsibility. Do not enter identifying patient data on personal plans.

### 36.4 Teachers and trainers

**Useful uses:** lessons, tests and assessment rubrics; material differentiated by level and for students with specific learning difficulties or special educational needs; exercises with solutions; interactive quizzes (Artifacts); communications to families.

```
Prepare a 10-question test on [topic] for [class] in
two versions (A and B) of equal difficulty, with solutions and an
assessment rubric. Also prepare a simplified version for students
with dyslexia: large font, short sentences, no double negatives.
```

### 36.5 Small and medium-sized businesses and shopkeepers

**Useful uses:** text for the website and social media; replies to customers and reviews; quotes and price lists; sales analysis; internal procedures; finding grants and funding (to be checked); small custom tools with Artifacts.

```
I have a hardware shop in Brescia. Create a quote template
for customers who ask for custom work: header,
items, 22% VAT, payment terms, valid for 30 days.
```

```
Analyse my shop's Google reviews (I paste them below) and
tell me the 3 most cited strengths and the 3 most cited problems, with proposals.
```

### 36.6 Public administration

**Useful uses:** rewriting administrative texts in plain language; summaries of regulations and circulars; forms; answers to citizens' frequently asked questions; minutes.

```
Rewrite this public notice in plain language that all citizens
can understand, without changing its legal content. Short
sentences, active voice, technical terms explained the first time.
```

> **Caution.** Public bodies must follow their own internal rules on the use of AI and national guidelines; citizens' data requires particular care.

### 36.7 Creatives, journalists and communicators

**Useful uses:** brainstorming, outlines, text revision, headlines, adapting for different channels, consistency checks, finding sources to check.

```
Here is the draft of my article. Do not rewrite it: point out the
unclear passages, the claims that need a source, the
repetitions and 5 alternative headlines.
```

### 36.8 Developers and IT professionals

See chapters 23–25 and 27. In short: Claude Code for everyday work on code, review and security; the API and Agent SDK to integrate Claude into products; MCP to connect company systems.

#### Chapter review

**Remember**

- In every profession Claude prepares and proposes; the responsibility stays with the professional.
- Anonymise client and patient data and check laws and numbers.

**Test yourself**

1. Try the prompts for your profession on a real, anonymised case.
