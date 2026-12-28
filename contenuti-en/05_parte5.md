# Part V — Extensions, integrations and agents

## 18. Connectors

**Level:** Beginner, with Intermediate deep dives

**In short:** you will learn to connect Claude to the apps you use (email, calendar, documents, work tools) so it can read information and take actions on your behalf.

### 18.1 What they are

A **connector** links Claude to an external service. Once connected, Claude can, with your permission:

![Figure 13. Claude at the centre of the services linked through connectors](img/f13_connettori.png){width=16cm}

- **read** information (your emails, calendar events, Drive files, Notion pages);
- **take actions** (create an event, prepare an email draft, update a task).

Connectors are also available on the Free plan.

**Files and connectors.** Since 18 December 2026 Claude can also **send a file** to a connected app and **save a file** from that app: for example, put the presentation it has just created into your cloud storage. It works with directory connectors that support files; Claude asks for permission before sending the first file to each app. It is on by default on Pro, Max and Ultra; on Free it works only in chats and is still rolling out; on Team and Enterprise plans the organisation owner turns it on. It works on the web, in the desktop app, on iOS and Android and in Claude Code (not in Claude Code on the web).

### 18.2 Examples of connectors

| Area | Examples |
|---|---|
| Google | Gmail, Google Calendar, Google Drive |
| Microsoft | Outlook, OneDrive, SharePoint, Teams, OneNote |
| Teamwork | Slack, Notion, Asana, Linear, Jira, Confluence |
| Development | GitHub, GitLab, cloud services |
| Design and video | Figma, Canva, video services such as HeyGen |
| Data and sales | CRMs, databases, analytics tools |

The complete, up-to-date list is in Claude's **directory**, where connectors, Skills and plugins are all together.

### 18.3 Turning on a connector

1. Open **Settings** and the connectors section (or the directory).
2. Choose the service and press **Connect**.
3. Sign in to the service and authorise Claude.
4. In each conversation you can turn connectors on or off from the tools menu.

### 18.4 Usage examples

```
Look at my calendar for next week and find three free one-hour
slots for a meeting with Marco, preferably in the morning.
Then prepare a draft invitation.
```

```
Search my emails from the last 30 days for all invoices
received and give me a table with supplier, date, amount and due date.
```

### 18.5 Security and permissions

- Claude only sees what the service lets it see with your account.
- For important actions (sending, deleting, paying) Claude asks for confirmation.
- You can disconnect a connector at any time.
- On business plans the administrator decides which connectors are allowed.

> **Warning.** Content that Claude reads through connectors (emails, web pages, other people's documents) may contain instructions written by third parties. Claude is trained to treat them as information rather than orders, but it is good practice to check the actions it proposes, especially when they involve emails from strangers.

### 18.6 Setting up the Google connectors, step by step

The most used connectors are those for mail, calendar and documents. Here is how to set them up properly.

1. **Connect** Gmail, Google Calendar and Google Drive from the connectors section (18.3). You can connect them one at a time: turn on only the ones you will really use.
2. **Authorise with the right account.** If you have a personal and a work account, check which one you are using in Google's sign-in window.
3. **Test with a read-only request**, for example *"What appointments do I have tomorrow?"*: it is the safest way to check that everything works.
4. **Decide what Claude may do.** For actions (creating events, preparing drafts) Claude asks for confirmation. If a conversation does not need them, turn connectors off from the tools menu.
5. **On business plans** the administrator may need to approve the Claude app in the Google Workspace console: if the connection fails, ask them.

### 18.7 Three workflows with connectors

**Preparing a meeting (Calendar + Gmail + Drive):**

```
Tomorrow at 11 I have the meeting with Ferri Ltd. Look at the
invitation in the calendar, find the latest emails with them and
the Drive documents about them. Prepare a page with: attendees,
open points, what we promised last time, 3 questions to ask.
```

**Keeping track of deadlines (Gmail):**

```
Search the emails from the last 60 days for contracts, renewals and
subscriptions with a deadline. Give me a table sorted by date
with: service, deadline, amount, how to cancel.
```

**Tidying up files (Drive):**

```
In the Drive folder "Clients 2026" list the files without a
clear name and suggest a name in the format YYYY-MM-DD_Client_Type.
Do not rename anything: just give me the table to approve.
```

> **Tip.** In requests that touch a lot of data, ask first for a **table to approve** and only then for the actions. It is the simplest way to stay in control.

#### Chapter review

**Remember**

- Connectors link Claude to email, calendar, documents and work apps.
- Claude asks for confirmation for important actions; you can disconnect a service whenever you like.

**Test yourself**

1. Connect your calendar and ask Claude to find 3 free slots for a meeting.

## 19. MCP – Model Context Protocol

**Level:** Intermediate and Advanced

**In short:** you will understand what MCP is, the open standard that connectors are based on, and how to use it to connect Claude to any tool.

### 19.1 What MCP is, simply explained

**MCP (Model Context Protocol)** is an open standard, created by Anthropic and now adopted across the industry, that defines how an AI connects to external tools and data. Think of it as a **universal plug**: whoever develops a service builds an "MCP server" once, and any compatible application, Claude included, can use it.

![Figure 14. MCP connects AI apps to any tool](img/f14_mcp.png){width=16cm}

Claude's connectors are ready-made MCP servers. With MCP you can also connect tools that are not in the directory.

### 19.2 Remote servers and local servers

- **Remote servers:** they live on the internet and you connect to them with an address. They are added as **custom connectors** in Claude's settings.
- **Local servers:** they run on your computer and give Claude access to local files, programs or databases. They are used with the desktop app and with Claude Code.

### 19.3 Adding a custom connector

1. Get the MCP server's address (from the service's documentation).
2. In the connector settings choose **Add custom connector**.
3. Enter the name and address, then authorise.

In Claude Code you use the `claude mcp add` command and, for sign-in, `claude mcp login` (chapter 24).

> **Warning.** Only install MCP servers from trusted sources: a server can read the data you give it access to.

> **For experts.** An MCP server exposes three types of elements: **tools** (actions Claude can perform), **resources** (data to read) and **prompts** (predefined templates). There are official SDKs in several languages for writing one. You can also ask Claude Code to write an MCP server for one of your internal systems.

### 19.4 Building your first MCP server in Python

This section is for people who code. We will build a small MCP server that gives Claude access to a shop's **inventory**, stored in a CSV file. The server offers:

- a **tool** to search for a product;
- a **tool** to list the products that are below minimum stock;
- a **resource** with the reorder rules.

**1. Set up the project.** With the `uv` package manager:

```bash
uv init inventory-mcp
cd inventory-mcp
uv add "mcp[cli]"
```

**2. Create the data file** `inventory.csv`:

```
code,product,quantity,min_stock
A001,Extra virgin olive oil 1L,42,20
A002,Gragnano pasta 500g,8,30
A003,Tomato passata,15,25
```

**3. Write the server** in `server.py`:

```python
import csv
from pathlib import Path
from mcp.server.fastmcp import FastMCP

mcp = FastMCP("inventory")
FILE = Path(__file__).parent / "inventory.csv"

def read_rows() -> list[dict]:
    with open(FILE, encoding="utf-8") as f:
        return list(csv.DictReader(f))

@mcp.tool()
def find_product(text: str) -> list[dict]:
    """Search the inventory for products whose name contains the text."""
    return [r for r in read_rows() if text.lower() in r["product"].lower()]

@mcp.tool()
def below_min_stock() -> list[dict]:
    """List the products whose quantity is below the minimum stock."""
    return [r for r in read_rows()
            if int(r["quantity"]) < int(r["min_stock"])]

@mcp.resource("rules://reorder")
def reorder_rules() -> str:
    """Company rules for reordering."""
    return "Reorder twice the minimum stock. Orders go out on Tuesdays."

if __name__ == "__main__":
    mcp.run()
```

Note three important details:

- each function's **docstring** becomes the description Claude reads to decide when to use the tool: write it carefully;
- the parameter **types** (`text: str`) become the schema of the data Claude must pass;
- the server decides nothing: it exposes data and actions, and Claude uses them.

**4. Test it with the MCP Inspector**, a graphical tool that lets you call the tools by hand before connecting them to Claude:

```bash
uv run mcp dev server.py
```

**5. Connect it to Claude Code** (the server runs locally and communicates through the terminal):

```bash
claude mcp add inventory -- uv run --directory /path/to/inventory-mcp python server.py
```

Now you can ask in Claude Code: *"Which products are below minimum stock? Prepare the order according to the reorder rules."* Claude will call `below_min_stock`, read the resource with the rules and calculate the quantities.

**6. For the desktop app** the package offers a direct install command:

```bash
uv run mcp install server.py
```

> **For experts.** To offer the server to several people over the internet you use the HTTP transport (`mcp.run(transport="streamable-http")`), publish it on a server with HTTPS and a sign-in system (OAuth), and add it to Claude as a custom connector (19.3). The official documentation of the protocol and SDKs is at modelcontextprotocol.io.

### 19.5 Good practice for MCP servers

- **Few, well-described tools.** 5 clear tools are better than 40 similar ones: Claude chooses better.
- **Read-only actions separate from those that change things.** That way you can grant different permissions.
- **Compact results.** Return only the useful fields and limit the number of rows: every result takes up context.
- **Helpful error messages:** "Product A999 does not exist; valid codes start with A" helps Claude correct itself.
- **Security:** do not put passwords in the code (use environment variables), validate the parameters you receive, log the actions performed.

```
(in Claude Code) Write an MCP server in Python that gives read-only
access to our PostgreSQL orders database: tools to look up an
order by number and by customer, results limited to 50 rows,
credentials from environment variables, tests included.
```

#### Chapter review

**Remember**

- MCP is the open standard for connecting AI to tools and data.
- Servers can be remote or local; install only trusted ones.

**Test yourself**

1. Look in the directory for a connector useful for your work and read which permissions it requires.

## 20. Skills and plugins

**Level:** Intermediate

**In short:** you will discover Skills, packages of instructions and tools that teach Claude to carry out specific tasks, and plugins, which bundle them together with connectors.

### 20.1 What Skills are

A **Skill** is a "competence" you can give Claude: a set of instructions, templates and possibly scripts for doing a type of work the same way every time. Claude uses Skills **automatically** when they are needed: you do not have to call them.

Anthropic provides built-in Skills for creating and editing **Excel, Word, PowerPoint and PDF**. You can add others or create your own. Skills are available on all plans, including Free, and also in Claude Code and the API.

### 20.2 Turning on Skills

1. In settings, make sure that **code execution and file creation** are on (on individual plans they are in the Capabilities section).
2. In the Skills list, turn on or off the ones you need.

### 20.3 Creating a custom Skill

Examples of useful Skills:

- "Company quote": creates quotes with your logo, your terms and your pricing;
- "Article review": checks texts against your newsroom's style guide;
- "Monthly report": prepares the monthly report always with the same structure.

The simplest way is to **ask Claude**:

```
I want to create a Skill that prepares the quotes for my electrical
installation business. Here is how I do them: [description, sample
quote, price list]. Create the Skill.
```

A Skill is a folder with a main file called `SKILL.md` (instructions and a description of when to use it) and any supporting files. It is uploaded as a ZIP archive in the plugins section.

### 20.4 Plugins and sharing

**Plugins** bundle Skills, connectors and commands in a single installable package. On Team and Enterprise plans you can share Skills and plugins with colleagues or the whole organisation, including through an internal library with administrator approval.

**Skills from MCP servers.** A connected MCP server (chapter 19) can supply, along with its tools, Skills that explain to Claude how to use them well. Since 18 December 2026 the feature is out of beta, in Claude and in Claude Code: on Pro, Max and Ultra it is on by default; on Team and Enterprise it is off until the organisation turns it on, and from 21 January 2027 it will turn on by itself for eligible members unless the administrators decide otherwise.

> **Warning.** Only install Skills and plugins from trusted sources and check the included code before turning them on.

### 20.5 Anatomy of a Skill

A Skill follows an open standard (Agent Skills), used by Claude and by other tools. It is a folder with this structure:

```
electrical-quotes/
├── SKILL.md          # required: description and instructions
├── scripts/          # optional: programs to run
│   └── calculate.py
├── references/       # optional: documents to consult
│   └── price-list.md
└── assets/           # optional: templates, logos, images
    └── template.docx
```

The `SKILL.md` file starts with a header (frontmatter) and continues with the instructions:

```markdown
---
name: electrical-quotes
description: Creates quotes for residential electrical installations
  for Rossi Electrics, with price list, labour and terms. Use it
  when the user asks for a quote, an offer or a cost for
  electrical work.
---

# Rossi Electrics quotes

## Procedure
1. Ask for property type, square metres and work required, if missing.
2. Take material prices from references/price-list.md.
3. Calculate labour with scripts/calculate.py (hours x 38 euros).
4. Fill in assets/template.docx: header, items, total, 22% VAT.
5. Add the terms: valid for 30 days, 30% deposit.

## Rules
- Round totals to the nearest euro.
- If a material is not in the price list, flag it instead of inventing the price.
```

The rules to follow:

- **name:** required, at most 64 characters, lowercase letters, numbers and hyphens only, the same as the folder name;
- **description:** required, at most 1024 characters. It is the most important part: it must say **what the Skill does** and **when to use it**, with the words the user would really use;
- keep `SKILL.md` under 500 lines and move the details into files in `references/`.

### 20.6 How Claude uses Skills: progressive loading

Claude does not read all Skills for every question, because they would take up too much space. It works on three levels:

1. at start-up it reads only the **name and description** of each Skill (a few dozen words each);
2. when a request matches the description, it reads **the whole SKILL.md file**;
3. only if needed, it opens the **supporting files** or runs the scripts.

That is why you can install many Skills without weighing Claude down, but the description must be precise: if it is vague ("helps with documents"), Claude will not know when to use it.

### 20.7 Testing and improving a Skill

1. Write 5–10 realistic requests, including some that must **not** trigger it.
2. Try them in new conversations and check: does the Skill trigger when it should? Does the result follow the rules?
3. If it does not trigger, improve the **description**; if it triggers but gets things wrong, improve the **instructions**.
4. Ask Claude itself: *"Here is my Skill and three wrong results: what should I change in SKILL.md?"*

> **For experts.** In Claude Code personal Skills go in `~/.claude/skills/<name>/` and project Skills in `.claude/skills/<name>/`, so they are shared with the team through the repository. The optional `allowed-tools` field (experimental) lists the tools the Skill may use without asking. Skills can also be used through the API (chapter 25).

#### Chapter review

**Remember**

- Skills teach Claude specific tasks and trigger on their own when needed.
- A Skill is a folder with a SKILL.md file; plugins bundle Skills, connectors and commands.

**Test yourself**

1. Ask Claude to create a Skill for a document you always prepare the same way.

## 21. Agents that work for you

**Level:** Intermediate

**In short:** you will get to know the ways in which Claude can work autonomously: background and scheduled tasks, Claude Duet, Claude in Chrome and computer use.

### 21.1 What an agent is

An **agent** is an AI that does not just answer, but **carries a task forward over several steps**: it plans, uses tools, checks the results, corrects itself and keeps going until the work is done. Today Claude works like this in many situations.

![Figure 15. An agent's work cycle](img/f15_agente.png){width=16cm}

### 21.2 Background and scheduled tasks

With "one Claude" (chapter 4) you can hand over long jobs that continue even with your computer closed, and check on them from your phone. You can also **schedule recurring tasks**:

```
Every Friday at 5 pm prepare a summary of the week: meetings
held (from the calendar), emails I have not answered, tasks
due next week. Put it in a document.
```

### 21.3 Claude Duet

**Claude Duet** is a **proactive** agent: instead of waiting for your requests, it checks the connected services (email, calendar and others) and takes the initiative. Every morning it prepares a summary of what needs attention, during the day it follows developments and writes to you when a decision is needed. It can organise meetings, prepare dashboards and forecasts, and draft email replies.

- It works on its own virtual machine, so even with your computer off.
- It **always** asks for your approval before sending messages, making payments, signing documents or deleting anything.
- It left preview on 10 December 2026 and is available for Pro, Max, Ultra and Team in more than 150 countries; on Team plans it is switched on automatically from 17 December, unless the owner chooses otherwise.
- **It is not yet available in Italy:** access depends on the country where the plan is billed, and for plans billed in the European Economic Area (EU included), the United Kingdom and Switzerland Anthropic has not yet given a date.
- Background work uses up the plan's limits.
- Since 21 December 2026 you can choose Duet's model and effort level in Settings (on Team plans if the organisation allows it).

> **Warning.** Anthropic itself warns that Duet can misunderstand a conversation, misjudge urgency or miss an update. Check its proposals, at least at the beginning.

### 21.4 Claude in Chrome

The **Claude in Chrome** extension brings Claude into the browser: in a side panel it sees the page you have open and can read, write, click links, move between tabs and fill in forms using the sign-ins you have already made on websites. Since August 2026 it has been available on all paid plans and the panel is a full Claude session, with Skills and connectors, that you can continue from the desktop app, the web or your phone.

**Getting started**

1. Install the extension from the **Chrome Web Store** (it only works with Google Chrome: for now not with other browsers or on phones).
2. Sign in with your Claude account and open the side panel.
3. Start with a simple read-only task, for example a summary of the page.

**The built-in protections**

- Before every action, an automatic check verifies that it is consistent with what you asked; unrelated actions are blocked.
- Claude approves on its own the actions it judges safe; in the settings you can turn this off and **approve every action by hand**.
- Page content is analysed to recognise hidden instructions (so-called *prompt injection*); if it finds any, Claude becomes more cautious and may ask you for confirmation.
- In companies the administrator can limit use to approved websites.

Examples:

```
Compare the price of this vacuum cleaner in three online shops
and tell me where it is best to buy it, including shipping costs.
```

```
Fill in the form on this page with my company's details
(I paste them below), but do not submit it: I will check it first.
```

```
Open the last 10 job ads saved in this tab, extract role,
company, city, salary if given and requirements,
and give me a table sorted by how well they match my profile.
```

The Claude desktop app also has its own **built-in browser**, with a separate profile: useful when you do not want Claude to work in your personal Chrome.

### 21.5 Computer use

With the desktop app, Claude can **use the computer** as you would: it looks at the screen, moves the mouse, types, opens programs. It is for work in programs that do not have a connector. Claude follows a precise order: first it tries a **connector**, then the **browser**, and only if there is no other way does it interact directly with the screen.

**Availability (December 2026):** Pro, Max and Ultra plans on macOS and Windows; on Team and Enterprise plans it is in beta and must be enabled by the organisation owner. On macOS it can work in the background while you use the computer (macOS 15 or later required).

**How to turn it on:** update the desktop app, then in **Settings › Capabilities** turn on **Enable computer use**. On some accounts it is already on.

**Permissions for each app.** Claude asks for permission before using each application; permission expires after 2 hours of inactivity and in any case after 24 hours. The level of access depends on the type of app:

| Type of app | What Claude can do |
|---|---|
| Browsers, many trading, investment and crypto apps | View only |
| Terminal and code editors | Click and scroll, but not type |
| Most other apps | Full access |
| Music, video streaming, e-books | No access |

You can also block the apps you do not want it to use.

**What it does not do:** Claude is trained not to make trades, not to enter passwords or card numbers, and to ask you for confirmation before sending messages or forms. Captured screenshots are saved with the conversation.

> **Warning.** Computer use does **not** happen in an isolated environment: Claude works on your real computer. Anthropic itself recommends not using it with banking, healthcare or government apps, starting with simple tasks and watching Claude while it works, at least the first few times.

```
Open the accounting program, export the list of November invoices
to Excel and save it in the Documents/Invoices folder.
Stop and ask me for confirmation before any other operation.
```

> **Safety rules for agents.** Give only the permissions needed; do not leave banking sites or sensitive accounts open while the agent is working; check important actions; stop the agent if it does something unexpected.

#### Chapter review

**Remember**

- An agent plans, acts, checks and corrects until it completes the task.
- Scheduled tasks, Duet, Claude in Chrome and computer use are forms of autonomous work.
- Give agents only the permissions they need.

**Test yourself**

1. Create a weekly scheduled task that prepares a summary for you.

## 22. Claude in the apps you already use

**Level:** Beginner

**In short:** you will see how to use Claude inside Excel, PowerPoint, Word, Outlook, Google Workspace and Slack.

### 22.1 Claude for Microsoft 365

Claude is available as an add-in inside **Excel, PowerPoint, Word and Outlook** (from the Pro plan). You work in the program you know and Claude helps you in a side panel:

- **Excel:** builds models, writes formulas, analyses data, creates charts, finds errors;
- **PowerPoint:** creates and reorganises slides while respecting the company template;
- **Word:** writes, revises, summarises, compares versions;
- **Outlook:** summarises threads, prepares replies.

Claude can also read **complete Microsoft 365 files**, not just their text.

```
(in Excel) Analyse this sales sheet: find anomalies,
add a column with the percentage change on the previous
month and create a chart of sales by area.
```

### 22.2 Google Workspace

From the Pro plan Claude also integrates with **Google Workspace** (Gmail, Calendar, Drive, Docs). You can work on your Google files directly from the conversation.

### 22.3 Claude Tag: Claude in the team on Slack

**Claude Tag** (beta for Team and Enterprise) brings Claude into **Slack** channels: anyone in the channel writes *@Claude* and assigns it a task. Claude splits the request into phases, works and replies in the thread. It has a shared memory per channel, can schedule future tasks and, in proactive mode, flags what it considers important. Administrators decide channels, tools and spending limits. Claude Tag replaces the previous Claude app for Slack.

```
@Claude collect this week's customer requests from the channel,
group them by theme and prepare a table with priorities.
```

### 22.4 Practical cases in Excel, Word and PowerPoint

**Excel – checking a model before sending it:**

```
Check this whole budget file: formulas pointing to the wrong
cells, values typed by hand where there should be a formula,
totals that do not add up, cells with errors. List the problems
with the cell reference and suggest the fix, without changing anything.
```

**Excel – building a model from scratch:**

```
In a new sheet create a 3-year financial plan for a café:
assumptions on a separate sheet (covers per day, average ticket,
staff costs, rent), monthly income statement for the first year
and annual for the following years, break-even point. The
assumptions must be changeable and update everything.
```

**Word – reviewing a long text with tracked changes:**

```
Review this supply contract from the supplier's point of view:
propose the changes as tracked changes and add a comment to
every clause that seems risky to you, explaining why.
```

**PowerPoint – respecting the company template:**

```
Using the open company template, create 6 slides on the quarter's
results from the data in the attached Excel file. Use only the
template's layouts, our colours and the standard column chart.
```

**Outlook – handling a long thread:**

```
Summarise this chain of 23 emails: who asked for what, what was
decided, what is still open and whose turn it is. Then prepare a
reply that closes the open points.
```

> **Tip.** In office apps ask Claude to **propose before changing** ("list and then wait"): especially in Excel, a wrong change in a complex model is hard to find later.

#### Chapter review

**Remember**

- Claude works inside Excel, PowerPoint, Word, Outlook and Google Workspace.
- Claude Tag brings Claude into the team's Slack channels.

**Test yourself**

1. Install Claude for Excel (or use Google Workspace) and have it explain a complex formula.
