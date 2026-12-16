# Rahul's Animation Studio

A browser-first animation workspace for original 9:16 Hindi educational story videos.

## Current live prototype
- Three.js real-time 3D elephant preview and stylized jungle scene.
- Lemo-inspired Director Prompt Builder: choose a visual style and generate a structured Hindi film-production brief for a coding agent.
- 9:16 portrait workspace with playback, scene selection, GSAP-powered cinematic camera transitions and browser WebM recording.
- Hindi narration preview using device/browser speech voices, selectable installed voices and speed control.
- Import an externally generated MP3/WAV narration, mix it into WebM recording, and edit the on-screen caption.
- Hosted on GitHub Pages.

## Reference benchmark
The supplied reference is a 92.57-second, 720×1280, 30 fps vertical educational story. Its production language combines expressive illustrated characters, dimensional stylized environments, story-led character actions, purposeful camera reframing, warm cinematic lighting and high-contrast Hindi captions.

See:
- [Reference video breakdown](docs/REFERENCE_ANALYSIS.md)
- [Production pipeline and integration plan](docs/PRODUCTION_PIPELINE.md)
- [Reusable style, camera, action and voice profile](studio/production-profile.json)
- [AI content-creation asset library](docs/ASSET_LIBRARY.md)
- [Lemo-Opuscar workflow adaptation](docs/LEMO_OPUSCAR_WORKFLOW.md)
- [Lemo-inspired Director Prompt Builder](docs/LEMO_OPUSCAR_INTEGRATION.md)
- [Project agent skill](.agents/skills/lemo-opuscar/SKILL.md)

## Planned target pipeline
Script → scene/shot plan → continuity bible → character and environment assets → animation and camera choreography → Hindi narration → sound design → captions → preview → MP4 export.

## Technology decisions
- Three.js: already used for the current interactive 3D preview.
- GSAP: candidate for coordinated camera and action timelines.
- Remotion browser renderer: candidate for frame-accurate composition and browser export using WebCodecs; not yet integrated.
- AI4Bharat IndicF5 / Indic Parler-TTS: Hindi neural voice candidates; heavy local model installation is not suitable for the current 4 GB RAM laptop. A hosted provider or browser fallback is needed.
- Mobile-to-laptop remote control: needs a separate authenticated realtime backend; GitHub Pages alone cannot provide it.

## Important status
The reference analysis, reusable production profile, curated asset library, original Lemo-Opuscar workflow adaptation, project-local agent skill and lightweight Director Prompt Builder have been added. The upstream Lemo-Opuscar repository is linked as an external reference; its full documentation, demos, voice tracks, sound packs and binary assets have not been copied. The current project remains a prototype: full script-to-video generation, neural Hindi voice, sound mixing, subtitle timing, robust MP4 export, cloud project sync and remote phone control are still pending.

## Hardware-aware approach
Keep preview quality adjustable and avoid heavy local AI models. Never put API keys or private tokens in this public repository.

## Project
https://github.com/rock40037-web/Animation-Studio