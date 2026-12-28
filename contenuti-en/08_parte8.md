# Part VIII — Safety, administration and good practice

## 37. Using Claude responsibly

**Level:** All

**In short:** you will learn to protect your data and other people's, to check what Claude produces and to respect the rules on copyright and AI.

### 37.1 Privacy and sensitive data

- **Share only what is necessary.** If a document contains personal data that the task does not need, remove it or replace it (for example "Client A" instead of the name).
- **Never passwords, card numbers or secret keys** in conversations.
- **Other people's data** (clients, patients, employees): respect the GDPR and your organisation's rules; at work use the Team or Enterprise plans, which offer stronger contractual guarantees.
- **Check your privacy settings** (ch. 3) and use incognito chats for sensitive topics.
- **Agents and connectors:** give only the permissions needed and review connected services regularly.

### 37.2 Always check

Claude can be wrong with great confidence. Check in particular:

- numbers, dates, names, quotations and legal references;
- medical, legal, tax and financial advice (always ask a professional for confirmation);
- code that goes into production (tests and review);
- actions proposed by an agent before approving them.

A useful technique: ask Claude itself *"Which parts of your answer are the least certain and how can I check them?"*.

### 37.3 Copyright and generated content

- Use Claude to create your own content, not to copy other people's work.
- Do not ask it to reproduce protected texts in full (books, articles, songs).
- If you publish content created with the help of AI, review it and take responsibility for it; in some contexts (school, university, journalism, publishing) you may be required to declare it.
- Check Anthropic's terms of use for the commercial use of content.

### 37.4 AI and European rules

The European Union has adopted the **AI Act**, the regulation on artificial intelligence, which comes into force in stages between 2025 and 2027. For people using an assistant like Claude in everyday life little changes; for companies the main points are:

- **training** for staff who use AI;
- **transparency** when generated content is presented to the public or when people interact with an AI system;
- stricter rules for high-risk uses (for example recruitment, credit, healthcare).

> **Note.** The rules and deadlines of the AI Act are being clarified with successive guidelines: if you use Claude at work for sensitive activities, ask a consultant or your trade association.

### 37.5 Good practice in brief

1. Delegate, but check.
2. Give context, not sensitive data.
3. Keep responsibility for decisions.
4. Give agents only the permissions they need.
5. Use sources to check.
6. Be transparent when needed.

#### Chapter review

**Remember**

- Share only the data needed; never passwords or payment details.
- Check numbers, quotations and specialist advice.
- The GDPR and the AI Act also apply to people who use Claude.

**Test yourself**

1. Review your account's privacy and memory settings.

## 38. Administering Claude in teams and companies

**Level:** Intermediate and Advanced

**In short:** you will see how Claude is set up and managed in an organisation with the Team and Enterprise plans: users, security, tools, costs and rules.

### 38.1 Team or Enterprise?

| Need | Team | Enterprise |
|---|---|---|
| Number of users | From 2 to 150 | From 20 upwards |
| Centralised billing | Yes | Yes |
| Single sign-on (SSO) | Yes | Yes |
| Automatic user provisioning (SCIM) | — | Yes |
| Granular roles and permissions | Basic | Advanced |
| Audit logs and compliance API | — | Yes |
| Custom data retention | — | Yes |
| Spending limits and API-rate usage | Shared API credits | Yes |
| Healthcare data option (HIPAA) and Claude Security | — | Yes |

### 38.2 First steps for the administrator

1. **Create the organisation** and choose the plan; on Team you can assign Standard or Premium seats (5 times the usage) depending on who uses Claude most intensively.
2. **Set up sign-in:** a verified company domain and, if available, single sign-on with the company system (SSO).
3. **Invite users** or, on Enterprise, connect automatic provisioning.
4. **Decide which features are on:** memory, web search, connectors, Skills, Claude Code, Docs, Slides, Design and the other beta products.
5. **Prepare shared material:** team projects, company Skills, approved plugins.
6. **Write an internal policy** and train people (see 38.6).

The **Organisation settings** section gathers everything: since December 2026 it has a home page with recommended next steps, searchable sections and notifications.

### 38.3 Connectors, Skills and plugins

- **Connectors:** the administrator decides which are allowed; for example Google Drive yes, personal services no.
- **Organisation Skills:** they are published in an internal library, optionally with prior approval and a security check, and reach everyone automatically.
- **Plugins:** on Enterprise they can also be managed through the API, from company systems.

### 38.4 Claude Code in companies

Administrators can distribute **managed settings** that no developer can override: permission rules, allowed models, maximum effort level, authorised MCP servers, minimum Claude Code versions. They are distributed from the claude.ai admin console, with device management tools (MDM) or with a `managed-settings.json` file. For cloud sessions there are also environments hosted on the company's infrastructure (beta for Team and Enterprise).

### 38.5 Costs and usage control

- **Usage analytics:** who uses Claude, how much, with which tools.
- **Spending limits** per user or group (Enterprise).
- **Cost tags** (beta, Enterprise): chats, Claude Code sessions and tasks can be tagged with a cost centre; projects can also have tags set through the API.
- **Automatic model router** (beta, Enterprise): chooses the right model and effort for each new chat, to balance quality and cost.
- **New models** (Enterprise): Opus 5.6 and Sonnet 5.6 are off until an owner turns them on in Organisation settings → Models. On 5 January 2027 access and default models will update based on the current settings: anyone who does not want this has to opt out before that date.

### 38.6 Internal policy and training

A good policy on the use of Claude at work answers these questions:

- For which activities is it encouraged and for which is it forbidden?
- Which data may be entered (and which never: for example health data, payment card data)?
- Who checks content before it leaves the company?
- When must the use of AI be declared to clients or users?
- Who should people turn to with doubts and reports?

```
Write a 2-page company policy on the use of Claude for
a 40-employee company in the insurance sector: principles,
permitted uses, forbidden uses, forbidden data, human review,
mandatory training, sanctions, contact person. Clear language.
```

> **Note.** The European AI Act requires organisations that use AI systems to ensure a sufficient level of AI literacy among their staff: this manual can be a starting point for internal training.

#### Chapter review

**Remember**

- Team for groups of up to 150 people, Enterprise for advanced security and compliance needs.
- The administrator controls features, connectors, Skills, costs and Claude Code settings.
- An internal policy with training is needed.

**Test yourself**

1. With Claude, write a draft policy on the use of AI for your organisation.

## 39. Troubleshooting

**Level:** All

**In short:** you will find solutions to the most common problems and answers to the most frequent questions.

### 39.1 Common problems

| Problem | What to do |
|---|---|
| I have reached the usage limit | Wait for the reset shown; use a lighter model; open new chats instead of lengthening old ones; consider a higher plan or extra credits |
| The answer is generic | Add context, goal, examples and format (ch. 5) |
| Claude made up some information | Ask for the source; turn on web search; check; point out the error in the conversation |
| The conversation has become slow or confused | Open a new chat and summarise the key points, or use a Project |
| Claude cannot see my file | Check the format and size; for very large files upload only the useful parts |
| A connector is not working | Disconnect and reconnect it; check the permissions in the service; make sure it is on in the conversation |
| A feature does not appear | Check your plan, whether the app is up to date and, on business plans, whether the administrator has turned it on |
| Claude Code will not start | Run `claude --version` and `/doctor`; see the installation troubleshooting guide |

### 39.2 When Claude refuses a request

Claude refuses requests that could cause harm (for example weapons, illegal activities, content that harms other people). Sometimes it can be too cautious with a legitimate request: in that case **explain the context and purpose** ("I am a nurse and I need to explain to patients..."). If the request is legitimate, that is usually enough.

### 39.3 Frequently asked questions

**Does Claude use my conversations for training?**\
It depends on your privacy settings and your plan: you can check and change this in Settings. On business plans the agreements with the organisation apply.

**Is Claude connected to the internet?**\
Yes, when it uses web search, Research, connectors or the browser. Otherwise it uses its own knowledge, which goes up to June or October 2026, depending on the model.

**Can I use Claude for work and sell what it creates?**\
In general yes, in line with Anthropic's terms of use and the law; responsibility for the content remains yours.

**Can Claude replace a doctor, a lawyer or an accountant?**\
No. It can help you understand, prepare and ask the right questions, but important decisions must be taken with a professional.

**Which plan is right for me?**\
Start with Free. Move to Pro if you use it every day or want Claude Code and Research; to Max or Ultra if you often hit the limits; to Team if several people use it at work.

**Does Claude speak Italian (and other languages) well?**\
Yes: it understands and writes Italian, English and many other languages very naturally, in different registers too (formal, conversational, technical).

**Can Claude create images or photos?**\
It does not generate realistic photographs. It creates graphics with Claude Design, icons and illustrations in SVG, diagrams and charts; for photos it can write the prompt to use in a dedicated image generator (chapter 35).

**Can Claude edit my videos?**\
It does not edit footage the way a person would in an editing program, but it writes scripts and subtitles, creates animations (Motion, Remotion) and automates cuts, conversions and merges with FFmpeg (chapter 31).

**Is the data I upload safe?**\
Claude uses files to answer you; the rules on retention and training depend on your settings and your plan. Do not upload data you are not allowed to share and, at work, follow the internal policy (chapters 37 and 38).

**Why does Claude sometimes give different answers to the same question?**\
Models generate text non-deterministically: every answer is new. For more consistent results give precise instructions, examples and a format.

**Can I use Claude without an internet connection?**\
No: Claude runs on Anthropic's servers, so a connection is needed.

**Can Claude browse websites for me?**\
Yes, with Claude in Chrome or with the desktop app's built-in browser, asking for confirmation for important actions (chapter 21).

**What is the difference between a Project and memory?**\
Memory remembers facts about you across conversations; a Project gathers documents, instructions and chats on a specific topic. Each project also has its own memory (chapters 8 and 10).

**Do I need to know how to program to use Claude Code?**\
Not for simple projects: describe what you want and Claude Code builds it. Knowing the basics does help you understand and check what it does (chapter 23).

**How much does it cost to use Claude through the API?**\
You pay per token: for example Sonnet 5.6 costs $2 per million input tokens and $10 per million output tokens. A typical conversation costs a few cents (chapter 25).

**What do I do if Claude makes an obvious mistake?**\
Tell it in the conversation, pointing out the error: it usually corrects itself. For facts, ask for the source or turn on web search. You can also flag the answer with the rating buttons.

**Can Claude replace an employee?**\
It is a tool that speeds up many tasks, but it always needs a person to set the goals, check the results and take the decisions.

#### Chapter review

**Remember**

- For the most common problems check limits, context, files and connectors.
- If Claude refuses a legitimate request, explain the context and purpose.

**Test yourself**

1. Pick a problem you have had with Claude and apply the solution from table 39.1.
