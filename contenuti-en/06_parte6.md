# Part VI — Claude Code and development

## 23. Introduction to Claude Code

**Level:** Intermediate (accessible to non-programmers too)

**In short:** you will discover Claude Code, Anthropic's coding agent, and do your first project.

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
| `Shift+Tab` | Changes permission mode |
| `/` | Shows the available commands and Skills |

#### Chapter review

**Remember**

- Claude Code works directly on the project's files and requires a Pro plan or higher.
- It can be used from the terminal, editors, the desktop app, the web and your phone.

**Test yourself**

1. Install Claude Code and create a one-page website following section 23.4.

## 24. Using Claude Code like a professional

**Level:** Advanced

**In short:** you will learn Claude Code's advanced features: configuration, permissions, automations, multiple agents, code review and integrations.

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

> **For experts.** For long autonomous jobs combine: plan mode for the plan, auto mode for execution, a reviewer subagent, hooks that run tests and lint, and `/goal` with a verifiable condition (for example "all tests pass"). To see what is using up your limits use `/usage`.

#### Chapter review

**Remember**

- CLAUDE.md contains the project's permanent instructions.
- Permissions, hooks, subagents and MCP are configured in JSON and Markdown files inside .claude/.
- Plan mode for planning, auto mode for controlled autonomy.

**Test yourself**

1. Write the CLAUDE.md for one of your projects and add a hook that formats the code.
2. Create a reviewer subagent and use it on a change.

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
    model="claude-sonnet-5-5",
    max_tokens=1024,
    messages=[{"role": "user", "content": "Write a haiku about coffee."}],
)
print(response.content[0].text)
```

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

You pay per token, with different prices for input and output (see chapter 2). To save money: choose the smallest model that does the job well, use caching and the Batch API, limit the length of answers.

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
    model="claude-opus-5-5",
    max_tokens=2048,
    system="You are the customer assistant of a bicycle shop in Bologna. "
           "Answer in a friendly way, in at most 5 lines.",
    messages=[{"role": "user", "content": "Do you also repair e-bikes?"}],
    output_config={"effort": "low"},   # low, medium, high, xhigh, max
)
print(response.content[0].text)
print(response.usage)   # input and output tokens, to calculate costs
```

For a customer assistant low effort is enough: fast, cheap answers. For a complex analysis use `high` or `xhigh`.

#### Multi-turn conversations

The API remembers nothing between one call and the next: you send the history back yourself.

```python
history = [{"role": "user", "content": "Hi, my name is Giulia."}]
r = client.messages.create(model="claude-sonnet-5-5", max_tokens=500, messages=history)
history.append({"role": "assistant", "content": r.content})
history.append({"role": "user", "content": "What is my name?"})
r = client.messages.create(model="claude-sonnet-5-5", max_tokens=500, messages=history)
print(r.content[0].text)   # "Your name is Giulia."
```

#### Streaming: the answer word by word

```python
with client.messages.stream(
    model="claude-sonnet-5-5",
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

r = client.messages.create(model="claude-sonnet-5-5", max_tokens=1024,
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
    r = client.messages.create(model="claude-sonnet-5-5", max_tokens=1024,
                               tools=tools, messages=messages)
print(r.content[0].text)

# "Your order ORD-5521 has been shipped with BRT: delivery is expected on 18 December."
```

To avoid writing this loop by hand, the libraries offer a **tool runner** that runs the tools and sends the results back automatically. By adding `"strict": true` to the tool definition, calls always match the schema exactly.

#### Server tools: web search

```python
r = client.messages.create(
    model="claude-opus-5-5",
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
    model="claude-opus-5-5",
    max_tokens=1024,
    system=[
        {"type": "text", "text": "Answer questions about the company handbook."},
        {"type": "text", "text": HANDBOOK_TEXT_80_PAGES,
         "cache_control": {"type": "ephemeral"}},
    ],
    messages=[{"role": "user", "content": "How many days of holiday do I get in the first year?"}],
)
```

The cache lasts 5 minutes (renewed with each use) or one hour with `"ttl": "1h"`. Writing to the cache costs a little more than normal input (1.25 times for 5 minutes, 2 times for one hour), but every later read costs much less: 10% of the normal price, 5% on Opus 5.5 and Sonnet 5.5, 2.5% on Fable 5.2. There is also automatic caching, which can be turned on with `cache_control` at request level.

#### Batch API: half price for non-urgent work

To process hundreds or thousands of requests (classifying reviews, translating product sheets), send a **batch**: results arrive within a few hours at 50% of the price.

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

### 25.10 Structured outputs: guaranteed JSON answers

When Claude's answer has to be read by a program (saved in a database, sent to another system), asking "answer in JSON" is not enough: you need a guarantee that the format is always valid. **Structured outputs** constrain the answer to a schema you define.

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
    model="claude-sonnet-5-5",
    max_tokens=1024,
    messages=[{"role": "user", "content":
        "Extract the data from this email: 'I am Luca Neri "
        "(luca.neri@example.com), my K20 boiler has stopped "
        "and I have a newborn at home, can you come today?'"}],
    output_format=Request,
)
data = response.parsed_output
print(data.name, data.urgent)   # Luca Neri True
```

**Without Pydantic, with a JSON schema:**

```python
response = client.messages.create(
    model="claude-sonnet-5-5",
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

The same guarantee exists for **tools**: by adding `"strict": True` to a tool definition, the parameters Claude passes always match the `input_schema`.

> **Warning.** The schema guarantees the **format**, not the **correctness**: if the email does not contain a name, Claude still has to write one. Plan for optional fields or a value such as "not given", and check important data.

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
        model="claude-haiku-5-5", max_tokens=300,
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
