---
name: lemo-opuscar
description: Use when planning or producing cinematic animation, short films, explainers, music videos, storyboards, camera choreography, or code-rendered films in Rahul's Animation Studio. Applies Lemo-Opuscar-inspired directing and style-library workflow without copying upstream demos or requiring its heavy stack.
---

# Lemo-Opuscar-inspired film director

Use this skill for original film production in Rahul's Animation Studio.

## References
- Project workflow: `docs/LEMO_OPUSCAR_WORKFLOW.md`
- Integration notes: `docs/LEMO_OPUSCAR_INTEGRATION.md`
- Production defaults: `studio/production-profile.json`
- Upstream project: https://github.com/lemomo-ai/lemo-opuscar
- Upstream style gallery: https://lemomo-ai.github.io/lemo-opuscar/

Lemo-Opuscar is a library of 99 film styles for coding agents. Its upstream plugin is primarily designed for Claude Code. This project uses an original, lightweight adaptation and links to the upstream gallery; it does not vendor the upstream skill, style prompts, demos, voices, music or binary assets.

## Workflow

1. Read the project's production profile and workflow guide before making production changes.
2. Confirm the film topic, audience, language, platform, duration, selected style, supplied assets and narration preference. Ask only about decisions that materially affect the result.
3. If a Lemo-Opuscar style is requested, browse the official gallery and read that style's own guide. Treat its rules as a visual reference, not a source to copy.
4. Write a treatment and shot plan before substantial implementation: story arc, shot sizes, camera angles/moves, timing, character beats, sound cues and caption cues.
5. Establish character sheets and key style frames. Preserve character proportions, palette, props, screen direction and lighting across shots.
6. Build from one deterministic timeline. Keep each frame reproducible from time alone and seed procedural randomness.
7. Animate with anticipation, action, contact/weight response, follow-through, settle and secondary motion. Use purposeful camera movement rather than constant motion.
8. Design Hindi narration, original/licensed music, foley and phrase-synced captions. Never clone a real person's voice without permission.
9. Preview at mobile size, inspect key frames, review the complete film with audio, then fix continuity, timing, safe-area and export issues before delivery.

## Project constraints

- Default output: 9:16 vertical, 1080×1920 target, 30 fps, Hindi captions.
- Preserve the existing browser-first Three.js/GSAP studio and WebM preview path.
- The developer's local laptop has 4 GB RAM. Prefer incremental browser-first work; do not install large local models, all optional sample libraries or the full upstream render stack by default.
- The full upstream workflow expects Node.js 20+, FFmpeg 7+ and Python 3.11+ (or uv), and can take 30–60 minutes plus substantial agent tokens per film. Check compatibility and obtain approval before adding heavy dependencies.
- Do not put API keys, tokens or private credentials in the public repository.

## Licensing and originality

- Create original stories, characters, shot sequences, music and visual assets.
- Do not copy upstream demo films, distinctive characters, exact shot sequences, proprietary style prompt text, voices or media.
- Check the exact upstream file's licence and its third-party credits before reusing code or assets. Preserve required notices and attribution.
- Films produced from this project's own original assets remain subject to the licences of any external assets used.
