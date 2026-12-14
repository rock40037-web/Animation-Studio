# Rahul's Animation Studio

A browser-first animation workspace for original 9:16 Hindi educational story videos.

## Current live prototype
- Three.js real-time 3D elephant preview and stylized jungle scene.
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
- [AI content-creation asset library: styles, camera angles, animation, voices and sound](docs/ASSET_LIBRARY.md)

## Planned target pipeline
Script → scene/shot plan → continuity bible → character and environment assets → animation and camera choreography → Hindi narration → sound design → captions → preview → MP4 export.

## Technology decisions
- Three.js: already used for the current interactive 3D preview.
- GSAP: candidate for coordinated camera and action timelines.
- Remotion browser renderer: candidate for frame-accurate composition and browser export using WebCodecs; not yet integrated.
- AI4Bharat IndicF5 / Indic Parler-TTS: Hindi neural voice candidates; heavy local model installation is not suitable for the current 4 GB RAM laptop. A hosted provider or browser fallback is needed.
- Mobile-to-laptop remote control: needs a separate authenticated realtime backend; GitHub Pages alone cannot provide it.

## Important status
The reference analysis, reusable production profile and curated asset library have been added to the repository. The asset library documents upstream open-source libraries and presets; it does **not** vendor their full code, binary sound libraries or neural voice weights into this repository. The current project remains a prototype: full script-to-video generation, neural Hindi voice, sound mixing, subtitle timing, robust MP4 export, cloud project sync and remote phone control are still pending.

## Hardware-aware approach
Keep preview quality adjustable and avoid heavy local AI models. Never put API keys or private tokens in this public repository.

## Project
https://github.com/rock40037-web/Animation-Studio
