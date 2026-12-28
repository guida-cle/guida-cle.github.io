# Appendices

## A. Glossary

| Term | Meaning |
|---|---|
| **Agent** | An AI that carries a task forward over several steps, using tools and checking the results |
| **Agent SDK** | Library for building agents with the same engine as Claude Code |
| **AI Act** | The European regulation on artificial intelligence |
| **Hallucination** | False information produced convincingly by the model |
| **API** | Interface that lets programs use Claude |
| **Batch API** | API mode for processing many non-urgent requests at half price |
| **Artifact** | Content Claude creates in a separate window: page, app, chart, document, animation |
| **Auto mode** | Claude Code mode in which an automatic check approves safe actions and blocks risky ones |
| **Prompt caching** | Temporary storage of repeated parts of the prompt, to reduce costs and time |
| **Checkpoint** | In Claude Code, a restore point saved with every message: `/rewind` takes code and conversation back to it |
| **Claude 3D Builds** | Feature that designs 3D objects to print or build (beta, Pro, Max and Ultra plans) |
| **Claude Code** | Coding agent that works on the project's files |
| **Claude Design / Docs / Slides / Data / Sheets / Whiteboards / Motion** | The products of the Claude suite for graphics, documents, presentations, dashboards, spreadsheets, whiteboards and animations |
| **Claude Duet** | Proactive agent that follows email, calendar and other connected services |
| **CLAUDE.md** | File with a project's permanent instructions for Claude Code |
| **Compaction** | In Claude Code, the summary of the conversation that frees up context space (automatic or with `/compact`) |
| **Connector** | A link between Claude and an external service (email, calendar, documents...) |
| **Context window** | The amount of text Claude can consider at once |
| **Effort** | Level that sets how much Claude reasons before answering |
| **Eval (evaluation)** | A set of test cases with the expected result, used to measure the quality of a prompt |
| **Few-shot** | Prompting technique that consists of giving examples of the desired result |
| **FFmpeg** | Free command-line program for processing audio and video |
| **GDPR** | The European regulation on the protection of personal data |
| **Git / repository** | System for saving the history of changes to code; the repository is a project's archive |
| **Hook** | In Claude Code, a command that starts automatically at a certain moment |
| **JSON** | Structured text format used for data and configuration files |
| **Managed Agents** | Anthropic service that hosts and runs agents |
| **Markdown** | A simple way of formatting text with symbols (# for headings, - for lists) |
| **MCP** | Model Context Protocol: open standard for connecting AI to tools and data |
| **Memory** | Feature through which Claude remembers information across conversations |
| **Plan mode** | Claude Code mode that analyses and proposes without changing anything |
| **Language model** | Program trained on large amounts of text to understand and generate language |
| **Multimodal** | Able to process several types of data, for example text and images |
| **Structured outputs** | Answers constrained to a JSON schema defined by the developer, so that a program can read them |
| **Plugin** | Package that bundles Skills, connectors and commands |
| **Project** | Workspace with shared conversations, knowledge and instructions |
| **Prompt** | The request written to Claude |
| **System prompt** | General instructions that define Claude's behaviour in an application |
| **Prompt injection** | Malicious instructions hidden in web pages, emails or documents that try to manipulate the AI |
| **RAG** | Technique that retrieves the relevant parts of long documents before answering |
| **Adaptive reasoning** | The model's ability to decide how much to reason before answering |
| **Remotion** | Library for creating videos by writing React code |
| **Research** | Feature that consults many sources and produces a report with citations |
| **Sandbox** | Isolated environment that limits the files and network that commands run by Claude Code can reach |
| **Skill** | Package of instructions and tools that teaches Claude a specific task |
| **SSO / SCIM** | Single sign-on with company credentials / automatic user management |
| **Storyboard** | The sequence of scenes in a video or animation, with duration, images and text |
| **Streaming** | Receiving the answer one piece at a time, while it is being generated |
| **Subagent** | Secondary agent to which Claude delegates part of the work |
| **SVG** | Vector graphics format written in code, scalable without losing quality |
| **Terminal** | Program in which you give the computer written commands |
| **Token** | A small unit of text the model uses to read and write |
| **Tool use** | Claude's ability to use external tools and functions |
| **Worktree** | A separate working copy of a Git repository, for working in parallel |

## B. Shortcuts and quick commands

### In the Claude app

- **Enter:** sends the message; **Shift+Enter:** new line.
- **Drag a file** into the conversation to attach it.
- The tools menu next to the text box turns on search, connectors and other features.

### In Claude Code

| Command | Function |
|---|---|
| `claude` | Starts a session |
| `claude -c` / `claude -r` | Continues / resumes a conversation |
| `claude -p "..."` | Single answer, for scripts |
| `claude agents` | View of all sessions |
| `/help` | List of commands |
| `/init` | Creates the CLAUDE.md file |
| `/clear` | New conversation |
| `/resume` | Resumes a conversation |
| `/model` | Changes model |
| `/effort` | Effort level |
| `/usage` | Usage of your limits |
| `/doctor` | Configuration diagnostics |
| `/code-review` | Code review |
| `/fork` | Copies the conversation into the background |
| `/context` | What fills the context |
| `/compact` | Summarizes the conversation to free up space |
| `/rewind` or `Esc Esc` | Goes back to an earlier point |
| `/btw` | Quick question outside the conversation |
| `/permissions` | Allow and deny rules |
| `/sandbox` | Turns on the sandbox for commands |
| `/goal` | Works until a completion condition is met |
| `/design` | Claude Design boards in the terminal |
| `Shift+Tab` | Changes permission mode |
| `Esc` | Stops Claude so you can change direction |
| `!command` | Runs a shell command |
| `@file` | Includes a file in the message |

## C. Official resources

- **claude.ai** – the Claude app on the web.
- **claude.com/pricing** – up-to-date plans and prices.
- **claude.com/changelog** – all the news, week by week.
- **support.claude.com** – help centre with guides to every feature.
- **code.claude.com/docs** – Claude Code documentation, with the "What's new" section; for everyday use the Best practices, Common workflows, Checkpointing and Security pages are especially useful.
- **platform.claude.com/docs** – developer documentation: models, API, prompting, agents.
- **academy.claude.com** – free Anthropic courses (for example Claude Code 101).
- **anthropic.com/news** – official Anthropic announcements.
- **anthropic.com/transparency** – information on models and safety.

## D. Reading paths

### Beginner path (about 3 hours)

1. Chapters 1–4: what Claude is, models, plans, first steps.
2. Chapter 5: prompting basics.
3. Chapter 7: prompt library (pick the ones you need).
4. Chapters 8 and 10: Projects and memory.
5. Chapter 37: using Claude responsibly.
6. A chapter of Part VII linked to your interests and chapter 36 for your profession.

### Intermediate path (about 6 hours)

1. Chapters 5–7: complete prompting.
2. Chapters 8–12: main features.
3. Chapters 13–17: the Claude suite.
4. Chapters 18, 20, 21, 22: connectors, Skills, agents, office apps.
5. Chapters 26, 30, 34, 35, 36: projects, analysis, productivity, images, your profession.

### Professional and developer path

1. Chapters 2 and 6: models, effort, advanced prompting.
2. Chapters 19–21: MCP, Skills and plugins, agents.
3. Chapters 23–25: Claude Code, API, Agent SDK, Managed Agents.
4. Chapters 27–31: coding, apps, websites, analysis, video.
5. Chapter 38: administering Claude in a company.
6. The "For experts" boxes in every chapter.

## E. What's new: 2026 timeline

| Date | What's new |
|---|---|
| March | Auto mode in Claude Code (preview); computer use in the desktop app |
| April | Claude Design (Anthropic Labs); Claude Opus 4.7; Managed Agents in public beta; Routines in Claude Code |
| May | Claude Opus 4.8; agents view in Claude Code; auto mode on the Pro plan |
| June | Claude Tag for Slack; Claude Science; Claude Sonnet 5; Claude in Chrome for all direct plans |
| July | Claude Opus 5; built-in browser and iOS simulator in Claude Code Desktop; artifacts connected to connectors |
| August | The Claude in Chrome panel becomes a full session; auto mode the default on Pro, Max and Team |
| September | Cowork and chat become "one Claude"; Claude Docs and Claude Slides are born; Claude Fable 5.1 |
| October | Claude Motion and Claude Dashboards (beta); Claude Duet announced |
| November | Claude Whiteboards and Sheets (beta); Claude Data (formerly Dashboards) available to everyone |
| December | Claude Duet leaves preview in more than 150 countries (not yet in the EU, UK and Switzerland); Claude Design built into Claude; Cowork's Dispatch retired; phone widgets; asynchronous tools in the API; Sheets, Whiteboards and Motion leave beta (Sheets and Whiteboards also on the Free plan); files sent and saved through connectors; Skills from MCP servers out of beta; Claude Opus 5.6 and Sonnet 5.6; Claude 3D Builds (beta) |
| End of 2026 | Current family: Claude Fable 5.2, Opus 5.6, Sonnet 5.6, Haiku 5.5 |

> This timeline lists the main developments reconstructed from official sources as of 28 December 2026 and is updated at every revision of the manual.

## F. Printable quick reference

### Writing a good prompt

| Pillar | Question | Example |
|---|---|---|
| Goal | What do I want to achieve? | "Convince my boss to approve remote work" |
| Context | What does Claude need to know? | "Office of 12 people, boss careful about costs" |
| Instructions | What should it do, with which constraints? | "200-word email, firm tone, 3 arguments" |
| Format | How do I want the answer? | "Subject + text + 2 variants" |

**Tricks:** "Ask me the questions you need first" · "Reason step by step" · "Give me 3 alternatives" · "Which parts of the answer are the least certain?" · give an example of the style you want.

### Which tool to use

| I want... | I use |
|---|---|
| An answer, an idea, an explanation | The chat |
| To work on the same topic for a long time | A **Project** |
| An app, a page, a quiz, an interactive chart | An **Artifact** |
| A document to share | **Claude Docs** |
| A presentation | **Claude Slides** |
| Graphics, interfaces, flyers | **Claude Design** |
| Dashboards from data | **Claude Data** |
| An object to 3D print | **Claude 3D Builds** (beta, Pro, Max and Ultra) |
| An animation or explainer video | **Claude Motion** (Team/Enterprise) or Remotion |
| Up-to-date information | **Web search** or **Research** |
| To use email, calendar, documents | **Connectors** |
| A job repeated every week | **Scheduled task** |
| To work on code and software projects | **Claude Code** |
| To integrate Claude into my software | **API** or **Agent SDK** |

### Which model

**Haiku** for quick things · **Sonnet** for everyday use · **Opus** for demanding work · **Fable** for the hardest problems.

### Essential Claude Code commands

`claude` starts · `claude -c` continues · `/init` creates CLAUDE.md · `/model` changes model · `/effort` effort · `/usage` usage · `/context` context · `/clear` new conversation · `/rewind` go back · `/code-review` review · `/doctor` diagnostics · `Shift+Tab` permission modes · `Esc` stop · `/help` help.

### The golden rules

1. Delegate, but check.
2. Give context, not sensitive data.
3. Check numbers, quotations and specialist advice.
4. Give agents only the permissions they need.
5. The final responsibility is always yours.

## G. Version history

| Version | Date | Main changes |
|---|---|---|
| 1.0 | 15 December 2026 | First edition: 39 chapters in 8 parts, 22 diagrams, complete cases with results, technical deep dives on Claude Code, API and Agent SDK, FFmpeg cookbook and Remotion tutorial, chapters on images, professions and administration, review and exercises for every chapter, appendices A–G. Second revision: suite chapters expanded with procedures and complete cases, MCP server in Python, anatomy of Skills, Google connectors, Claude in Chrome and computer use, mobile app and voice mode, structured outputs and evaluations (evals), Memory and Research with complete cases, new cases for apps, writing and productivity. English web edition published alongside the Italian one. |
| 1.1 | 17 December 2026 | Claude Code expanded: keyboard shortcuts and prefixes, comparison with other AI coding tools (ch. 23); managing the context, checkpoints and /rewind, effective prompts, security and prompt injection, ready-made workflows, choosing between CLAUDE.md, Skills, subagents, hooks and MCP (ch. 24, sections 24.10–24.15). New glossary entries, commands in Appendix B, updated quizzes |
| 1.2 | 21 December 2026 | Weekly update: Claude Sheets and Whiteboards out of beta and also available on the Free plan, Claude Motion out of beta, Claude Data certified queries and live sharing (Part IV, ch. 3 and 16–17, figure 11); files sent and saved through connectors (ch. 18); Skills from MCP servers out of beta (ch. 20); auto mode requirements from 16 February 2027 (ch. 24); quizzes and presentation updated |
| 1.3 | 28 December 2026 | Weekly update: new models Claude Opus 5.6 and Sonnet 5.6 (ch. 1–2, 11, 24–25, 38–39, figure 2), max effort level and choosing effort in the app (ch. 2), Claude 3D Builds in beta (ch. 35, section 35.6), choosing the model in Claude Duet (ch. 21), API price table, code examples adapted to the 5.6 models and a guide to switching (ch. 25); quizzes and presentation updated |
