# Part VI — Claude Code and development

## 23. Introduction to Claude Code

**Level:** Intermediate (accessible to non-programmers too)

**In short:** you will discover Claude Code, Anthropic's coding agent, do your first project and learn the essential commands and shortcuts.

### 23.1 What it is and who it is for

**Claude Code** is an agent that works directly on your project's files: it reads the code, understands it, writes and edits files, runs commands, launches tests, uses Git. It does not just give you suggestions to copy: **it does the work** and shows you what it changed.

It is for:

- **developers**, to write code faster, fix bugs and do reviews;
- **non-programmers**, to create tools, websites and apps by describing what they want;
- **people who work with data**, for analyses and automations;
- **teams**, to automate code reviews and repetitive tasks.

Claude Code requires a **Pro plan or higher** (or an API Console account).

### 23.2 Where you can use it

- **Terminal** (command line) on macOS, Linux and Windows;
- **code editors:** VS Code and JetBrains;
- the Claude **desktop app**, in the Code section;
- the **web**, at claude.ai/code, with sessions running in the cloud;
- your **phone**, to follow and start sessions;
- **automations:** GitHub Actions and GitLab.

### 23.3 Installation

Open the terminal and paste the command for your system:

**macOS, Linux, WSL:**

```
curl -fsSL https://claude.ai/install.sh | bash
```

**Windows PowerShell:**

```
irm https://claude.ai/install.ps1 | iex
```

Alternatively: `brew install --cask claude-code` (macOS) or `winget install Anthropic.ClaudeCode` (Windows). On Windows Git Bash is no longer needed: if it is missing, Claude Code uses PowerShell.

Check the installation with:

```
claude --version
```

> **If you have never used the terminal.** The terminal is a program where you type commands instead of clicking. On Mac it is called "Terminal", on Windows "PowerShell". The official documentation has a terminal guide for beginners. Alternatively you can use Claude Code from the desktop app or the web, without a terminal.

### 23.4 Your first project, step by step

1. Create an empty folder, for example `my-site`.
2. Open the terminal in that folder and type `claude`.
3. The first time, sign in with your Claude account.
4. Write the request:

```
Create a one-page website to present my physiotherapy practice:
about me, services, opening hours, map, contact form.
Clean style, light blue and white, mobile-friendly.
When you have finished, tell me how to view it in the browser.
```

5. Claude Code creates the files and asks for your permission before important actions.
6. Open the site in the browser, then ask for changes: *"Add a section with reviews"*.

### 23.5 Main commands

| Command | What it does |
|---|---|
| `claude` | Starts an interactive session |
| `claude "task"` | Starts with an initial request |
| `claude -p "question"` | Answers once and exits (useful in scripts) |
| `claude -c` | Continues the last conversation in the folder |
| `claude -r` | Resumes a previous conversation |
| `/help` | Shows the available commands |
| `/clear` | Starts a new conversation |
| `/resume` | Resumes a conversation |
| `/model` | Changes model |
| `/effort` | Adjusts the effort level |
| `/usage` | Shows what is using up your limits |
| `/doctor` | Checks and repairs the configuration |
| `/context` | Shows how full the context is and what fills it |
| `/compact` | Summarizes the conversation to free up space |
| `/rewind` | Goes back to an earlier point (code, conversation or both) |
| `/btw` | A quick question that doesn't enter the conversation |
| `/plan` | Has Claude write a plan before working |
| `/diff` | Shows the changes made to the files |
| `/permissions` | Allow and deny rules |
| `/init` | Creates the project's CLAUDE.md file |
| `Shift+Tab` | Changes permission mode |
| `/` | Shows the available commands and Skills |

### 23.6 Keyboard shortcuts and prefixes

In an interactive session a few keys are enough to control the work. These are the most useful:

| Key | What it does |
|---|---|
| `Esc` | Stops Claude in the middle of an action and keeps the work done so far: you can change direction |
| `Esc` `Esc` (with an empty prompt) | Opens the menu for going back (the same as `/rewind`) |
| `Shift+Tab` | Changes permission mode |
| `Ctrl+C` | Interrupts; with an empty prompt, pressed twice, exits Claude Code |
| `Ctrl+R` | Searches the messages you wrote before |
| `Ctrl+O` | Shows the details of what Claude is doing (files read, commands) |
| `Ctrl+B` | Sends a running command or agent to the background |
| `Ctrl+T` | Shows or hides Claude's task list |
| `Ctrl+G` | Opens the message in your text editor, handy for long prompts |
| `Ctrl+V` (`Alt+V` on Windows) | Pastes an image, for example a screenshot of an error |
| `Alt+P` (`Option+P` on Mac) | Switches model without losing the text you are typing |
| `?` (with an empty prompt) | Shows the list of shortcuts |

Three characters at the start of a message change its meaning:

- **`/`** opens the menu of commands and Skills;
- **`!`** runs a shell command directly (for example `!git status`) and passes its result to Claude;
- **`@`** includes a file or folder in the message (for example `@src/login.js`), with path autocomplete.

> **On a Mac.** The `Alt` shortcuts require setting the Option key as "Meta" in your terminal's preferences; the official documentation explains how for each terminal.

### 23.7 Claude Code and other AI coding tools

Tools that "write code with AI" are not all the same. To understand when to choose Claude Code it helps to tell three families apart:

| Family | How it works | Suited to |
|---|---|---|
| **In-browser app builders** | You describe an app and the platform builds it and publishes it on its own infrastructure, with technologies it chooses | Quick prototypes and simple apps, with nothing to install |
| **In-editor assistants** | They suggest lines and blocks of code as you type in the open file | Programmers who want to write faster |
| **Agents like Claude Code** | They work on the whole project: they read files, run commands and tests, use Git, follow the rules in CLAUDE.md | Real projects, existing code, multi-step jobs, automations |

Claude Code doesn't replace your editor or choose the technology for you: it works **inside** your project and with your tools. Staying within Claude: an Artifact is enough for a page or a small tool in chat (chapter 9), Claude Design for prototypes and graphics (chapter 15), Claude Code when you need a complete project to maintain over time (chapter 28).

```
I'm deciding how to build [describe the project]. My skills are:
[none / I can use the terminal / I program in ...]. For my case,
compare an Artifact, Claude Design and Claude Code: what I get, what
I need to know, how it gets published and how it is maintained over
time. At the end, recommend where to start.
```

#### Chapter review

**Remember**

- Claude Code works directly on the project's files and requires a Pro plan or higher.
- It can be used from the terminal, editors, the desktop app, the web and your phone.
- `Esc` stops Claude, `Esc Esc` opens the menu for going back; `!` runs a shell command, `@` includes a file.
- Compared with in-browser app builders and in-editor assistants, Claude Code works on the whole project with your tools.

**Test yourself**

1. Install Claude Code and create a one-page website following section 23.4.
2. During a session press `?` to see the shortcuts, then try `!git status` and a message with `@` followed by a file name.

## 24. Using Claude Code like a professional

**Level:** Advanced

**In short:** you will learn Claude Code's advanced features: configuration, permissions, automations, multiple agents, code review and integrations; then how to manage the context, go back, write effective prompts, work securely and choose the right tool, with ready-made workflows.

### 24.1 The CLAUDE.md file

The `CLAUDE.md` file (in the project folder) contains the permanent instructions for that project: how to start it, how to run the tests, code conventions, things to avoid. Claude Code reads it in every session. The `/init` command creates a first version by analysing the project. Claude Code also has an **automatic memory** that saves what it learns.

```

# Project: warehouse management
- Start: npm run dev  |  Tests: npm test
- Language: TypeScript, code style with Prettier
- Do not modify files in /legacy without asking
- Every new feature must have tests
```

### 24.2 Permission modes

Claude Code can ask for permission for every action, or work with more autonomy. The main modes:

![Figure 16. Claude Code's permission modes, from maximum control to maximum autonomy](img/f16_permessi.png){width=16cm}

- **default:** asks before editing files and running commands;
- **accept edits:** edits files without asking, but asks for commands;
- **plan mode:** analyses and proposes a plan without changing anything, ideal before a big job;
- **auto mode:** an automatic check approves safe actions and blocks risky ones (for example destructive deletions or Git commands that would lose work). Since August 2026 it has been the default mode on the Pro, Max and Team plans.

You switch between them with `Shift+Tab`. You can also write precise allow and deny rules in the settings.

> **Warning.** From **16 February 2027** auto mode will work only with safety checks run on Anthropic's servers. To keep using it, update Claude Code to at least version 2.1.345 and the desktop app to at least 19.9903.1 (also wherever you use `claude -p`, in scripts, in CI and on self-hosted runners). If you go through a gateway or proxy, it must pass requests and responses through unchanged to a Claude model.

### 24.3 Extending Claude Code

- **Custom commands and Skills:** reusable instructions you call with `/name`. The Skills of your claude.ai account are also available in Claude Code.
- **Hooks:** commands that start automatically at certain moments (for example formatting the code after each edit, or blocking changes to certain files).
- **Subagents:** specialised agents (for example "reviewer", "test writer") to which Claude delegates parts of the work; they work in the background and can in turn create other subagents.
- **MCP servers:** to connect databases, services and tools (`claude mcp add`, `claude mcp login`).
- **Plugins:** packages that bundle commands, Skills, hooks, subagents and MCP servers; they are installed from "marketplaces" and can be evaluated with `claude plugin eval`.

### 24.4 Working in parallel and autonomously

- **Agents view** (`claude agents`): a screen with all sessions, what is running, what is waiting for you, what has finished.
- **`/fork`:** copies the conversation into a background session while you keep working.
- **Git worktrees:** several sessions on the same project without conflicts.
- **Messages between sessions:** on macOS and Linux sessions can pass information to each other.
- **`/goal`:** Claude keeps working until a completion condition is met.
- **Cloud sessions:** at claude.ai/code the work runs on Anthropic's servers, even with your computer off.
- **Scheduled tasks** (formerly called *Routines*): cloud agents that start at a set time, on a GitHub event or with an API call.
- **Remote Control:** you start and follow from your phone a session running on your computer.

### 24.5 Code quality and security

- **`/code-review`:** looks for bugs in your changes, in the background.
- **`/ultrareview`:** a team of cloud agents looks for bugs in the code; also available for continuous integration (`claude ultrareview`).
- **Security plugins:** analyse vulnerabilities and propose fixes.
- **Automatic pull request fixing:** Claude follows a pull request and fixes the problems reported by tests or reviewers.

### 24.6 Desktop app tools

The Claude Code desktop app adds: a preview of the site or app being developed, a **built-in browser**, **computer use** to check interfaces, an **iOS simulator** (beta) to try iPhone apps, detachable panels, and resuming sessions started in the terminal with `/resume`.

### 24.7 Git and GitHub

Claude Code uses Git conversationally: *"which files have I changed?"*, *"make a commit with a clear message"*, *"create a branch for this feature"*, *"help me resolve the conflicts"*, *"open a pull request"*.

![Figure 17. The phases of a typical piece of work with Claude Code](img/f17_code.png){width=16cm}

> **Good practice.** Ask for a plan first (plan mode) for big jobs; have Claude work on a separate branch; always ask for tests; reread the changes before merging; keep CLAUDE.md up to date.

### 24.8 Configuration in practice: Claude Code's files

This section shows the real configuration files, ready to copy. All project files live in the `.claude/` folder inside the project; personal ones in `~/.claude/` (the `.claude` folder in your user folder; on Windows `%USERPROFILE%\.claude`).

| File | What it is for | Who sees it |
|---|---|---|
| `CLAUDE.md` | Permanent instructions for the project | The whole team (goes in the repository) |
| `.claude/settings.json` | Permissions, hooks, plugins, project variables | The whole team |
| `.claude/settings.local.json` | Your personal exceptions for that project | Only you (excluded from Git) |
| `~/.claude/settings.json` | Your preferences across all projects | Only you |
| `.claude/agents/*.md` | Project subagents | The whole team |
| `.mcp.json` | Shared project MCP servers | The whole team |

Settings have an order of precedence: those managed by the organisation override everything, then the command line, then `settings.local.json`, then the project's `settings.json`, and finally personal settings. Lists (such as `allow` rules), on the other hand, are **combined**. With `/status` you see which files have been loaded; with `claude doctor` you find errors.

#### An effective CLAUDE.md

```
# Warehouse Management

## Commands
- Start in development: npm run dev
- Tests: npm test   (a single file: npm test -- path/to/file)
- Lint: npm run lint

## Architecture
- React frontend in /web, Node API in /api, PostgreSQL database
- Database queries go ONLY through /api/db/repository.ts

## Rules
- Strict TypeScript, no "any"
- Every new feature has its own tests
- Do not touch /legacy without asking
- Commit messages in English, in the imperative
```

> **Tip.** Keep CLAUDE.md short and concrete: commands, architecture, rules. Long, generic instructions are followed less well.

#### Permissions: what Claude may do without asking

```json
{
  "$schema": "https://json.schemastore.org/claude-code-settings.json",
  "permissions": {
    "allow": [
      "Bash(npm run lint)",
      "Bash(npm run test *)"
    ],
    "deny": [
      "Read(./.env)",
      "Read(./.env.*)"
    ]
  }
}
```

Rules take the form `Tool` or `Tool(content)`. In this example Claude may run lint and tests without asking, but may never read the `.env` files containing passwords. When you answer "Yes, and don't ask again" to a permission, Claude Code saves the rule in `.claude/settings.local.json`.

#### Hooks: automatic, guaranteed actions

A hook is a command that always starts at a certain moment, without depending on Claude's "memory". The most used events are `PreToolUse` (before using a tool, can block it), `PostToolUse` (after), `Notification` (when Claude is waiting for you), `Stop` (when it has finished), `SessionStart` and `UserPromptSubmit`.

**Automatically format the code after every edit** (`.claude/settings.json`):

```json
{
  "hooks": {
    "PostToolUse": [
      {
        "matcher": "Edit|Write",
        "hooks": [
          {
            "type": "command",
            "command": "f=$(jq -r '.tool_input.file_path') && npx prettier --write --ignore-unknown \"$f\""
          }
        ]
      }
    ]
  }
}
```

**Preventing changes to protected files.** Create the script `.claude/hooks/protect-files.sh`:

```bash
#!/bin/bash
INPUT=$(cat)
FILE_PATH=$(echo "$INPUT" | jq -er '.tool_input.file_path // ""') || { echo "Blocked: unreadable input" >&2; exit 2; }
for pattern in ".env" "package-lock.json" ".git/"; do
  if [[ "$FILE_PATH" == *"$pattern"* ]]; then
    echo "Blocked: $FILE_PATH is a protected file ($pattern)" >&2
    exit 2
  fi
done
exit 0
```

Make it executable with `chmod +x .claude/hooks/protect-files.sh` and register it:

```json
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Edit|Write",
        "hooks": [
          { "type": "command", "command": "\"$CLAUDE_PROJECT_DIR\"/.claude/hooks/protect-files.sh" }
        ]
      }
    ]
  }
}
```

The script receives the action's data in JSON format. With **exit code 2** the action is blocked and the message written to stderr reaches Claude, which changes approach; with **0** the action goes ahead. With `/hooks` you see the active hooks. The examples use `jq` (installable with `brew install jq` or `apt-get install jq`).

#### A custom subagent

File `.claude/agents/reviewer.md`:

```
---
name: reviewer
description: Reviews changed code looking for bugs, security problems and missing tests. Use it after every significant change.
tools: Read, Glob, Grep
model: sonnet
---

You are a senior code reviewer. Analyse the changes and return
a list of problems in order of severity, each with file, line,
explanation and proposed fix. Do not modify the files.
```

Only `name` and `description` are required; the description tells Claude **when** to delegate. With `tools` you limit what the subagent can do (here, read only), with `model` you choose the model (`sonnet`, `opus`, `haiku`, `fable` or `inherit`). Personal subagents go in `~/.claude/agents/`.

#### MCP servers

```
# Remote server (HTTP), for example Notion
claude mcp add --transport http notion https://mcp.notion.com/mcp

# Local server (stdio) with a key
claude mcp add --env AIRTABLE_API_KEY=YOUR_KEY --transport stdio airtable -- npx -y airtable-mcp-server

# Shared with the team (writes to .mcp.json)
claude mcp add --transport http my-server --scope project https://example.com/mcp
```

The project's `.mcp.json` file looks like this:

```json
{
  "mcpServers": {
    "my-server": {
      "type": "http",
      "url": "https://example.com/mcp"
    }
  }
}
```

There are three scopes: **local** (default, only you in that project), **project** (the whole team, through `.mcp.json`) and **user** (only you, in all projects).

### 24.9 Claude Code in scripts and continuous integration

With the `-p` option Claude Code answers and exits: perfect for scripts and automations.

```
# Summary of last week's changes
git log --since="1 week ago" --oneline | claude -p "Summarise these changes for the changelog"

# Result as JSON, to use in other programs
claude -p "List the project's TODO files" --output-format json
```

With **GitHub Actions** (and GitLab CI/CD) Claude Code can respond when someone mentions it in an issue or pull request, do automatic reviews and fix failing tests. The guided setup starts with the `/install-github-app` command inside Claude Code.


### 24.10 Managing the context: /context, /compact and /clear

The **context** is everything Claude has in front of it at a given moment of the session: the system instructions, the CLAUDE.md files, auto memory, the names of MCP tools, the Skill descriptions, the conversation, the files read and the output of the commands run. It is measured in tokens.

**What loads before you even type:** CLAUDE.md (in full, every session), auto memory, the names of the MCP servers' tools (the details arrive only when needed) and the Skill descriptions (a Skill's full content arrives only when it is used). **What grows as Claude works:** every file read, every search, the output of tests and commands, the replies.

The commands to keep it under control:

| Command | When to use it |
|---|---|
| `/context` | To see how full the context is, by category, with suggestions for slimming it down |
| `/compact` | To summarize the conversation and free up space while staying in the same session. You can say what to keep: `/compact keep the API changes and the test commands` |
| `/clear` | To start from scratch when you move to a different job. `/clear name` names the conversation you are leaving, so you can find it again with `/resume` |
| `/memory` | To see and edit the loaded CLAUDE.md files and auto memory |

Claude Code **compacts the conversation by itself** when the context gets close to its limit, so a long session doesn't stop. After compaction, CLAUDE.md, auto memory and the plan written in plan mode are reloaded from disk; the rest of the conversation becomes a summary. Instructions that must always apply therefore belong in CLAUDE.md, not only in the chat.

Most current models have a **1 million token** window, so running out of space is rare. The context still matters for two reasons:

- **cost:** on every request Claude re-reads the whole conversation. A session that has piled up three different jobs "pays" for them again on every message of the fourth (at a discount while the cache is warm: about an hour on a subscription, five minutes with an API key);
- **quality:** a clean context focused on the task gives better answers.

**The practical rules:**

1. `/clear` between one job and the next: it costs nothing.
2. If you have corrected Claude twice on the same thing and it still gets it wrong, don't add a third correction: run `/clear` and write a better prompt that includes what you learned.
3. Before a long job, `/compact` with a note on what to keep.
4. Have a subagent do long searches: the files stay in its context and only the summary comes back to you.
5. Keep CLAUDE.md under 200 lines; move reference material into Skills or into files inside `.claude/rules/`.
6. `/usage` shows what is using up your limits (also by Skill, subagent, plugin and MCP server).

### 24.11 Going back: checkpoints, /rewind, /branch and /btw

Claude Code automatically saves a **checkpoint** (a restore point) for every message you send: it records the file changes made with its editing tools. Checkpoints survive closing and resuming the session.

With **`/rewind`** (aliases `/undo` and `/checkpoint`), or by pressing **`Esc` twice** with an empty prompt, the list of your messages opens. Choose the point and then the action:

- **Restore code and conversation:** go back exactly to that moment;
- **Restore conversation:** go back to that message but keep the current code;
- **Restore code:** undo the file changes but keep the conversation;
- **Summarize from here / Summarize up to here:** compress part of the conversation to free up space, like a targeted `/compact`.

This makes it safe to try the more ambitious approach first: if it doesn't work, you go back.

> **Mind the limits.** Checkpoints don't record files changed **only** by shell commands (for example a script or `rm`), and usually not the changes made by subagents; and restoring code can discard changes that you or another session made after that point. Checkpoints are for quick fixes within a session: **they don't replace Git**. Keep committing.

Other commands for managing sessions:

| Command | What it does |
|---|---|
| `/branch [name]` | Creates a branch of the conversation: you try another direction and the original stays intact (go back with `/resume`) |
| `/fork [task]` | Copies the conversation into a background session while you keep working here |
| `/btw question` | Asks a quick question about what is in the session without adding it to the conversation; works even while Claude is working |
| `/rename name` | Names the session; from the terminal you resume it with `claude --resume name` |
| `claude --continue` | Resumes the latest session in the folder |

```
/btw what was the name of the config file we talked about earlier?
```

### 24.12 Writing effective prompts for Claude Code

The rules of chapter 5 apply here too, but Claude Code has one difference: Claude **reads the project by itself** and finds structure, conventions and tests faster than you could explain them. The prompt should therefore give what **isn't in the code**: the symptom, the file to start from, what "done" means, your preference between two valid solutions.

| Instead of | Write |
|---|---|
| "fix the login bug" | "users report that login fails after the session expires. Look at token refresh in src/auth/, write a test that reproduces the problem, then fix it" |
| "add a calendar" | "follow the pattern in WeatherWidget.php and build a calendar widget that lets you pick a month and page through the years. No new libraries" |

**Hand Claude the material instead of describing it:** `@path/file` to include a file, a screenshot pasted with `Ctrl+V` for an error or a design mockup, a command's output passed through a pipe:

```
cat error.log | claude -p "what's going on here?"
```

**When you're not sure what you want, get interviewed.** Claude asks you multiple-choice questions until it can write a spec; then open a new session and build from there, with a clean context and a written definition of "done".

```
I want to add [feature] but I haven't thought it through yet.
Interview me until you can write the spec, then write it
to the file SPEC.md.
```

**When you want the full version, say so.** Claude tends to read requests conservatively and build the bare minimum. Writing "be ambitious" and describing what you expect (empty and error states, working save, keyboard navigation) tells it how much you want, something it can't learn from the code.

```
Build the settings page from the attached design mockup.
Be ambitious: empty and error states, working save flow,
keyboard navigation, not just the layout.
```

**Give it a check to run.** Claude stops when the work *looks* done. If it has something that answers "pass" or "fail" (tests, a build, a linter, a screenshot to compare) it can check by itself and fix. Always ask for **evidence**: the command it ran and its output, not just "the tests pass".

**Habits you can drop today** (according to the official best practices):

- writing IMPORTANT or using capitals: current models follow a plainly worded line; if a rule allows no exceptions, it belongs in a hook or a deny rule;
- "think step by step", "be thorough": the real control is the effort level (`/effort`); for a single hard question write `ultrathink` in the message;
- "keep going until you're done": for long jobs use `/goal` or a `Stop` hook instead;
- describing the architecture and file layout in CLAUDE.md: Claude reads it by itself; only write down what isn't in the repository.

**When a prompt becomes permanent.** If you correct Claude twice on the same convention, add it to CLAUDE.md. If you often type the same prompt to start a job, or paste the same procedure for the third time, turn it into a **Skill** (chapter 20). If something must always happen, without asking, write a **hook**.

### 24.13 Security: rules that allow no exceptions

Every instruction you give Claude Code is one of two kinds:

| | Claude decides (not guaranteed) | Claude Code enforces (guaranteed) |
|---|---|---|
| What to do | Prompt, CLAUDE.md, Skills | Hooks |
| What it can touch | Auto mode's automatic check | `deny` rules, sandbox, organization-managed settings |
| When it's done | A request for evidence, `/goal`, `/code-review` | Tests, `Stop` hook, continuous integration |
| Who has the last word | Claude's summary | Branch protection, a person who approves the merge |

A line like "never read the .env file" in CLAUDE.md is followed almost always, but it remains a request. For rules that must **always** hold, use configuration:

```json
{
  "permissions": {
    "allow": ["Bash(npm test)"],
    "ask": ["Bash(git push *)"],
    "deny": ["Read(./.env)", "Read(./.env.*)", "Read(./secrets/**)"]
  }
}
```

**`deny` rules apply in every mode**, auto mode included. They do have limits: they match tool calls, not intentions. A `Read` rule also blocks `cat .env`, but not a script that opens the file. For an operating-system-level limit on files and network, turn on the **sandbox** with `/sandbox` (macOS, Linux and WSL2): it limits shell commands and also honours your deny rules.

**Prompt injection.** This is the attempt to make Claude follow instructions hidden in a web page, a file, a comment or a message. Claude Code has several defences: permissions, approval of network commands like `curl` in manual mode, the **trust** prompt when you open a new folder, a separate approval for the MCP servers in the `.mcp.json` file; in auto mode the automatic check blocks, among other things, actions that look driven by content Claude read rather than by you. No defence is perfect, so:

1. review the proposed commands before approving them;
2. don't pass Claude content you don't trust without looking at it;
3. check changes to critical files;
4. use a virtual machine or a container for unknown scripts and external services;
5. install MCP servers and plugins only from sources you trust: Anthropic doesn't security-audit MCP servers;
6. report suspicious behaviour with `/feedback`.

**The two ends of the permission range.** In manual mode you approve every edit and every command: it's safe, but after the tenth prompt people tend to approve without reading. `bypassPermissions` approves everything the rules don't forbid and makes sense **only** in a disposable container. Auto mode sits in between: it works without stopping for routine actions and blocks the risky ones (for example `curl | bash`, production deploys, force pushes over other people's work, sensitive data sent outside). Blocked actions appear in `/permissions`, where you can approve them. If you say in chat "don't push until I've checked", the automatic check takes it into account, but anything that really matters still belongs in a `deny` rule.

```
Run /security-review on the changes in this branch. Then check
.claude/settings.json and propose the deny rules that are missing
to protect secret files, keys and folders that must not be
touched. Don't change anything until I approve.
```

### 24.14 Ready-made workflows

Recipes for the most common jobs. Each one works from the terminal, an editor, the desktop app or the web.

**Getting into a project you don't know.** Start with broad questions, then narrow down:

```
Give me an overview of this project: what it's for, how it's
organized, how to start it and how to run the tests. Then explain
how data and authentication are handled, and prepare a glossary
of the project's specific terms.
```

**Fixing a bug starting from a test.** Give the command that reproduces the problem and ask for a failing test first:

```
When I run [command] I get this error: [paste the error].
It happens [always / sometimes]. Find the cause, first write a test
that reproduces the problem and fails, then fix the code until
the test passes. Show me the test command and its output.
```

**Reworking code without breaking anything (refactoring).** In small steps, with tests after every step:

```
I want to modernize [file or module] while keeping exactly the
same behaviour. First list the tests that cover this code and add
the missing ones. Then proceed in small steps, running the tests
after each one. If a test fails, stop and explain why.
```

**Adding tests to uncovered code.**

```
Find the functions in [file] that aren't covered by tests. Add tests
that follow the style of the existing ones, including edge cases:
empty values, errors, unexpected input. Run the new tests and fix
the ones that fail.
```

**Review against the spec.** A reviewer who hasn't seen how the code was written finds more problems. Ask it to skip style, otherwise it will always find "something":

```
Use a subagent to check the changes against SPEC.md: verify that
every requirement is implemented and that the listed edge cases
have tests. Report only correctness problems, not style.
```

**Pull requests and documentation.** "Summarize the changes I made to module X", then "create a pull request" and "highlight the risks"; for documentation: "find the functions without comments in module X and document them in the project's style".

**Before letting Claude work on its own**, for example overnight or in a scheduled task, answer five questions:

1. Does it know what "done" means? (a condition with `/goal`, a spec, a test to make pass)
2. Can it check its own work? (tests, a `Stop` hook, a review)
3. What can it touch? (permission rules, sandbox, a worktree, a single branch it may push to)
4. What stops it? (`--max-turns`, `--max-budget-usd`, a spend limit)
5. Where does the result go and who approves it? (a pull request that a person merges)

### 24.15 CLAUDE.md, Skills, subagents, hooks or MCP: which to choose

The tools for extending Claude Code look alike, but they load differently and serve different purposes:

| Tool | What it does | When to use it | Weight on the context |
|---|---|---|---|
| **CLAUDE.md** | Instructions read every session | "Always do this" rules, build and test commands | On every request |
| **`.claude/rules/`** | Rules split by topic, optionally only for certain paths | Guidelines for one language or folder | Always, or only when Claude works on those files |
| **Skill** | Instructions, knowledge and procedures you can invoke | Reference material, repeatable procedures (`/release`) | Low: the description always, the content when needed |
| **Subagent** | A worker with a separate context that returns a summary | Searches that read many files, parallel work, independent review | Separate from the main session |
| **Hook** | A command that always runs at a certain event | Formatting after every edit, blocking dangerous actions, notifications | None, except what the hook returns |
| **MCP server** | Connection to external services | Databases, Slack, a browser, company tools | Low: the tool names, the details when needed |
| **Plugin** | A package with Skills, hooks, subagents and MCP servers | Reusing the same setup in several projects or sharing it | That of its components |

**When to add what** (the typical order according to the documentation):

- Claude gets a convention wrong twice → **CLAUDE.md**;
- you always type the same prompt to start a job → **Skill**;
- you copy data from a site Claude can't see → **MCP server**;
- a side task floods the conversation with output → **subagent**;
- you want something to always happen, without asking → **hook**;
- a second project needs the same setup → **plugin**.

**If the same item exists in two places:** CLAUDE.md files and hooks **all** apply (if they contradict each other, Claude may follow either one: keep them consistent). For Skills, subagents and MCP servers with the same name **only one** applies: the one deployed by the organization always wins; then, for Skills, your personal one wins over the project's; for subagents, the project's wins over the personal one; for MCP servers, the one you added in that project, then the project's shared one, then the one valid in all your projects.

**What subagents cost.** Claude already uses them by itself (for example the built-in *Explore* agent for code searches). They pay off for independent work in parallel, for keeping long output out of the conversation and for a reviewer who hasn't seen how the code was written. But every subagent uses tokens and first has to gather context, so it is sometimes slower. To save: `model: haiku` for simple jobs, short summaries, and `tools: Read, Grep, Glob` for a reviewer that can't change anything (a limit enforced by Claude Code, not just requested in the prompt). `/usage` shows how much each type of subagent uses.

**The right model for the right phase.** The `opusplan` alias uses Opus in plan mode to reason about the architecture and automatically switches to Sonnet to write the code: `/model opusplan`. From version 2.1.354 Claude Code uses Opus 5.6 and Sonnet 5.6 on most plans and starts at medium effort: the level you saved for the 5.5 models does not carry over, so if you preferred another one set it again with `/effort`. To go back to the previous model: `/model claude-opus-5-5`.

```
Look at how I work in this project (CLAUDE.md, .claude/ and the
latest sessions). Tell me which instructions in CLAUDE.md should
become Skills, rules in .claude/rules/ or hooks, and which you can
drop because you can work them out by reading the code. Propose
the changes without applying them.
```

> **For experts.** For long autonomous jobs combine: an interview that produces SPEC.md, plan mode (or `opusplan`) for the plan, auto mode with `deny` rules and the sandbox for execution, a read-only reviewer subagent, a `Stop` hook that runs tests and lint, and `/goal` with a verifiable condition (for example "all tests pass"). Use `/clear` between jobs and `/usage` to see what is using up your limits.

#### Chapter review

**Remember**

- CLAUDE.md contains the project's permanent instructions.
- Permissions, hooks, subagents and MCP are configured in JSON and Markdown files inside .claude/.
- Plan mode for planning, auto mode for controlled autonomy.
- `/context` shows what fills the context; `/clear` between jobs; `/compact` to summarize.
- `/rewind` (or `Esc Esc`) takes code and conversation back to an earlier point, but doesn't replace Git.
- Rules that allow no exceptions belong in hooks and `deny` rules, not in CLAUDE.md.
- The prompt should give what isn't in the code, plus a check to run.

**Test yourself**

1. Write the CLAUDE.md for one of your projects and add a hook that formats the code.
2. Create a reviewer subagent and use it on a change.
3. Add `deny` rules for .env files, ask Claude to read them and check that it gets blocked.
4. During a long session run `/context`, then try `/rewind` to undo the last change.

## 25. API, Agent SDK and Managed Agents

**Level:** Advanced

**In short:** you will learn to use Claude inside your own programs through the API, to build agents with the Agent SDK and to run them with Managed Agents.

### 25.1 The Claude Developer Platform

The **Claude Developer Platform** (platform.claude.com) is the starting point for developers: here you create the account, top up credit, generate **API keys**, try prompts in the **Console** and read the documentation. Claude is also available on Amazon Bedrock, Google Cloud and Microsoft Foundry.

### 25.2 Your first API call

Install the official library (Python: `pip install anthropic`), set the key in the `ANTHROPIC_API_KEY` environment variable and try:

![Figure 18. The path of an API call](img/f18_api.png){width=16cm}

```python
import anthropic

client = anthropic.Anthropic()
response = client.messages.create(
    model="claude-sonnet-5-6",
    max_tokens=1024,
    messages=[{"role": "user", "content": "Write a haiku about coffee."}],
)
print(next(b.text for b in response.content if b.type == "text"))
```

The answer is a list of blocks. Current models reason before answering, so the first block may be of type `thinking`: that is why the code looks for the block of type `text` instead of taking the first one. Reasoning also counts towards the `max_tokens` limit: if the answer arrives cut off or empty, raise the limit.

There is an equivalent library for JavaScript/TypeScript (`npm install @anthropic-ai/sdk`) and for other languages.

### 25.3 Main features

- **System prompt:** general instructions for the application's behaviour.
- **Tool use:** Claude can call functions you define (for example "search the orders database").
- **Server tools:** web search and code execution managed by Anthropic.
- **Asynchronous tools:** an app can tell Claude that a tool is still working and send the result later.
- **Streaming:** the answer arrives word by word.
- **Adaptive reasoning and effort:** you adjust how much Claude reasons.
- **Prompt caching:** repeated parts of the prompt cost much less.
- **Batch API:** non-urgent processing at a 50% discount.
- **Skills** through the API too.

### 25.4 Costs

You pay per token, with different prices for input and output. Prices per million tokens in December 2026, excluding taxes:

| Model | Input | Output |
|---|---|---|
| Claude Fable 5.2 | $8 | $40 |
| Claude Opus 5.6 | $4 | $20 |
| Claude Sonnet 5.6 | $2 | $10 |
| Claude Haiku 5.5 (requests up to 100,000 tokens) | $0.10 | $0.50 |
| Claude Haiku 5.5 (requests over 100,000 tokens) | $0.50 | $2.50 |

Reasoning is also billed as output. To save money: choose the smallest model that does the job well, use caching and the Batch API, limit the length of answers.

### 25.5 Claude Agent SDK

The **Agent SDK** is the same foundation Claude Code runs on, made available for building **your own agents**: customer assistants, research agents, business automations. It handles the agent loop, tools, permissions, memory and subagents.

### 25.6 Claude Managed Agents

With **Managed Agents** (public beta since April 2026) Anthropic hosts and runs agents for you: you define instructions and tools, Anthropic takes care of infrastructure, security and execution. It greatly reduces the time needed to go from prototype to production.

> **For experts.** Before writing code, try prompts and tools in the Console. Measure quality with a set of test cases (*evals*) and compare models and effort levels: often a smaller model with the right prompt is enough, and costs much less.

### 25.7 Code in practice: the main API features

The examples use Python with the official `anthropic` library and the key in the `ANTHROPIC_API_KEY` environment variable. The same features exist in TypeScript, Java, Go, C#, PHP and Ruby.

#### System prompt and effort level

```python
import anthropic

client = anthropic.Anthropic()
response = client.messages.create(
    model="claude-opus-5-6",
    max_tokens=2048,
    system="You are the customer assistant of a bicycle shop in Bologna. "
           "Answer in a friendly way, in at most 5 lines.",
    messages=[{"role": "user", "content": "Do you also repair e-bikes?"}],
    output_config={"effort": "low"},   # low, medium, high, xhigh, max
)
print(next(b.text for b in response.content if b.type == "text"))
print(response.usage)   # input and output tokens, to calculate costs
```

For a customer assistant low effort is enough: fast, cheap answers. For a complex analysis use `high` or `xhigh`.

#### Multi-turn conversations

The API remembers nothing between one call and the next: you send the history back yourself.

```python
history = [{"role": "user", "content": "Hi, my name is Giulia."}]
r = client.messages.create(model="claude-sonnet-5-6", max_tokens=1024, messages=history)
history.append({"role": "assistant", "content": r.content})
history.append({"role": "user", "content": "What is my name?"})
r = client.messages.create(model="claude-sonnet-5-6", max_tokens=1024, messages=history)
print(next(b.text for b in r.content if b.type == "text"))   # "Your name is Giulia."
```

#### Streaming: the answer word by word

```python
with client.messages.stream(
    model="claude-sonnet-5-6",
    max_tokens=1024,
    messages=[{"role": "user", "content": "Tell me the history of coffee in 10 lines."}],
) as stream:
    for text in stream.text_stream:
        print(text, end="", flush=True)
```

#### Tool use: Claude uses your functions

Define a tool with a name, a description and a parameter schema. When needed, Claude answers with `stop_reason == "tool_use"`: your code runs the function and sends the result back.

```python
import json

tools = [{
    "name": "order_status",
    "description": "Returns the shipping status of a shop order.",
    "input_schema": {
        "type": "object",
        "properties": {"order_number": {"type": "string", "description": "E.g. ORD-1234"}},
        "required": ["order_number"],
    },
}]
messages = [{"role": "user", "content": "Where is my order ORD-5521?"}]

r = client.messages.create(model="claude-sonnet-5-6", max_tokens=1024,
                           tools=tools, messages=messages)
if r.stop_reason == "tool_use":
    call = next(b for b in r.content if b.type == "tool_use")
    # Here you query your order system; for the example we use a fixed value
    result = {"status": "shipped", "carrier": "BRT", "expected_delivery": "18 December"}
    messages += [
        {"role": "assistant", "content": r.content},
        {"role": "user", "content": [{"type": "tool_result",
                                      "tool_use_id": call.id,
                                      "content": json.dumps(result)}]},
    ]
    r = client.messages.create(model="claude-sonnet-5-6", max_tokens=1024,
                               tools=tools, messages=messages)
print(next(b.text for b in r.content if b.type == "text"))

# "Your order ORD-5521 has been shipped with BRT: delivery is expected on 18 December."
```

To avoid writing this loop by hand, the libraries offer a **tool runner** that runs the tools and sends the results back automatically. By adding `"strict": true` to the tool definition, calls follow the schema (with rare exceptions on the 5.6 models, see 25.10).

#### Server tools: web search

```python
r = client.messages.create(
    model="claude-opus-5-6",
    max_tokens=4096,
    tools=[{"type": "web_search_20260209", "name": "web_search"}],
    messages=[{"role": "user", "content": "What is the latest news on energy prices in Italy?"}],
)
```

Anthropic runs the search and the answer contains citations of the sources. Web search has an additional cost per search. There are also server tools for reading web pages, running code and connecting to remote MCP servers.

#### Prompt caching: saving on repeated text

If you often send the same long text (a manual, a contract, a catalogue), put it in the cache:

```python
r = client.messages.create(
    model="claude-opus-5-6",
    max_tokens=1024,
    system=[
        {"type": "text", "text": "Answer questions about the company handbook."},
        {"type": "text", "text": HANDBOOK_TEXT_80_PAGES,
         "cache_control": {"type": "ephemeral"}},
    ],
    messages=[{"role": "user", "content": "How many days of holiday do I get in the first year?"}],
)
```

The cache lasts 5 minutes (renewed with each use) or one hour with `"ttl": "1h"`. Writing to the cache costs a little more than normal input (1.25 times for 5 minutes, 2 times for one hour), but every later read costs much less: 10% of the normal price, 5% on Opus 5.6 and Sonnet 5.6 (and their 5.5 versions), 2.5% on Fable 5.2. There is also automatic caching, which can be turned on with `cache_control` at request level.

#### Batch API: half price for non-urgent work

To process hundreds or thousands of requests (classifying reviews, translating product sheets), send a **batch**: results arrive within a few hours at 50% of the price.

#### Moving to Opus 5.6 and Sonnet 5.6

The price is the same as for the 5.5 models, but changing only the model name can break a program that used to work. The main checks:

- **Reasoning is always on:** requests that turn it off (`thinking` set to `disabled` or, on Sonnet, `between_tools`) return a 400 error. To spend less, lower `effort`; the default is `medium` (on Sonnet 5.5 it was `high`).
- **You cannot force a tool:** `tool_choice` of type `any` or `tool` returns an error. Use `auto` and say in the prompt when the tool should be used.
- **The history must not be edited:** add messages at the end, as in the conversation example. Changing the system prompt, the tools or earlier messages once a conversation has started normally returns an error.
- **JSON:** handle the new stop reason `schema_enforcement_failed` (see 25.10).
- **Reasoning summaries:** they arrive all at once at the end, no longer word by word.
- **Data retention:** Opus 5.6 through the API requires data to be kept for 30 days, except for organisations eligible for zero data retention.

In Claude Code the command `/claude-api migrate this project to claude-sonnet-5-6` helps you update the code. The full list is in the migration guide on platform.claude.com.

### 25.8 Your first agent with the Agent SDK

The Agent SDK brings the same engine as Claude Code into your programs: tools for reading and editing files, running commands, searching the web, plus permissions, hooks, subagents and MCP.

**Installation** (Python 3.10 or later):

```
python3 -m venv .venv
source .venv/bin/activate        # on Windows: .venv\Scripts\Activate.ps1
pip install claude-agent-sdk
export ANTHROPIC_API_KEY=your-key
```

For TypeScript: `npm install @anthropic-ai/claude-agent-sdk`.

**An agent that finds and fixes bugs** (`agent.py`):

```python
import asyncio
from claude_agent_sdk import query, ClaudeAgentOptions, AssistantMessage, ResultMessage

async def main():
    async for message in query(
        prompt="Check utils.py, find the bugs that cause crashes and fix them.",
        options=ClaudeAgentOptions(
            allowed_tools=["Read", "Glob"],      # tools approved automatically
            permission_mode="acceptEdits",       # file edits approved automatically
            system_prompt="You are a senior Python developer. Follow PEP 8.",
        ),
    ):
        if isinstance(message, AssistantMessage):
            for block in message.content:
                if hasattr(block, "text"):
                    print(block.text)
                elif hasattr(block, "name"):
                    print(f"Tool: {block.name}")
        elif isinstance(message, ResultMessage):
            print(f"Done: {message.subtype}")

asyncio.run(main())
```

Run it with `python agent.py`. The agent reads the file, identifies the cases that would make it crash and edits it. By adding `"Bash"` to the tools it can also run the tests; with `"WebSearch"` it can search the web.

| Tools | What the agent can do |
|---|---|
| `Read`, `Glob`, `Grep` | Analysis only, read-only |
| `Read`, `Edit`, `Glob` | Analyse and edit |
| `Read`, `Edit`, `Bash`, `Glob`, `Grep` | Full automation |

> **Warning.** For products you distribute to others, use API key authentication: unless authorised, Anthropic does not allow you to offer sign-in with users' claude.ai accounts. The name "Claude Code" cannot be used for your product; you can write for example "AgentName, powered by Claude".

### 25.9 Which tool to choose for building

| You want... | Use |
|---|---|
| To call Claude from your code and control every step | **Client SDK** (Messages API) |
| An agent with ready-made files, commands and tools, on your own servers | **Agent SDK** |
| Anthropic to host and run the agent for you | **Managed Agents** |
| To automate work on code from the terminal or in CI | **Claude Code** with `-p` or GitHub Actions |
| An app for a few users without a server | A published **Artifact** |

### 25.10 Structured outputs: JSON answers that follow a schema

When Claude's answer has to be read by a program (saved in a database, sent to another system), asking "answer in JSON" is not enough: you need a format the program can rely on. **Structured outputs** constrain the answer to a schema you define. With Opus 5.6 and Sonnet 5.6, in rare cases, the answer may not match it: the `stop_reason` field tells you, so check it before using the data.

**The recommended way in Python: a Pydantic model.**

```python
from pydantic import BaseModel
import anthropic

class Request(BaseModel):
    name: str
    email: str
    product: str
    urgent: bool

client = anthropic.Anthropic()
response = client.messages.parse(
    model="claude-sonnet-5-6",
    max_tokens=1024,
    messages=[{"role": "user", "content":
        "Extract the data from this email: 'I am Luca Neri "
        "(luca.neri@example.com), my K20 boiler has stopped "
        "and I have a newborn at home, can you come today?'"}],
    output_format=Request,
)
if response.stop_reason == "end_turn":
    data = response.parsed_output
    print(data.name, data.urgent)   # Luca Neri True
else:
    print("Unusable answer:", response.stop_reason)
```

If `stop_reason` is `schema_enforcement_failed`, discard the answer and retry a limited number of times. If the JSON arrives cut off, `parse()` can raise an error (`pydantic.ValidationError`): in real programs handle it with `try`/`except`. Leave room in `max_tokens`: about twice the answer you expect, reasoning included.

**Without Pydantic, with a JSON schema:**

```python
response = client.messages.create(
    model="claude-sonnet-5-6",
    max_tokens=1024,
    messages=[{"role": "user", "content": "Extract the data from this email: ..."}],
    output_config={
        "format": {
            "type": "json_schema",
            "schema": {
                "type": "object",
                "properties": {
                    "name": {"type": "string"},
                    "email": {"type": "string"},
                    "urgent": {"type": "boolean"},
                },
                "required": ["name", "email", "urgent"],
                "additionalProperties": False,
            },
        }
    },
)
```

The same constraint exists for **tools**: by adding `"strict": True` to a tool definition, the parameters Claude passes follow the `input_schema`. Run the tool only if `stop_reason` is `tool_use`.

> **Warning.** The schema is about the **format**, not the **correctness**: if the email does not contain a name, Claude might make one up. Allow the value `null` for data that may be missing (in Pydantic `name: str | None`), and check important data.

### 25.11 Testing prompts: evaluations (evals)

A prompt used in an application is code: it must be **tested**. An **evaluation** (*eval*) is a set of test cases with the expected result, which you run every time you change the prompt or the model.

**1. Prepare the test cases**, taken from real requests, including the difficult ones:

```python
cases = [
    {"email": "The boiler is leaking water, I have a newborn", "urgent": True},
    {"email": "I would like a quote for next year", "urgent": False},
    {"email": "I can smell gas in the kitchen", "urgent": True},
    {"email": "Thank you for yesterday's visit!", "urgent": False},
]
```

**2. Run the prompt on all the cases and count the correct results:**

```python
correct = 0
for case in cases:
    r = client.messages.parse(
        model="claude-haiku-5-5", max_tokens=1024,
        system="Classify the emails of a boiler service company.",
        messages=[{"role": "user", "content": case["email"]}],
        output_format=Request,
    )
    if r.parsed_output.urgent == case["urgent"]:
        correct += 1
    else:
        print("ERROR:", case["email"])
print(f"Correct: {correct}/{len(cases)}")
```

**3. Improve and repeat.** Change the prompt, run the evaluation again, compare the score. That way you know whether a change really improves things or makes them worse in a case you had not noticed.

Good rules:

- start with 20–50 cases and add every error found in production;
- include edge cases and "trap" cases (for example an email that mentions gas but is asking for a quote);
- for free text, where there is no single right answer, you can use **Claude as a judge**: a second prompt that rates the answer against criteria you write;
- try the same set with different models: often a smaller, cheaper model is enough (chapter 2).

> **For experts.** The Claude Developer Platform offers tools for creating and comparing evaluation sets and for automatically improving prompts; for large projects it pays to use them together with your code's automated tests.

#### Chapter review

**Remember**

- With the API you control model, system prompt, tools, effort and costs.
- Caching and the Batch API greatly reduce costs.
- The Agent SDK brings Claude Code's engine into your programs.

**Test yourself**

1. Run the tool use example in section 25.7 with a function you invent yourself.
