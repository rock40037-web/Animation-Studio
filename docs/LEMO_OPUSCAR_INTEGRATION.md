# Lemo-Opuscar integration

## What is integrated

This repository now has three lightweight integration points:

1. **Director Prompt Builder** in the browser studio. Choose a visual direction, duration and topic, then generate/copy a structured production brief for a coding agent.
2. **Project-local agent skill** at `.agents/skills/lemo-opuscar/SKILL.md`. Compatible coding agents can use it as reusable project instructions.
3. **Workflow adaptation** in [LEMO_OPUSCAR_WORKFLOW.md](LEMO_OPUSCAR_WORKFLOW.md), tuned for the existing 9:16 Hindi animation studio and a low-memory laptop.

## Upstream project

- Repository: https://github.com/lemomo-ai/lemo-opuscar
- Gallery: https://lemomo-ai.github.io/lemo-opuscar/
- The upstream project advertises 99 styles across 15 categories and creates films from code rather than relying on a video-generation model.

The style gallery link opens the upstream style pages. The prompt builder asks the agent to read the selected style's own guide and create original work; it does not copy the upstream library into this repository.

## Use it in the browser studio

1. Open the deployed Animation Studio.
2. In the right-hand inspector, find **Lemo-inspired Style Director**.
3. Enter a film topic, choose a visual style and duration.
4. Select **Build Director Prompt**, then **Copy Prompt**.
5. Paste the brief into your coding agent. Use the gallery link to choose/read a Lemo style when needed.

The prompt builder is a local browser feature. It does not call an AI API, consume model credits or render a film by itself.

## Optional native upstream plugin

If you later use Claude Code on a machine that meets the upstream requirements, the official install instructions currently show:

```sh
claude plugin marketplace add lemomo-ai/lemo-opuscar
claude plugin install lemo-opuscar@lemolab
```

The upstream full workflow expects Node.js 20+, FFmpeg 7+ and Python 3.11+ (or uv). It may use substantial compute and agent tokens. Do not install it automatically on the current 4 GB RAM laptop; use the browser prompt builder and project-local skill first.

For other coding agents, use this repository's `.agents/skills/lemo-opuscar/SKILL.md` as the lightweight adapter.

## Licensing

This repository contains an original workflow adaptation and links to the upstream project. It does not redistribute upstream style prompt files, demo films, voice tracks, music, images or binary assets. Check the exact upstream file's licence and third-party credits before reuse.
