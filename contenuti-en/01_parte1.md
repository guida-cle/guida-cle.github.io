# Part I — Getting started with Claude

## 1. What Claude is

**Level:** Beginner

**In short:** you will understand what Claude is, who makes it, how it works "behind the scenes" and, above all, what it can and cannot do.

### 1.1 Anthropic and Claude

Claude is an artificial intelligence assistant developed by **Anthropic**, a US company founded in 2021 that works on AI research and safety. The name "Claude" refers both to the app you use (on the web, on your computer or on your phone) and to the family of **language models** that powers it.

Anthropic focuses on two goals: making Claude **helpful**, that is genuinely able to help you at work and in your studies, and **safe**, that is honest, careful not to cause harm and respectful of people. You notice this in everyday use: Claude tends to say when it is not sure about something, asks for confirmation before taking important actions and refuses harmful requests.

### 1.2 How a language model works, simply explained

A language model is a program trained on a huge amount of text: books, websites, code, articles. During training it learns the relationships between words and concepts, until it can **predict which text makes sense to write next** after a given starting text.

![Figure 1. How a language model turns your request into an answer](img/f01_modello.png){width=16cm}

Put like that it sounds modest, but this ability, scaled up enormously, makes it possible to:

- understand questions written in natural language, including casual everyday language;
- reason step by step, do calculations, compare options;
- write texts, code, tables, presentations;
- read and interpret documents, images, charts and spreadsheets.

Text is processed in small pieces called **tokens** (on average a token is about three quarters of a short word, or a syllable of a long word). Tokens are used to measure how much text Claude can read at once and how much it costs to use it through the API.

> **For experts.** Current Claude models use **adaptive reasoning**: before answering they can "think" for a variable amount of time, deciding on their own how much to reason based on how hard the task is. The amount of reasoning is set with the **effort** level. We cover this in chapter 2.

### 1.3 What Claude can do

In this manual you will see Claude at work in many fields. Here is an overview:

| Field | Examples |
|---|---|
| Writing | Emails, articles, reports, translations, proofreading |
| Study | Explanations, summaries, exercises, mock exams |
| Office work | Documents, presentations, spreadsheets, meeting minutes |
| Analysis | Reading long PDFs, data analysis, charts, dashboards |
| Programming | Writing, explaining, fixing and testing code in dozens of languages |
| Building apps and websites | From an interactive prototype to an app published online |
| Projects | Planning, roadmaps, documentation, task management |
| Video and graphics | Scripts, storyboards, animations, graphic projects |
| Automation | Scheduled tasks, agents that work autonomously, connections to other apps |

### 1.4 What Claude cannot do (and why it matters)

Knowing the limits is the first step to using any tool well.

- **It can make mistakes.** Claude can produce information that is false but convincingly written: these are called **hallucinations**. It happens especially with very specific data (dates, quotes, numbers, legal references). Always check important information.
- **It has a knowledge cut-off.** Current models know facts up to **June 2026** (Fable and Haiku) or **October 2026** (Opus and Sonnet). For later events Claude has to search the web (chapter 11).
- **It does not remember everything forever.** It remembers what is in the current conversation and, if you turn on memory, some information between conversations (chapter 10).
- **It does not generate realistic videos or photographs.** It can create graphics, code-based animations and visual designs, but it is not a photorealistic image or film generator (chapter 31).
- **It does not act without permission.** When it works on your computer, in the browser or with your apps, Claude asks for confirmation before important actions, unless you give it more autonomy.

> **Golden rule.** Treat Claude like a very knowledgeable and extremely fast collaborator who can sometimes get distracted: delegate the work, then check the result.

### 1.5 Claude and other assistants

There are other assistants based on language models, such as OpenAI's ChatGPT or Google's Gemini. Each has different strengths. Claude is particularly appreciated for:

- the quality of its writing and how natural it sounds in many languages;
- its programming skills and "agentic" work, that is carrying long tasks through many steps;
- the large amount of text it can read at once (up to about one million tokens);
- its focus on safety and honesty.

### 1.6 Ready-made prompts

```
Explain in simple words what you are and what you can do for me.
I work as [profession] and I use my computer mostly for [activities].
Give me 10 concrete examples of how you could help me during my day.
```

```
What are your main limitations? List them and for each one tell me
how I can spot a mistake and how to check it.
```

#### Chapter review

**Remember**

- Claude is an Anthropic assistant based on language models that process text as tokens.
- It can make mistakes (hallucinations) and knows facts up to June or October 2026, depending on the model: check important information.
- Delegate to Claude, but always check the result.

**Test yourself**

1. Ask Claude to introduce itself and list 10 ways it can help you in your work.
2. Ask it about a very recent event with and without web search and compare the answers.

## 2. Claude's models

**Level:** Beginner, with Intermediate deep dives

**In short:** you will get to know the available models, how they differ and how to choose the right one for each task.

### 2.1 The current family

Claude is not a single program but a family of models with different sizes and capabilities. In December 2026 there are four main models:

![Figure 2. The four main models, from fastest to most powerful](img/f02_modelli.png){width=16cm}

| Model | Characteristics | When to use it |
|---|---|---|
| **Claude Fable 5.2** | The most powerful, for very complex reasoning and long, autonomous work | Hard problems, in-depth research, complex software projects |
| **Claude Opus 5.6** | Highly intelligent, designed for long-running work and coding | The recommended starting point for most demanding work |
| **Claude Sonnet 5.6** | The best balance of speed and intelligence | Everyday use: writing, analysis, programming |
| **Claude Haiku 5.5** | The fastest and cheapest | Quick answers, simple and repetitive tasks |

All four:

- read text and images and reply with text (which can become documents, code, charts and more);
- speak many languages;
- have a **context window** of 1 million tokens;
- can write answers of up to 128,000 tokens;
- have reliable knowledge up to June 2026 (Fable 5.2 and Haiku 5.5) or October 2026 (Opus 5.6 and Sonnet 5.6).

**Opus 5.6 and Sonnet 5.6** came out on 21 December 2026, replacing the 5.5 models. Opus 5.6 is stronger at long, complex work and reads charts, diagrams and 3D designs better; Sonnet 5.6 is more dependable at everyday work, for example fixing bugs, checking spreadsheets and writing reports. Sonnet 5.6 is the default model on the Free plan; both are available on paid plans (on Enterprise the administrator turns them on, see 38.5).

Older models (such as Opus 5.5, Sonnet 5.5 or the 4.x series) are still available for people using them in their own applications, and there is also **Claude Mythos**, reserved for verified organisations for specific uses such as cybersecurity.

### 2.2 Which model to choose

In the Claude app you choose the model from the selector next to the box where you type. Some models are only available on certain plans (chapter 3). A practical rule:

1. **Start with the default model** the app suggests: it is chosen to work well in most cases.
2. **Switch to a more powerful model** (Opus or Fable) if the task is complex: a long analysis, a programming project, a problem where Claude makes mistakes.
3. **Use a faster model** (Sonnet or Haiku) for simple questions, quick drafts or when you want to save on usage limits.

> **Note.** The most powerful models use up your plan's usage limits faster. If you often hit the limit, use lighter models for simple tasks.

> **If Claude switches model by itself.** When a message touches on sensitive topics, such as offensive cybersecurity or certain biology research, an automatic check may have an earlier model answer or may block the request. It can also happen with harmless questions: use the selector to go back to the model you were using, or rewrite the message with clearer context.

### 2.3 Reasoning and effort levels

Current models can "think" before answering: they analyse the problem, weigh alternatives, check their steps. This is called **adaptive reasoning** because the model itself decides how much to think based on difficulty.

You can influence how much Claude reasons with the **effort level**:

- **low:** quick answers, little reasoning;
- **medium:** a balance of speed and accuracy;
- **high:** in-depth reasoning;
- **extra high (xhigh):** for long, difficult work, for example in programming;
- **max:** the highest level, for the very hardest problems; it uses much more and often improves the result only slightly.

In the app, open the model menu next to the send button and choose **Effort**: the recommended level for each model is marked as the default. With Opus 5.6 and Sonnet 5.6 it is best to start from **medium** and go up only if the result is not good enough.

More effort means more accurate answers on hard tasks, but also more time and more usage.

### 2.4 The context window

The **context window** is the amount of text Claude can "keep in mind" at once: your messages, its answers, uploaded documents. One million tokens is about 555,000 words: the equivalent of several full novels.

![Figure 3. What fills the context window](img/f03_contesto.png){width=16cm}

Even though the window is large, remember that:

- very long conversations make answers slower and use more of your limits;
- when you change topic, it is better to open a **new conversation**;
- for long work spread over several conversations, use **Projects** (chapter 8).

> **For experts.** Through the API each model has a precise identifier: `claude-fable-5-2`, `claude-opus-5-6`, `claude-sonnet-5-6`, `claude-haiku-5-5`. The "manual" extended thinking of older models (with a fixed token budget) has been replaced by adaptive reasoning, controlled by the `effort` parameter. With the Batch API the 5.5 models can go up to 300,000 output tokens; Opus 5.6 and Sonnet 5.6 stop at 128,000. See chapter 25.

### 2.5 Ready-made prompts

```
I need to [describe the task]. Do you think it is a simple or complex task?
Which Claude model and which effort level do you recommend, and why?
```

#### Chapter review

**Remember**

- Fable is the most powerful, Opus the starting point for demanding work, Sonnet the balance, Haiku the fastest.
- The effort level controls how much Claude reasons.
- The context window is 1 million tokens: for new topics open a new chat.

**Test yourself**

1. Make the same complex request with two different models and compare quality and speed.

## 3. Plans, accounts and where to use Claude

**Level:** Beginner

**In short:** you will find out which plans exist, what each includes, how usage limits work and on which devices you can use Claude.

### 3.1 Plans for individuals

| Plan | Price (December 2026) | Who it is for |
|---|---|---|
| **Free** | Free | People who want to try Claude or use it occasionally |
| **Pro** | $20 per month ($17 per month billed annually) | People who use Claude every day, including for coding |
| **Max** | $100 per month | Heavy users: 5 times the usage of Pro |
| **Ultra** | $200 per month | Very intensive professional use: 10 times the usage of Pro, no 5-hour limit for verified accounts |

![Figure 4. Individual plans and what each tier adds](img/f04_piani.png){width=16cm}

**What the Free plan includes:** chat on web, desktop and phone; web search; file creation; code execution; memory; connectors; Artifacts; Skills; Claude Sheets and Whiteboards (boards cannot be shared); incognito chats; up to 5 projects. It does not include Claude Code or Research.

**What Pro adds:** more usage, Claude Code, Research, unlimited projects, the most powerful models such as Opus, Claude in Chrome, Microsoft 365 and Google Workspace integration, scheduled tasks, Claude Duet (not yet available in the EU, see 3.5), Claude Science, Claude Data, Claude 3D Builds (beta, see 35.6) and sharing of Whiteboards boards.

**What Max adds:** five times the usage of Pro, the Fable model included up to half of the weekly limit, $100 per month of API credits and early access to new features.

**What Ultra adds:** ten times the usage of Pro, $200 per month of API credits and, for verified accounts, no 5-hour limit.

### 3.2 Plans for teams and companies

| Plan | Price | Main features |
|---|---|---|
| **Team** | $25 per user per month ($20 billed annually); Premium seat $125 ($100 annually) | 2 to 150 users; central billing, single sign-on (SSO), shared Skills, Claude Motion, Claude Tag, search across company documents |
| **Enterprise** | $20 per user per month plus usage at API rates, minimum 20 users | Everything in Team, plus advanced security and compliance controls (audit logs, custom data retention, HIPAA option, Claude Security) |

### 3.3 How usage limits work

Every plan has **usage limits**: a cap every 5 hours and a weekly cap. Usage depends on:

- the length of conversations and uploaded documents;
- the chosen model (the most powerful use more);
- the effort level;
- background tasks, agents and Claude Code.

When you reach the limit, the app tells you and says when you can continue. On paid plans you can also buy extra **usage credits**.

> **Tips to make your limits last.** Open a new conversation when you change topic; use Sonnet or Haiku for simple things; upload only the parts of a document you need; use Projects instead of re-uploading the same files in every chat.

### 3.4 Where you can use Claude

- **On the web:** at claude.ai, from any browser.
- **Desktop app:** for Windows and macOS, and in beta for Linux (Ubuntu and Debian). The desktop app adds features such as computer use and connecting local folders.
- **Mobile app:** for iPhone, iPad and Android, with voice mode and Home Screen widgets.
- **In the Chrome browser:** with the Claude in Chrome extension (chapter 21).
- **In office apps:** Excel, PowerPoint, Word, Outlook and Google Workspace (chapter 22).
- **In the terminal and code editors:** with Claude Code (chapters 23 and 24).
- **In your own applications:** through the API (chapter 25).

### 3.5 Claude in Italy and the European Union

Claude is available across the EU, with the interface and answers in many languages. Some things to know:

- **Prices:** Anthropic publishes them in dollars, excluding taxes; the amount charged in euros may vary because of VAT and exchange rates.
- **Features not yet available:** in December 2026 **Claude Duet** is not active for plans billed in the European Economic Area, the United Kingdom and Switzerland. Availability depends on the billing country, not on where you are.
- **Claude Motion** is reserved for Team and Enterprise plans, in the EU as elsewhere.
- **Memory:** on Free, Pro and Max plans it is on by default; you can turn it off in Settings (chapter 10).
- **European rules:** the GDPR and the AI Act apply to people using Claude in the EU, especially at work (chapter 37).

> **Tip.** Before relying on a newly announced feature, check Anthropic's help centre to see whether it is available in your country: new features often arrive in the United States first.

### 3.6 Creating an account

1. Go to claude.ai or download the app.
2. Sign up with an email address or a Google or Apple account.
3. Confirm your email and choose a plan (you can start with Free and upgrade at any time).

### 3.7 Privacy and data management

In the app's **Settings** you will find the privacy options: you can decide whether your conversations may be used to improve the models, manage memory, export or delete your data. **Incognito chats** are not saved in your history and do not use memory.

> **Warning.** Never enter passwords, full banking details or other people's sensitive data unless strictly necessary. On business plans the data rules are set by the administrator. We go deeper in chapter 37.

#### Chapter review

**Remember**

- Free to try, Pro for daily use and Claude Code, Max and Ultra for heavy use, Team and Enterprise for organisations.
- Limits are calculated every 5 hours and every week.
- In the EU some features (such as Duet) are not available yet.

**Test yourself**

1. Check your plan, your limits and the privacy options in Settings.

## 4. First steps: the interface and "one Claude"

**Level:** Beginner

**In short:** you will have your first conversation, learn to upload files and personalise answers, and understand how Claude works today, including on its own.

### 4.1 Your first conversation, step by step

1. Open Claude: you will see a text box in the middle of the screen.
2. Type a request in plain language, as you would to a person. For example: *"Help me organise dinner for 8 people on Saturday night with a budget of 100 euros."*
3. Press **Enter**. Claude answers in a few seconds.
4. **Keep the conversation going:** you can ask for changes ("drop the fish, one guest is allergic"), more detail or a different format ("give me the shopping list as a table").

You do not need special language: the clearer and more complete you are, the better the result. In Part II you will learn to write truly effective requests.

### 4.2 The parts of the interface

- **Text box:** where you type. Next to it are the buttons to attach files, turn on tools and choose the model.
- **Sidebar:** holds your conversation history, Projects, Artifacts and other creations.
- **Model selector:** to choose between Fable, Opus, Sonnet and Haiku (depending on your plan).
- **Tools:** web search, Research, connectors, response style.
- **Settings:** profile, preferences, memory, privacy, connectors, Skills, billing.

![Figure 5. The main areas of the Claude app (indicative diagram: the real look may change)](img/f05_interfaccia.png){width=16cm}

### 4.3 Uploading files and images

You can drag a file into the conversation or use the paperclip (or "+") button. Claude reads:

- text documents, PDF, Word;
- Excel spreadsheets and CSV files;
- presentations;
- images, photos, screenshots, charts and scans;
- code files.

Example requests: *"Summarise this contract and flag the risky clauses"*, *"What is wrong with this chart?"*, *"Turn this photo of a receipt into a table"*.

### 4.4 Personalising answers

- **Personal preferences:** in Settings you can tell Claude who you are and how you like answers (for example "Always answer concisely, with practical examples"). They apply to all conversations.
- **Response styles:** you can pick a style (for example more concise, more formal, more explanatory) or create your own from a sample text.
- **Memory:** Claude can remember useful information between conversations (chapter 10).

### 4.5 Voice and mobile devices

In the mobile and desktop apps you can talk to Claude: dictate your request or use **voice mode** for a spoken conversation. Section 4.9 explains how to use it step by step. It is handy in the car (without getting distracted), while cooking or to practise a foreign language.

### 4.6 One Claude: chat, work and creation in one place

Until summer 2026 there were separate modes: chat for conversation and **Cowork** for handing Claude longer jobs. Since **16 September 2026** they have become **one Claude**. In practice:

![Figure 6. With "one Claude" a request can become an answer, a creation or autonomous work](img/f06_unsolo.png){width=16cm}

- **you do not have to choose where to put a task:** Claude works out on its own whether an answer is enough, whether it needs to create a document, a presentation or a design, or whether it should work at length with your tools;
- **jobs keep running even when you close your computer:** you can check progress from your phone;
- **Claude asks before acting:** by default it asks for confirmation before actions; if you want, you can turn on a mode where it works autonomously and only checks in when needed;
- **everything it creates lives at a single shareable link**;
- **you can schedule recurring tasks**, such as a weekly report.

> **Example.** Type: *"Every Monday at 9 prepare a summary of last week's important emails and put it in a document."* With the right connectors (chapter 18), Claude creates a scheduled task and runs it every week.

### 4.7 Organising conversations

- **Rename** important conversations with a clear title.
- **Move them into a Project** to keep them with their reference documents (beta feature on Pro, Max and Ultra).
- **Use search** in the sidebar to find a past chat.
- **Open a new chat** for each different topic: answers will be more precise.

### 4.8 Ready-made prompts

```
This is my first time using you. Give me a guided tour: ask me 5 questions
about myself and my work, then suggest 5 concrete ways you can
help me right away.
```

```
I am attaching [document]. Read it and tell me: what it is about in 3 lines,
what the most important points are, and which questions I should ask you
to understand it better.
```

### 4.9 The mobile app and voice mode in practice

The app for **iPhone, iPad and Android** is the same Claude you use on your computer: you find the same conversations, projects and memory. It is the best way to use Claude on the go: photograph a document, dictate an idea, check a long job started from your computer.

**Voice mode** is available on all plans, including Free, on the phone, the desktop app and the web (even from Apple Watch).

1. **Start it:** on the phone tap the voice icon next to the microphone in the text field; on the computer click the sound-wave icon at the bottom right.
2. **Choose how to talk:** hands-free (Claude answers when you pause) or *push to talk*, handier in noisy places.
3. **Set the spoken language** in the voice settings: it is separate from the app language. Languages other than English are still in beta, so pronunciation of names and technical terms may not be perfect.
4. **Choose the voice** and speed in the settings.

During a voice conversation Claude can use connectors (Gmail, Google Calendar, Google Docs, Slack and others): on the Free plan you can connect one, on paid plans more. Voice conversations count towards your plan's normal limits. Voice uses the same models as chat, except **Claude Fable**, which is not available in voice mode.

**Uses that work well by voice:**

- *"Let's review chapter 4 of contract law: quiz me and correct me."*
- *"What's on my calendar tomorrow? Move the 3 pm meeting to Thursday and draft the notice."*
- *"I have an idea for a new service, help me think it through by asking me questions."*
- conversation in a foreign language for practice, with corrections at the end.

> **Tip.** While driving, use hands-free mode and short commands only: safety comes first.

#### Chapter review

**Remember**

- You write to Claude as you would to a person, in plain language.
- You can attach documents, images and spreadsheets.
- With "one Claude" a request can become an answer, a creation, autonomous work or a scheduled task.

**Test yourself**

1. Set your personal preferences and upload a document asking for a 5-point summary.
