# Rahul Animation Studio — Production Pipeline

## Target
Create original 9:16 Hindi educational story videos with a cinematic 2D/3D hybrid look inspired by the supplied elephant reference.

## Proposed pipeline
1. **Brief and script** — topic, audience, duration, factual outline, hook, story beats and Hindi narration.
2. **Scene planner** — split narration into scenes and shots; create a shot list with duration, location, cast, props, action, camera and transition.
3. **Continuity bible** — lock character appearance, proportions, costume, palette, props, environment and screen direction.
4. **Asset preparation** — reusable character rigs, environment kits, props, textures, backgrounds and sound library.
5. **Animation** — key poses, anticipation, action, follow-through, facial expression, secondary motion and camera choreography.
6. **Narration** — Hindi voice selection, pronunciation review, pacing, pauses, emotion and per-scene audio clips.
7. **Sound design** — ambience, Foley/SFX, music bed, ducking and final mix.
8. **Captions** — Hindi captions with word/phrase timing, contrast, outline and safe-area checks.
9. **Preview and review** — low-resolution draft, scene-by-scene approval, continuity and timing checks.
10. **Export** — 1080×1920, 30 fps MP4 (H.264/AAC) when supported by the browser/device; preserve project and audio assets separately.

## Recommended technology layers
- **Current live preview:** Three.js in the browser. It is already used by the current studio for a real-time 3D elephant preview.\n- **Camera choreography:** GSAP 3.15 is now loaded from jsDelivr and drives smooth transitions between the three camera views.\n- **Hindi voice preview:** Web Speech API is integrated. It lists device-provided voices (prioritizing Hindi) and supports rate adjustment. Availability and quality vary by device.\n- **Narration audio:** users can import an MP3/WAV file; Web Audio API routes it into the WebM recording stream. This is the practical route for externally generated neural narration until a hosted TTS provider is configured.\n- **Captions:** manual on-screen caption editing is available; automatic word-level timing is not yet implemented.
- **Scene animation:** Three.js animation system for 3D objects/rigs; GSAP can coordinate timelines and camera moves. Keep models and scene complexity adjustable for low-memory devices.
- **Video composition/rendering:** evaluate Remotion's browser-side renderer (WebCodecs) for React compositions and audio/video export. It runs in the browser and avoids a rendering server, but is subject to browser API support and device performance. This is a candidate integration, not yet installed.
- **Hindi TTS:** evaluate AI4Bharat IndicF5 or Indic Parler-TTS as quality candidates. These are model-based systems with substantial Python/PyTorch/model dependencies; they are not suitable for direct installation on the user's 4 GB RAM laptop. Prefer a hosted inference endpoint or a user-provided generated audio file. A browser speech-synthesis fallback can be used for previews, but should not be represented as a premium neural voice.
- **Voice provider adapter:** keep TTS replaceable (provider, voice ID, speed, pitch, emotion, reference audio where legally permitted). Do not hard-code API keys in GitHub Pages or public repository files.
- **Mobile-to-studio sync:** requires a separate authenticated realtime backend. GitHub Pages is static hosting and cannot itself provide private realtime project storage or secure remote-control sessions.

## Hardware-aware operating mode
- Default preview quality: low/medium, capped pixel ratio, limited shadows, compressed textures and instanced repeated objects.
- Render one scene or short draft at a time; avoid loading large local language models.
- Keep final video rendering in the browser only when the device can sustain it; otherwise use a separately configured hosted renderer, which may incur usage costs.
- Do not assume the 4 GB laptop can run large TTS models, local generative video models or a heavy 3D render pipeline.

## Security and cost rules
- Never commit API keys, passwords, voice credentials or private backend tokens.
- Clearly label free, limited-free and paid services before enabling them.
- Do not promise free unlimited high-quality TTS or cloud rendering.
- Keep original project files, generated audio and licensed assets traceable.

## Current implementation status
- Implemented: static GitHub Pages studio, Three.js preview scene, basic playback controls, GSAP camera transitions, device Hindi speech preview, imported narration audio in WebM recording, manual caption editing and browser WebM recording.
- Not implemented: AI script-to-shot generation, reusable character rig editor, full scene timeline, premium hosted Hindi neural TTS, multi-track SFX/music mixer, automatic caption timing, reliable MP4 export, project persistence, secure phone control or cloud rendering.
